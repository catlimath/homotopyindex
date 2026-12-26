// Checks tools/csv.mjs, tools/spheres.mjs and the authored tables in content/spheres.
// Usage: node tools/check-tables.mjs [path/to/baseline/spheres.mjs]
//
// Error handling is tested on small synthetic fixtures. The authored files are only
// checked for validity, round-tripping and mathematical consistency, so adding rows or
// sources does not require changing this script. With a baseline module (such as the
// v7 spheres.mjs), also checks that readSpheres reproduces its exports exactly.

import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readCsv, readCsvRecords, writeCsv } from './csv.mjs';
import {
  parseSpheres, readSpheres, sourceFields, sourcesCitedByView, sphereFiles,
  stableStemColumns, unstableGroupColumns,
} from './spheres.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const folder = join(root, 'content', 'spheres');
let checks = 0;
function check(name, body) {
  try {
    body();
    checks++;
  } catch (error) {
    console.error(`FAIL ${name}\n${error.stack}`);
    process.exitCode = 1;
  }
}
const rejects = (body, pattern) => assert.throws(body, error => {
  assert.match(error.message, pattern);
  return true;
});
const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

// Serializes readSpheres output back to the three file texts.
function serialize({ stableStems, unstableGroups, sphereSources }) {
  const table = (columns, rows) => writeCsv([columns, ...rows.map(row => columns.map(column => String(row[column] ?? '')))]);
  return {
    stableStems: table(stableStemColumns, stableStems),
    unstableGroups: table(unstableGroupColumns, unstableGroups),
    sources: JSON.stringify(sphereSources, null, 2) + '\n',
  };
}

// Isomorphism invariants of a finitely generated abelian group written as a direct sum
// of 0, \mathbb{Z}, \mathbb{Z}^k, \mathbb{Z}/n and (\mathbb{Z}/n)^k: the rank and the
// sorted prime-power orders of the cyclic summands. Returns null for other notation.
function groupInvariants(tex) {
  const text = tex.replace(/\s+/g, '').replace(/\\mathbb\{?Z\}?/g, 'Z');
  let rank = 0;
  const torsion = [];
  for (const term of text.split('\\oplus')) {
    const exponent = String.raw`\^(?:(\d+)|\{(\d+)\})`;
    const match = new RegExp(String.raw`^(?:(0)|Z(?:${exponent})?|Z/(\d+)|\(Z/(\d+)\)${exponent})$`).exec(term);
    if (!match) return null;
    const [, zero, free1, free2, order1, order2, power1, power2] = match;
    if (zero) continue;
    const order = order1 ?? order2;
    if (order === undefined) { rank += Number(free1 ?? free2 ?? 1); continue; }
    const torsionExponent = power1 ?? power2;
    let n = Number(order);
    if (!Number.isSafeInteger(n) || n < 1) return null;
    const powers = [];
    for (let p = 2; p * p <= n; p++) {
      if (n % p) continue;
      let power = 1;
      while (n % p === 0) { power *= p; n /= p; }
      powers.push(power);
    }
    if (n > 1) powers.push(n);
    for (let copies = Number(torsionExponent ?? 1); copies > 0; copies--) torsion.push(...powers);
  }
  return JSON.stringify({ rank, torsion: torsion.sort((a, b) => a - b) });
}

// --- CSV reader ---------------------------------------------------------------------

check('csv: basic, quoting and final newline', () => {
  assert.deepEqual(readCsv('a,b\n1,2\n'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(readCsv('a,b\n1,2'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(readCsv('a,b\n"x, y","say ""hi"""\n'), [['a', 'b'], ['x, y', 'say "hi"']]);
  assert.deepEqual(readCsv('a,b\n,\n'), [['a', 'b'], ['', '']]);
  assert.deepEqual(readCsv('a\n""\n'), [['a'], ['']]);
  assert.deepEqual(readCsv('a,b\n" x ",\\mathbb{Z}\n'), [['a', 'b'], [' x ', '\\mathbb{Z}']]);
});
check('csv: BOM and CRLF', () => {
  assert.deepEqual(readCsv('\uFEFFa,b\r\n1,2\r\n'), [['a', 'b'], ['1', '2']]);
  assert.deepEqual(readCsv('a\r\n"x\r\ny"\r\n'), [['a'], ['x\ny']]);
});
check('csv: line numbers of records spanning lines', () => {
  assert.deepEqual(readCsvRecords('a,b\n"1\n2",3\n4,5\n').map(record => record.line), [1, 2, 4]);
});
check('csv: rejections name the file and line', () => {
  rejects(() => readCsv('', 'f.csv'), /^f\.csv:1: empty file/);
  rejects(() => readCsv('\uFEFF', 'f.csv'), /^f\.csv:1: empty file/);
  rejects(() => readCsv('a,b\n1,2,3\n', 'f.csv'), /^f\.csv:2: expected 2 fields as in the header, found 3/);
  rejects(() => readCsv('a,b\n1\n', 'f.csv'), /^f\.csv:2: expected 2 fields/);
  rejects(() => readCsv('a,b\n"1,2\n', 'f.csv'), /^f\.csv:2: unterminated quoted field/);
  rejects(() => readCsv('a,b\n1,x"y\n', 'f.csv'), /^f\.csv:2: quote inside an unquoted field/);
  rejects(() => readCsv('a,b\n"1"x,2\n', 'f.csv'), /^f\.csv:2: unexpected "x" after a closing quote/);
  rejects(() => readCsv('a,b\n1, "2"\n', 'f.csv'), /^f\.csv:2: quote inside an unquoted field/);
  rejects(() => readCsv('a,b\n\n1,2\n', 'f.csv'), /^f\.csv:2: blank line/);
  rejects(() => readCsv('a,b\n1,2\n\n', 'f.csv'), /^f\.csv:3: blank line/);
  rejects(() => readCsv('a,b\r1,2\n', 'f.csv'), /^f\.csv:1: carriage return/);
  rejects(() => readCsv('a,b\n"1\r2",3\n', 'f.csv'), /^f\.csv:2: carriage return/);
});
check('csv: writeCsv inverts readCsv', () => {
  const rows = [['a', 'b'], ['x, y', 'say "hi"'], ['', 'line\nbreak'], ['\\to', '$\\nu$']];
  assert.deepEqual(readCsv(writeCsv(rows)), rows);
  assert.deepEqual(readCsv(writeCsv([['a'], ['']])), [['a'], ['']]);
  assert.throws(() => writeCsv([['a\rb']]), /carriage return/);
});

// --- Group invariants used by the consistency checks ----------------------------------

check('groups: invariants identify isomorphic presentations', () => {
  const same = (a, b) => assert.equal(groupInvariants(a), groupInvariants(b), `${a} vs ${b}`);
  same('\\mathbb{Z}/6', '\\mathbb{Z}/2 \\oplus \\mathbb{Z}/3');
  same('(\\mathbb{Z}/2)^2', '\\mathbb{Z}/2 \\oplus \\mathbb Z/2');
  same('0', '\\mathbb{Z}/1');
  same('\\mathbb{Z}^2', '\\mathbb{Z} \\oplus \\mathbb{Z}');
  same('\\mathbb{Z}/480 \\oplus \\mathbb{Z}/2', '\\mathbb{Z}/32 \\oplus \\mathbb{Z}/2 \\oplus \\mathbb{Z}/15');
  assert.notEqual(groupInvariants('(\\mathbb{Z}/2)^2'), groupInvariants('\\mathbb{Z}/4'));
  assert.notEqual(groupInvariants('0'), groupInvariants('\\mathbb{Z}'));
  assert.equal(groupInvariants('\\mathbb{Z}/2^2'), null);
  assert.equal(groupInvariants('\\text{unknown}'), null);
  assert.equal(groupInvariants('(\\mathbb{Z}/2'), null);
  same('\\mathbb{Z}^{2}', '\\mathbb{Z}^2');
  same('(\\mathbb{Z}/2)^{3}', '(\\mathbb{Z}/2)^3');
});

// Problems where an unstable group contradicts connectivity, degree or Freudenthal.
// Compares groups up to isomorphism, skipping notation groupInvariants does not parse.
function consistencyProblems({ stableStems, unstableGroups }) {
  const problems = [];
  let skipped = 0;
  const compare = (actual, expected, where) => {
    const [a, b] = [groupInvariants(actual), groupInvariants(expected)];
    if (a === null || b === null) skipped++;
    else if (a !== b) problems.push(`${where}: ${actual} is not isomorphic to ${expected}`);
  };
  const stable = new Map(stableStems.map(row => [row.stem, row.group]));
  for (const { degree, dimension, group } of unstableGroups) {
    const where = `pi_${degree}(S^${dimension})`;
    // pi_m(S^n) = 0 for 1 <= m < n, and pi_n(S^n) = Z for n >= 1.
    if (degree >= 1 && degree < dimension) compare(group, '0', where);
    else if (dimension >= 1 && degree === dimension) compare(group, '\\mathbb{Z}', where);
    // Freudenthal: pi_m(S^n) is the stable (m - n)-stem for n >= 2 and n <= m <= 2n - 2.
    if (dimension >= 2 && degree >= dimension && degree <= 2 * dimension - 2 && stable.has(degree - dimension)) {
      compare(group, stable.get(degree - dimension), `${where} in the stable range`);
    }
  }
  if (stable.has(0)) compare(stable.get(0), '\\mathbb{Z}', 'stem 0');
  return { problems, skipped };
}
check('groups: consistency checks catch contradictions', () => {
  const { problems, skipped } = consistencyProblems({
    stableStems: [{ stem: 0, group: '\\mathbb{Z}' }, { stem: 1, group: '\\mathbb{Z}/2' }],
    unstableGroups: [
      { degree: 1, dimension: 3, group: '\\mathbb{Z}/2' },
      { degree: 3, dimension: 3, group: '0' },
      { degree: 4, dimension: 3, group: '\\mathbb{Z}/2 \\oplus 0' },
      { degree: 5, dimension: 4, group: '\\mathbb Z/2' },
      { degree: 6, dimension: 4, group: '\\mathbb{Z}/4' },
      { degree: 0, dimension: 0, group: '\\text{two points}' },
      { degree: 5, dimension: 3, group: '\\mathbb{Z}/7' },
      { degree: 2, dimension: 2, group: '\\text{infinite cyclic}' },
    ],
  });
  assert.deepEqual(problems, [
    'pi_1(S^3): \\mathbb{Z}/2 is not isomorphic to 0',
    'pi_3(S^3): 0 is not isomorphic to \\mathbb{Z}',
    'pi_3(S^3) in the stable range: 0 is not isomorphic to \\mathbb{Z}',
  ]);
  // pi_2(S^2) is compared with Z by degree and with stem 0 by Freudenthal.
  assert.equal(skipped, 2);
});

// --- Synthetic fixture for readSpheres ------------------------------------------------

const fixtureSources = {
  alpha: { label: 'Alpha, A book', locator: 'Table 1', detail: 'Mentions $\\pi_m(S^n)$.', url: 'https://example.org/alpha#page=3' },
  beta: { label: 'Beta, A paper', url: 'https://example.org/beta' },
  ...Object.fromEntries(sourcesCitedByView.map(id => [id, { label: `Cited ${id}`, url: `https://example.org/${id}` }])),
};
const fixture = {
  stableStems: [
    'stem,group,note,source',
    '0,\\mathbb{Z},Generated by the identity.,alpha',
    '1,\\mathbb{Z}/2,"Generated by $\\eta$, the Hopf map.",alpha',
    '3,\\mathbb{Z}/24,,beta',
  ].join('\n') + '\n',
  unstableGroups: [
    'degree,dimension,group,note,source',
    '1,2,0,,beta',
    '3,2,\\mathbb{Z},The Hopf map $S^3\\to S^2$.,alpha',
    '7,4,\\mathbb{Z} \\oplus \\mathbb{Z}/12,,beta',
  ].join('\n') + '\n',
  sources: JSON.stringify(fixtureSources, null, 2) + '\n',
};
const fixtureExpected = {
  stableStems: [
    { stem: 0, group: '\\mathbb{Z}', note: 'Generated by the identity.', source: 'alpha' },
    { stem: 1, group: '\\mathbb{Z}/2', note: 'Generated by $\\eta$, the Hopf map.', source: 'alpha' },
    { stem: 3, group: '\\mathbb{Z}/24', source: 'beta' },
  ],
  unstableGroups: [
    { degree: 1, dimension: 2, group: '0', source: 'beta' },
    { degree: 3, dimension: 2, group: '\\mathbb{Z}', note: 'The Hopf map $S^3\\to S^2$.', source: 'alpha' },
    { degree: 7, dimension: 4, group: '\\mathbb{Z} \\oplus \\mathbb{Z}/12', source: 'beta' },
  ],
  sphereSources: fixtureSources,
};
// Line numbers in the fixture tables: header on line 1, so a new row is line 5.
const nextLine = 5;

check('fixture: parses to the expected rows, omitting empty notes and absent fields', () => {
  const result = parseSpheres(fixture);
  assert.deepStrictEqual(result, fixtureExpected);
  assert.equal(JSON.stringify(result), JSON.stringify(fixtureExpected));
});
check('fixture: source fields are output in canonical order', () => {
  const reordered = { ...fixture, sources: JSON.stringify({ ...fixtureSources, alpha: { url: fixtureSources.alpha.url, detail: fixtureSources.alpha.detail, label: fixtureSources.alpha.label, locator: fixtureSources.alpha.locator } }) };
  assert.deepEqual(Object.keys(parseSpheres(reordered).sphereSources.alpha), sourceFields);
});
check('fixture: BOM and CRLF in every file', () => {
  const crlf = Object.fromEntries(Object.entries(fixture).map(([name, text]) => [name, '\uFEFF' + text.replaceAll('\n', '\r\n')]));
  assert.deepStrictEqual(parseSpheres(crlf), fixtureExpected);
});

const appendRow = (name, row) => ({ ...fixture, [name]: fixture[name] + row + '\n' });
const editFile = (name, edit) => ({ ...fixture, [name]: edit(fixture[name]) });
const editSources = edit => {
  const sources = structuredClone(fixtureSources);
  edit(sources);
  return { ...fixture, sources: JSON.stringify(sources, null, 2) };
};
function problemsOf(input) {
  try {
    parseSpheres(input);
  } catch (error) {
    return error.problems ?? [error.message];
  }
  assert.fail('expected an error');
}
const invalid = [
  ['duplicate stem', appendRow('stableStems', '1,\\mathbb{Z}/2,,alpha'), new RegExp(`^stable-stems\\.csv:${nextLine}: duplicate entry for stem 1 \\(first on line 3\\)$`)],
  ['duplicate unstable entry', appendRow('unstableGroups', '3,2,\\mathbb{Z},,beta'), new RegExp(`^unstable-groups\\.csv:${nextLine}: duplicate entry for degree 3, dimension 2 \\(first on line 3\\)$`)],
  ['unknown source', appendRow('stableStems', '4,0,,gamma'), new RegExp(`^stable-stems\\.csv:${nextLine}: unknown source "gamma"$`)],
  ['leading zero', appendRow('stableStems', '04,0,,beta'), /stem "04" is not a nonnegative integer/],
  ['negative', appendRow('stableStems', '-1,0,,beta'), /stem "-1" is not a nonnegative integer/],
  ['plus sign', appendRow('unstableGroups', '+5,2,0,,beta'), /degree "\+5" is not a nonnegative integer/],
  ['decimal', appendRow('unstableGroups', '5,2.0,0,,beta'), /dimension "2\.0" is not a nonnegative integer/],
  ['exponent', appendRow('stableStems', '1e2,0,,beta'), /stem "1e2" is not/],
  ['empty integer', appendRow('stableStems', ',0,,beta'), /stem "" is not/],
  ['unsafe integer', appendRow('stableStems', '9007199254740993,0,,beta'), /stem "9007199254740993" is not/],
  ['padded cell', appendRow('stableStems', '4, 0,,beta'), new RegExp(`^stable-stems\\.csv:${nextLine}: group has leading or trailing whitespace`)],
  ['padded integer', appendRow('stableStems', '4 ,0,,beta'), /stem has leading or trailing whitespace/],
  ['line break in note', appendRow('stableStems', '4,0,"two\nlines",beta'), new RegExp(`^stable-stems\\.csv:${nextLine}: note contains a line break`)],
  ['empty group', appendRow('stableStems', '4,,,beta'), /group is empty/],
  ['dollar in group', appendRow('stableStems', '4,$0$,,beta'), /group is a TeX formula and must not contain \$/],
  ['unmatched dollar', appendRow('unstableGroups', '5,2,0,Generated by $\\eta,beta'), new RegExp(`^unstable-groups\\.csv:${nextLine}: note has an unmatched \\$`)],
  ['wrong header', editFile('stableStems', text => text.replace('stem,group,note,source', 'stem,group,source,note')), /^stable-stems\.csv:1: header must be exactly stem,group,note,source/],
  ['missing column', editFile('unstableGroups', text => text.replace('degree,dimension,group,note,source', 'degree,dimension,group,source')), /^unstable-groups\.csv:2: expected 4 fields/],
  ['bad quoting', appendRow('stableStems', '4,"0" ,,beta'), new RegExp(`^stable-stems\\.csv:${nextLine}: unexpected " " after a closing quote`)],
  ['JSON syntax', editFile('sources', text => text.replace(/}\s*$/, '},')), /^sources\.json: invalid JSON/],
  ['JSON top level', { ...fixture, sources: '[]' }, /^sources\.json: expected an object/],
  ['JSON duplicate source', { ...fixture, sources: '{"beta": {"label": "B", "url": "https://example.org/b"},\n"beta": {"label": "C", "url": "https://example.org/c"}}' }, /^sources\.json:2: duplicate key "beta" \(first on line 1\)$/],
  ['JSON duplicate field', { ...fixture, sources: '{"beta": {\n"label": "B",\n"url": "https://example.org/b",\n"label": "C"}}' }, /^sources\.json:4: duplicate key "label" \(first on line 2\)$/],
  ['JSON single backslash', editFile('sources', text => text.replace('\\\\pi_m', '\\to\\\\pi_m')), /source "alpha": detail contains a line break, tab or other control character; write TeX backslashes as \\\\/],
  ['unknown field', editSources(sources => { sources.beta.page = '3'; }), /source "beta": unknown field "page"/],
  ['non-string field', editSources(sources => { sources.beta.locator = 3; }), /source "beta": locator must be a nonempty string/],
  ['empty optional field', editSources(sources => { sources.beta.locator = ''; }), /source "beta": locator must be a nonempty string/],
  ['missing label', editSources(sources => { delete sources.beta.label; }), /source "beta": missing label/],
  ['missing URL', editSources(sources => { delete sources.beta.url; }), /source "beta": missing url/],
  ['bad URL', editSources(sources => { sources.beta.url = 'example.org/beta'; }), /source "beta": url must start with http/],
  ['unmatched dollar in source', editSources(sources => { sources.beta.detail = 'See $\\pi_3.'; }), /source "beta": detail has an unmatched \$/],
  ['bad source ID', editSources(sources => { sources.Beta = sources.beta; }), /source "Beta": ID must be lowercase/],
  ['source cited by the view', editSources(sources => { delete sources[sourcesCitedByView[0]]; }), new RegExp(`missing source "${escapeRegExp(sourcesCitedByView[0])}", which sphere-view\\.js cites by ID`)],
];
for (const [name, input, pattern] of invalid) {
  check(`invalid: ${name}`, () => {
    const problems = problemsOf(input);
    assert(problems.some(problem => pattern.test(problem)), `no problem matching ${pattern}:\n${problems.join('\n')}`);
  });
}
check('invalid: every problem is reported at once', () => {
  const problems = problemsOf(appendRow('stableStems', '1,0,,nowhere\nx,0,,beta'));
  assert.equal(problems.length, 3, problems.join('\n'));
});
check('readSpheres: requires an absolute path and names files in errors', () => {
  assert.throws(() => readSpheres('content/spheres'), /absolute folder path/);
  const scratch = mkdtempSync(join(tmpdir(), 'spheres-'));
  try {
    for (const [name, file] of Object.entries(sphereFiles)) writeFileSync(join(scratch, file), fixture[name]);
    assert.deepStrictEqual(readSpheres(scratch), fixtureExpected);
    const unstablePath = join(scratch, sphereFiles.unstableGroups);
    writeFileSync(unstablePath, fixture.unstableGroups + '5,2,"0,,beta\n');
    rejects(() => readSpheres(scratch), new RegExp(`^${escapeRegExp(unstablePath)}:${nextLine}: unterminated quoted field`));
  } finally {
    rmSync(scratch, { recursive: true });
  }
});

// --- Authored content -----------------------------------------------------------------

let real;
check('content: the authored files are valid', () => { real = readSpheres(folder); });
if (real) {
  check('content: round-trips through serialization', () => {
    const again = parseSpheres(serialize(real));
    assert.deepStrictEqual(again, real);
    assert.equal(JSON.stringify(again), JSON.stringify(real));
  });
  check('content: optional notes are omitted, not empty', () => {
    for (const row of [...real.stableStems, ...real.unstableGroups]) {
      if ('note' in row) assert.notEqual(row.note, '');
    }
  });

  check('content: groups agree with connectivity, degree and Freudenthal', () => {
    const { problems, skipped } = consistencyProblems(real);
    assert.deepEqual(problems, []);
    if (skipped) console.log(`note: ${skipped} group comparisons skipped (unrecognized notation)`);
  });

  const baselinePath = process.argv[2];
  if (baselinePath) {
    const baseline = await import(pathToFileURL(resolve(baselinePath)));
    check('content: readSpheres reproduces the baseline exactly', () => {
      const expected = { stableStems: baseline.stableStems, unstableGroups: baseline.unstableGroups, sphereSources: baseline.sphereSources };
      assert.deepStrictEqual(real, expected);
      // Same key order as well, so the embedded catalog is byte-identical.
      assert.equal(JSON.stringify(real), JSON.stringify(expected));
    });
  }
}

console.log(`${checks} checks passed` + (process.exitCode ? ', with failures above' : ''));
