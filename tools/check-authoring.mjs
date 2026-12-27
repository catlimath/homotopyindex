// End-to-end checks of the authoring workflow, run against a disposable copy.
//
//   node tools/check-authoring.mjs [--keep]      (Node 24, no dependencies)
//
// Copies only the build inputs (build.mjs, template.html, root browser *.js/*.css,
// README.md, LICENSE, examples/, tools/, content/, typography/) into a fresh OS temp directory and builds there.
// Nothing in this checkout is written. Each build runs as a child process under
// Node's permission model, so it can read and write only inside the copy and
// cannot start subprocesses or background threads; a preloaded guard makes any network
// attempt throw. The checks then:
//
//   - build the unmodified copy, twice, and require byte-identical output that
//     loads nothing remotely, mentions no absolute path, and changes no input;
//   - add a page (page.yml with only title, description and area) and a result
//     modelled on the contributor template, and find its page, record, math,
//     citation, aliases, table and Browse area in the embedded catalog;
//   - edit prose, aliases, ordering and CSV tables, and see each edit arrive;
//   - break files in typical ways and require a failed build that names the file
//     and leaves the previous index.html in place.
//
// Everything built here is test data marked DISPOSABLE and is deleted at the end
// (kept with --keep for inspection).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync, realpathSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync,
} from 'node:fs';
import { availableParallelism, homedir, tmpdir } from 'node:os';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatResult, parseResult } from './result-format.mjs';

const repo = fileURLToPath(new URL('..', import.meta.url)).replace(/[\\/]$/, '');
const keep = process.argv.includes('--keep');
const BUILD_TIMEOUT_MS = 120_000;

// ---------------------------------------------------------------------------
// Copying the build inputs

const INPUT_DIRS = ['tools', 'content', 'typography', 'examples'];
// Editor backups, temporary and hidden files are never inputs.
const junk = (name) => name.startsWith('.') || /(~|\.bak|\.orig|\.rej|\.swp|\.tmp)$/.test(name);
function rootInputs(from) {
  return readdirSync(from, { withFileTypes: true })
    .filter((f) => f.isFile() && !junk(f.name))
    .map((f) => f.name)
    .filter((name) => name === 'build.mjs' || name === 'template.html' || name === 'README.md' || name === 'LICENSE' || /\.(js|css)$/.test(name))
    .sort();
}
function copyInputs(from, to) {
  mkdirSync(to, { recursive: true });
  for (const name of rootInputs(from)) cpSync(join(from, name), join(to, name));
  for (const dir of INPUT_DIRS) {
    cpSync(join(from, dir), join(to, dir), { recursive: true, filter: (src) => !junk(src.split(sep).at(-1)) });
  }
}

function filesUnder(dir, base = dir) {
  const out = [];
  for (const f of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, f.name);
    if (f.isDirectory()) out.push(...filesUnder(path, base));
    else out.push(relative(base, path).split(sep).join('/'));
  }
  return out.sort();
}
const sha = (data) => createHash('sha256').update(data).digest('hex');
// Hash of every file in a tree except the build output.
function treeHashes(dir) {
  const map = new Map();
  for (const rel of filesUnder(dir)) if (!rel.startsWith('index.html') && rel !== 'DISPOSABLE') map.set(rel, sha(readFileSync(join(dir, rel))));
  return map;
}
const fingerprint = (hashes) => sha([...hashes].map(([k, v]) => `${v}  ${k}\n`).join(''));

// ---------------------------------------------------------------------------
// A working copy with path-checked edits

class Tree {
  constructor(dir) { this.dir = dir; }
  path(rel) {
    const path = join(this.dir, rel);
    if (relative(this.dir, path).startsWith('..')) throw new Error('outside the test copy: ' + rel);
    return path;
  }
  read(rel) { return readFileSync(this.path(rel), 'utf8'); }
  write(rel, text) { mkdirSync(dirname(this.path(rel)), { recursive: true }); writeFileSync(this.path(rel), text); }
  edit(rel, change) {
    const before = this.read(rel), after = change(before);
    if (after === before) throw new Error(`fixture edit to ${rel} changed nothing`);
    this.write(rel, after);
  }
  remove(rel) { rmSync(this.path(rel), { recursive: true }); }
  clone(dir) { cpSync(this.dir, dir, { recursive: true }); return new Tree(dir); }
  output() { return existsSync(this.path('index.html')) ? readFileSync(this.path('index.html'), 'utf8') : undefined; }
}
// Replace one exact occurrence.
const once = (from, to) => (text) => {
  const parts = text.split(from);
  if (parts.length !== 2) throw new Error(`fixture expected exactly one ${JSON.stringify(from)}`);
  return parts.join(to);
};

// ---------------------------------------------------------------------------
// Running the build hermetically

// Loaded before build.mjs. Any socket, DNS or fetch use throws and is reported.
const GUARD = `// DISPOSABLE: network guard written by tools/check-authoring.mjs.
import dgram from 'node:dgram';
import dns from 'node:dns';
import net from 'node:net';
import { syncBuiltinESMExports } from 'node:module';
const deny = (what) => function () {
  process.stderr.write('NETWORK ACCESS ATTEMPTED: ' + what + '\\n');
  throw new Error('network access attempted during build: ' + what);
};
net.Socket.prototype.connect = deny('net.Socket.connect');
net.connect = net.createConnection = deny('net.connect');
dgram.createSocket = deny('dgram.createSocket');
for (const name of ['lookup', 'resolve', 'resolve4', 'resolve6', 'resolveAny']) { dns[name] = deny('dns.' + name); dns.promises[name] = deny('dns.promises.' + name); }
globalThis.fetch = deny('fetch');
globalThis.WebSocket = class { constructor() { deny('WebSocket')(); } };
syncBuiltinESMExports();
`;

function run(args, { root, cwd }) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [
      '--permission', `--allow-fs-read=${root}`, `--allow-fs-write=${root}`,
      '--import', join(root, '.guard.mjs'), ...args,
    ], { cwd, env: { TZ: 'UTC', LANG: 'C' }, stdio: ['ignore', 'pipe', 'pipe'], timeout: BUILD_TIMEOUT_MS });
    let stdout = '', stderr = '';
    child.stdout.on('data', (d) => { stdout += d; });
    child.stderr.on('data', (d) => { stderr += d; });
    child.on('close', (status, signal) => resolve({ status, signal, stdout, stderr }));
  });
}
// Builds with an unrelated working directory, so only import.meta.url-relative paths work.
async function build(tree, root) {
  const cwd = join(root, 'elsewhere');
  mkdirSync(cwd, { recursive: true });
  return run([tree.path('build.mjs')], { root, cwd });
}
const shown = (r) => `exit ${r.status}${r.signal ? ' ' + r.signal : ''}\n--- stdout\n${r.stdout.slice(-2000)}\n--- stderr\n${r.stderr.slice(-4000)}`;
async function buildOk(tree, root) {
  const r = await build(tree, root);
  assert.equal(r.status, 0, 'build failed: ' + shown(r));
  assert.doesNotMatch(r.stderr, /NETWORK ACCESS ATTEMPTED/);
  return { html: tree.output(), catalog: catalogOf(tree.output()), result: r };
}

function formulaHtml(catalog,tex,mode){return (catalog.math[tex]?.[mode]??'').replace(/[\uE800-\uF7FF]/g,c=>catalog.mathTags[c]??c);}
function catalogOf(html) {
  const m = html?.match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/);
  assert.ok(m, 'no embedded catalog in index.html');
  return JSON.parse(m[1]);
}

// ---------------------------------------------------------------------------
// The test page and records (test-only; real-looking so they exercise the real paths)

const PAGE = 'authoring-check-sentinel';
const PAGE_DIR = `content/${PAGE}`;
const AREA = 'homology';
const MAIN = 'authoring-check-sentinel-homology';
const TABLED = 'authoring-check-sentinel-table';
const RELATED = 'bu-general-homology'; // an existing result
const URL_1 = 'https://example.org/authoring-check/sentinel-notes.pdf';
const URL_2 = 'https://example.org/authoring-check/sentinel-table.pdf';
const ANSWER_TEX = String.raw`\widetilde H_*(X_{\mathrm{chk}};\mathbb Z)\cong\mathbb Z[\beta_{\mathrm{chk}}]`;
const DISPLAY_TEX = String.raw`\widetilde H_{2k}(X_{\mathrm{chk}};\mathbb Z)\cong\mathbb Z\{\beta_{\mathrm{chk}}^k\},\qquad k\ge1.`;
const PROSE = 'DISPOSABLE TEST RECORD: not a mathematical claim.';

const pageYml = (extra = '') => `# DISPOSABLE: written by tools/check-authoring.mjs
title: 'Homology of the authoring-check sentinel $X_{\\mathrm{chk}}$'
description: 'Test-only page for the end-to-end authoring check; not a reference.'
area: ${AREA}
${extra}`;

const mainMd = ({ aliases = [String.raw`'X_{\mathrm{chk}}'`, `'authoring check sentinel'`], answer = `$${ANSWER_TEX}$ with $|\\beta_{\\mathrm{chk}}|=2$. ${PROSE}` } = {}) => `---
kind: Homology
objects: [bu]
aliases:
${aliases.map((a) => `  - ${a}`).join('\n')}
related: [${RELATED}]
---

# Integral homology of the sentinel $X_{\\mathrm{chk}}$

## Answer

${answer}

## Scope

Reduced integral homology of the test-only space $X_{\\mathrm{chk}}$.

## Result

The sentinel ring is polynomial on one class $\\beta_{\\mathrm{chk}}$ in degree $2$. ${PROSE}

## Coverage

All degrees of the sentinel. Written by tools/check-authoring.mjs and deleted afterwards.

## Details

### Graded pieces

$$${DISPLAY_TEX}$$
Odd degrees vanish in this fixture.

### Provenance {.aside}

This block exists only to exercise asides.

### Indexing label {.continuation}

This sentence continues the discussion without another heading.

### Degree of $\\beta_{\\mathrm{chk}}^3$ {.explanation}

Adding the three degrees gives $2+2+2=6$.

## Sources

- [Authoring Check · Sentinel notes (2020)](${URL_1}) — Theorem 0.1 and Remark 0.2
`;

const tabledMd = `---
kind: Coefficients
objects: [bu]
---

# Sentinel coefficient table

## Answer

Ranks of the sentinel in low degrees. ${PROSE}

## Table

Ranks of $\\widetilde H_n(X_{\\mathrm{chk}};\\mathbb Z)$.

Data: [${TABLED}.csv](${TABLED}.csv)

## Coverage

Degrees $0$ to $4$ of the fixture only.

## Sources

- [Authoring Check · Sentinel table (n.d.)](${URL_2}) — Table 1
`;
const tabledCsv = 'degree,rank\n0,0\n2,1\n4,1\n';

function addSentinel(tree, { extraYml = '' } = {}) {
  tree.write(`${PAGE_DIR}/page.yml`, pageYml(extraYml));
  tree.write(`${PAGE_DIR}/${MAIN}.md`, mainMd());
  tree.write(`${PAGE_DIR}/${TABLED}.md`, tabledMd);
  tree.write(`${PAGE_DIR}/${TABLED}.csv`, tabledCsv);
}

const allRecords = (c) => [...c.entries, ...c.proposals];
const record = (c, id) => allRecords(c).find((r) => r.id === id);
const page = (c, id) => c.references.find((p) => p.id === id);
const areaOf = (c, pageId) => c.browseGroups.find((g) => g.pages.includes(pageId))?.id;
const json = (value) => JSON.stringify(value);

// ---------------------------------------------------------------------------
// Checks

const results = [];
async function check(name, body) {
  const started = Date.now();
  try {
    await body();
    results.push({ name, ok: true, ms: Date.now() - started });
  } catch (error) {
    results.push({ name, ok: false, ms: Date.now() - started, error });
  }
}

// A broken fixture must fail the build, name the file and keep the old output.
async function expectFailure(base, root, name, { files, mutate, pattern }) {
  const dir = join(root, 'fail', name.replace(/[^a-z0-9]+/gi, '-').toLowerCase());
  const tree = base.clone(dir);
  const before = tree.output();
  mutate(tree);
  const r = await build(tree, root);
  assert.notEqual(r.status, 0, 'build unexpectedly succeeded');
  assert.equal(r.signal, null, 'build was killed: ' + shown(r));
  const message = r.stderr + r.stdout;
  for (const file of files) assert.ok(message.includes(file), `error does not name ${file}:\n${shown(r)}`);
  assert.match(message, pattern, 'unexpected error:\n' + shown(r));
  assert.equal(tree.output(), before, 'failed build changed index.html');
  assert.ok(!existsSync(tree.path('index.html.tmp')), 'failed build left index.html.tmp');
  rmSync(dir, { recursive: true, force: true });
}

async function main() {
  const root = mkdtempSync(join(realpathSync(tmpdir()), 'homotopy-authoring-check-'));
  try {
    writeFileSync(join(root, 'DISPOSABLE'), 'Test data written by tools/check-authoring.mjs; safe to delete.\n');
    writeFileSync(join(root, '.guard.mjs'), GUARD);
    const base = new Tree(join(root, 'site'));
    copyInputs(repo, base.dir);
    for (const legacy of readdirSync(base.dir).filter((n) => n.endsWith('.mjs') && n !== 'build.mjs')) throw new Error('legacy module copied: ' + legacy);
    const inputs = treeHashes(base.dir);
    console.log(`copied ${inputs.size} input files (fingerprint ${fingerprint(inputs).slice(0, 16)}) to ${root}`);

    // The sandbox itself, so that a clean build below means something.
    await check('sandbox: network guard and permission model are effective', async () => {
      const net = await run(['--input-type=module', '-e', "await fetch('https://example.org/')"], { root, cwd: root });
      assert.notEqual(net.status, 0);
      assert.match(net.stderr, /NETWORK ACCESS ATTEMPTED: fetch/);
      const sock = await run(['-e', "require('node:https').get('https://example.org/')"], { root, cwd: root });
      assert.match(sock.stderr, /NETWORK ACCESS ATTEMPTED/);
      const outside = await run(['-e', `require('node:fs').readFileSync(${json(join(repo, 'build.mjs'))})`], { root, cwd: root });
      assert.match(outside.stderr, /ERR_ACCESS_DENIED/);
      const child = await run(['-e', "require('node:child_process').execFileSync(process.execPath, ['-v'])"], { root, cwd: root });
      assert.match(child.stderr, /ERR_ACCESS_DENIED/);
    });

    let clean;
    await check('clean copy builds offline, reproducibly, without absolute paths', async () => {
      clean = await buildOk(base, root);
      const { html, catalog } = clean;
      for (const path of [root, repo, ...[homedir()].filter(path => path.length > 1)]) assert.ok(!html.includes(path), 'output mentions ' + path);
      assert.doesNotMatch(html, /\bfile:\/+[^\s]/i, 'output contains a local file URL');
      const icon = 'data:image/svg+xml;base64,' + Buffer.from(base.read('typography/hi.svg')).toString('base64');
      assert.ok(html.includes(`src="${icon}"`) && html.includes(`href="${icon}"`), 'monogram and favicon must be embedded');
      assert.doesNotMatch(html.replace(`src="${icon}"`, ''), /<(script|img|iframe)\b[^>]*\ssrc=|<link\b[^>]*\shref=["']?(https?:)?\/\//i, 'output loads a remote resource');
      assert.doesNotMatch(html, /__(CATALOG_JSON|VIEWS|MATH_STYLE|HI_ICON)__/, 'unfilled template slot');
      assert.deepEqual(catalog.contact, JSON.parse(base.read('content/_data/contact.json')));
      assert.equal(catalog.contributorFiles.template, base.read('examples/result-template.md'));
      assert.equal(catalog.contributorFiles.guide, base.read('README.md'));
      assert.ok(catalog.references.length > 0 && allRecords(catalog).length > 0 && Object.keys(catalog.math).length > 0, 'catalog is empty');
      assert.deepEqual(treeHashes(base.dir), inputs, 'the build changed an input file');
      assert.deepEqual(filesUnder(base.dir).filter((f) => !inputs.has(f)), ['index.html'], 'the build wrote files other than index.html');
      const again = await buildOk(base, root);
      assert.equal(sha(again.html), sha(html), 'two builds of the same input differ');
      console.log(`clean build: ${clean.result.stdout.trim()}`);
    });
    if (!clean) throw new Error('clean build failed; skipping the remaining checks');

    const work = base.clone(join(root, 'work'));
    await check('new page and result appear in the catalog', async () => {
      addSentinel(work);
      const { catalog } = await buildOk(work, root);
      const p = page(catalog, PAGE);
      assert.ok(p, 'page missing from references');
      assert.match(p.title, /authoring-check sentinel/);
      assert.match(p.description, /Test-only/);
      assert.equal(areaOf(catalog, PAGE), AREA, 'page not under its Browse area');
      assert.deepEqual(p.sections.map((s) => s.id).sort(), [MAIN, TABLED].sort());
      const r = record(catalog, MAIN);
      assert.ok(r, 'record missing');
      assert.equal(r.sectionTitle, 'Integral homology of the sentinel $X_{\\mathrm{chk}}$');
      assert.ok(r.answer.includes(PROSE));
      assert.match(r.result, /polynomial on one class/);
      assert.deepEqual(r.aliases, ['X_{\\mathrm{chk}}', 'authoring check sentinel']);
      assert.deepEqual(r.related, [RELATED]);
      assert.deepEqual(r.objects, ['bu']);
      assert.deepEqual(r.sources, [{ label: 'Authoring Check · Sentinel notes (2020)', detail: 'Theorem 0.1 and Remark 0.2', url: URL_1 }]);
      assert.deepEqual(r.blocks.map(({text, ...heading}) => heading), [
        {heading: 'Graded pieces'}, {heading: 'Provenance', aside: true}, {heading: 'Indexing label', continuation: true},
        {heading: 'Degree of $\\beta_{\\mathrm{chk}}^3$', explanation: true},
      ]);
      assert.match(formulaHtml(catalog,'\\beta_{\\mathrm{chk}}^3','inline'), /class="katex"/, 'explanation topic not typeset');
      assert.match(formulaHtml(catalog,'2+2+2=6','inline'), /class="katex"/, 'explanation body not typeset');
      const {markdown} = formatResult(r);
      assert.match(markdown, /^### Degree of .+ \{\.explanation\}$/m);
      assert.deepEqual(parseResult(markdown, {file: `${MAIN}.md`, id: MAIN}).record, r);
      assert.match(formulaHtml(catalog,ANSWER_TEX,'inline'), /class="katex"/, 'inline formula not typeset');
      assert.match(formulaHtml(catalog,DISPLAY_TEX,'display'), /katex-display/, 'display formula not typeset');
      assert.match(formulaHtml(catalog,'X_{\\mathrm{chk}}','inline'), /katex/, 'page-title formula not typeset');
      const t = record(catalog, TABLED);
      assert.deepEqual(t.table.columns, ['degree', 'rank']);
      assert.deepEqual(t.table.rows, [['0', '0'], ['2', '1'], ['4', '1']]);
      assert.equal(t.sources[0].url, URL_2);
    });

    await check('a collection may group its first record, without changing record order or IDs', async () => {
      const t=work.clone(join(root,'collection'));
      t.write(`${PAGE_DIR}/page.yml`,pageYml(`collection: true\nsectionOrder: [${MAIN}, ${TABLED}]\nsectionGroups: {Examples: [${MAIN}, ${TABLED}]}\n`));
      const {catalog}=await buildOk(t,root), p=page(catalog,PAGE);
      assert.equal(p.collection,true);
      assert.deepEqual(p.sections.map(s=>[s.id,s.group]),[[MAIN,'Examples'],[TABLED,'Examples']]);
    });

    await check('a computation needs no Coverage panel or indexing note', async () => {
      const t = work.clone(join(root, 'no-coverage'));
      t.edit(`${PAGE_DIR}/${MAIN}.md`, (s) => s.replace(/## Coverage\n\n.*\n\n/, ''));
      const { catalog } = await buildOk(t, root);
      assert.equal(record(catalog, MAIN).coverage, undefined);
    });

    await check('edits to prose, aliases, order and tables survive a rebuild', async () => {
      work.write(`${PAGE_DIR}/${MAIN}.md`, mainMd({
        aliases: [`'authoring check sentinel'`, `'H_*(X_chk)'`],
        answer: `Edited: $${ANSWER_TEX}$. ${PROSE}`,
      }));
      work.write(`${PAGE_DIR}/page.yml`, pageYml(`browseOrder: -1000\naliases:\n  - 'sentinel page alias'\nsectionOrder:\n  - '${TABLED}'\n  - '${MAIN}'\nsectionGroups:\n  Induced maps: ['${MAIN}']\n`));
      work.edit(`${PAGE_DIR}/${TABLED}.csv`, (t) => t.replace('4,1\n', '4,2\n6,1\n'));
      work.edit('content/spheres/stable-stems.csv', once('Generated by the stable composite $\\eta^2$.', 'Generated by the stable composite $\\eta^2$ (authoring check edit).'));
      const { catalog } = await buildOk(work, root);
      const r = record(catalog, MAIN);
      assert.ok(r.answer.startsWith('Edited: '));
      assert.deepEqual(r.aliases, ['authoring check sentinel', 'H_*(X_chk)']);
      const p = page(catalog, PAGE);
      assert.deepEqual(p.aliases, ['sentinel page alias']);
      assert.deepEqual(p.sections.map((s) => s.id), [TABLED, MAIN], 'sectionOrder ignored');
      assert.equal(p.sections[0].group, undefined);
      assert.equal(p.sections[1].group, 'Induced maps');
      const group = catalog.browseGroups.find((g) => g.id === AREA);
      assert.equal(group.pages[0], PAGE, 'browseOrder ignored');
      assert.deepEqual(record(catalog, TABLED).table.rows, [['0', '0'], ['2', '1'], ['4', '2'], ['6', '1']]);
      assert.equal(catalog.spheres.stableStems.find((s) => s.stem === 2).note, 'Generated by the stable composite $\\eta^2$ (authoring check edit).');

      // Then take everything out again: the page vanishes and the build is clean once more.
      work.remove(PAGE_DIR);
      work.write('content/spheres/stable-stems.csv', base.read('content/spheres/stable-stems.csv'));
      const restored = await buildOk(work, root);
      assert.equal(page(restored.catalog, PAGE), undefined);
      assert.equal(sha(restored.html), sha(clean.html), 'removing the test page does not restore the clean build');
    });

    await check('a new sphere table row appears in the catalog', async () => {
      const t = base.clone(join(root, 'sphere-row'));
      const rows = catalogOf(t.output()).spheres.unstableGroups;
      const free = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((n) => Array.from({ length: 40 }, (_, m) => [m, n]))
        .find(([m, n]) => m >= n && !rows.some((r) => r.degree === m && r.dimension === n));
      t.edit('content/spheres/unstable-groups.csv', (s) => s + `${free[0]},${free[1]},0,DISPOSABLE authoring check row.,toda\n`);
      const { catalog } = await buildOk(t, root);
      const row = catalog.spheres.unstableGroups.find((r) => r.degree === free[0] && r.dimension === free[1]);
      assert.deepEqual(row, { degree: free[0], dimension: free[1], group: '0', note: 'DISPOSABLE authoring check row.', source: 'toda' });
    });

    await check('a named map builds from one aligned display, without separate endpoint sections', async () => {
      const t = base.clone(join(root, 'joint-map'));
      addSentinel(t);
      const formula = String.raw`\begin{aligned}
f\colon A&\longrightarrow B\\
\mathbb Z[x]&\longrightarrow\mathbb Z[y]\\
x&\longmapsto y.
\end{aligned}`;
      t.edit(`${PAGE_DIR}/${MAIN}.md`, s => s.replace('kind: Homology', 'kind: Maps').replace(DISPLAY_TEX, () => formula));
      const {catalog} = await buildOk(t, root);
      assert.match(formulaHtml(catalog,formula,'display'), /mtable/);
      assert.ok(record(catalog, MAIN).blocks.some(b => !b.aside && b.text.includes(formula)));
    });

    await check('a value or image can be given by a displayed equation without a map diagram', async () => {
      const t=base.clone(join(root,'computed-value'));
      addSentinel(t);
      const formula=String.raw`\operatorname{im}(f)=2\mathbb Z`;
      t.edit(`${PAGE_DIR}/${MAIN}.md`, s=>s.replace('kind: Homology','kind: Maps\nmapDisplay: value').replace(DISPLAY_TEX,()=>formula));
      const {catalog}=await buildOk(t,root);
      assert.equal(record(catalog,MAIN).mapDisplay,'value');
      assert.ok(formulaHtml(catalog,formula,'display').includes('katex-display'));
    });

    // Failures. Each starts from the clean build plus the sentinel page.
    const withPage = base.clone(join(root, 'with-page'));
    addSentinel(withPage);
    await buildOk(withPage, root);
    const mainFile = `${PAGE}/${MAIN}.md`, ymlFile = `${PAGE}/page.yml`;
    const failures = [
      ['contact.json: invalid recipient', { files: ['contact.json'], pattern: /email address/,
        mutate: (t) => t.write('content/_data/contact.json', JSON.stringify({email:'user@example.org?cc=not-allowed'})) }],
      ['duplicate result ID', { files: [`${MAIN}.md`], pattern: /duplicate/i,
        mutate: (t) => t.write(`content/homology-bu/${MAIN}.md`, mainMd()) }],
      ['result ID equal to an existing one', { files: [`${RELATED}.md`], pattern: /duplicate/i,
        mutate: (t) => t.write(`${PAGE_DIR}/${RELATED}.md`, mainMd()) }],
      ['page.yml: unknown browse area', { files: [ymlFile], pattern: /area/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, once(`area: ${AREA}`, 'area: no-such-area')) }],
      ['page.yml: missing description', { files: [ymlFile], pattern: /description/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s.replace(/^description:.*\n/m, '')) }],
      ['page.yml: unknown field', { files: [ymlFile], pattern: /unknown field|unknown/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s + 'id: authoring-check-sentinel\n') }],
      ['page.yml: sectionOrder names an unknown result', { files: [ymlFile], pattern: /sectionOrder/,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s + "sectionOrder:\n  - 'no-such-result'\n") }],
      ['collection must be boolean', { files: [ymlFile], pattern: /collection must be true or false/,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, s => s + "collection: 'true'\n") }],
      ['section group includes the lead calculation', { files: [ymlFile], pattern: /must be consecutive, disjoint, and follow/,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s + `sectionOrder: [${MAIN}, ${TABLED}]\nsectionGroups: {Related: [${MAIN}]}\n`) }],
      ['section group names a missing result', { files: [ymlFile], pattern: /sectionGroups/,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s + `sectionGroups: {Related: [absent-record]}\n`) }],
      ['page.yml: malformed YAML', { files: [ymlFile], pattern: /./,
        mutate: (t) => t.edit(`${PAGE_DIR}/page.yml`, (s) => s + "aliases: ['unterminated\n") }],
      ['page directory without page.yml', { files: [ymlFile], pattern: /page\.yml|ENOENT|no such file/i,
        mutate: (t) => t.remove(`${PAGE_DIR}/page.yml`) }],
      ['related: unknown result', { files: [MAIN], pattern: /related|unknown/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once(`related: [${RELATED}]`, 'related: [no-such-result]')) }],
      ['objects: unknown object', { files: [MAIN], pattern: /object/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('objects: [bu]', 'objects: [no-such-object]')) }],
      ['unknown front matter key', { files: [mainFile], pattern: /front matter key/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('kind: Homology', 'kind: Homology\norder: 3')) }],
      ['named map without joint presentation', { files: [mainFile], pattern: /aligned or gathered/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('kind: Homology','kind: Maps')) }],
      ['old separate endpoint sections', { files: [mainFile], pattern: /not separate Source\/Target/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('## Scope','## Source\n\nA graded module.\n\n## Scope')) }],
      ['coefficient calculation with no display', { files: [mainFile], pattern: /display line/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once(`$$${DISPLAY_TEX}$$`,`$${DISPLAY_TEX}$`)) }],
      ['principal display only in an explanation', { files: [mainFile], pattern: /display line/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('### Graded pieces', '### Graded pieces {.explanation}')) }],
      ['conflicting Details modifiers', { files: [mainFile], pattern: /at most one trailing/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('### Provenance {.aside}', '### Provenance {.aside} {.explanation}')) }],
      ['folded alternate presentation', { files: [mainFile], pattern: /ordinary Details blocks/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('### Graded pieces', '### Alternate presentations {.explanation}')) }],
      ['broken endpoint calculation link', { files: [mainFile], pattern: /unknown linked/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('## Coverage','[Missing calculation](#reference/complex-bordism?at=not-real).\n\n## Coverage')) }],
      ['source: non-http URL', { files: [mainFile], pattern: /http/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once(URL_1, 'ftp://example.org/sentinel.pdf')) }],
      ['source: new work missing year', { files: [mainFile], pattern: /missing citation year/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('Sentinel notes (2020)', 'Sentinel notes')) }],
      ['source: missing locator', { files: [mainFile], pattern: /locator/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once(' — Theorem 0.1 and Remark 0.2', '')) }],
      ['missing Sources section', { files: [mainFile], pattern: /Sources/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, (s) => s.replace(/\n## Sources[\s\S]*$/, '\n')) }],
      ['result without Result, Details or Table', { files: [`${MAIN}-thin`], pattern: /Result|Details|Table/,
        mutate: (t) => t.write(`${PAGE_DIR}/${MAIN}-thin.md`, `# Thin sentinel\n\n## Answer\n\n${PROSE}\n\n## Coverage\n\nNothing.\n\n## Sources\n\n- [Authoring Check · Sentinel notes (2020)](${URL_1}) — Theorem 0.1\n`) }],
      ['invalid math: unbalanced braces', { files: [], pattern: /KaTeX|ParseError|math|formula/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('with $|\\beta_{\\mathrm{chk}}|=2$', 'with $|\\beta_{\\mathrm{chk}|=2$')) }],
      ['invalid math: undefined macro', { files: [], pattern: /\\notamacro/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('with $|\\beta_{\\mathrm{chk}}|=2$', 'with $\\notamacro{2}$')) }],
      // KaTeX typesets ℤ (as \mathbb Z) but not accented text letters in math mode.
      ['invalid math: Unicode text letter in TeX', { files: [], pattern: /unicodeTextInMathMode/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('with $|\\beta_{\\mathrm{chk}}|=2$', 'with $\\beta_{\\mathrm{é}}$')) }],
      ['unmatched $', { files: [], pattern: /\$|unbalanced|unmatched/i,
        mutate: (t) => t.edit(`${PAGE_DIR}/${MAIN}.md`, once('Odd degrees vanish', 'Odd degrees $vanish')) }],
      ['table CSV without a Table section', { files: [`${MAIN}.csv`], pattern: /Table/,
        mutate: (t) => t.write(`${PAGE_DIR}/${MAIN}.csv`, 'a,b\n1,2\n') }],
      ['table CSV: ragged row', { files: [`${TABLED}.csv`], pattern: /expected 2 fields/,
        mutate: (t) => t.edit(`${PAGE_DIR}/${TABLED}.csv`, (s) => s + '6,1,extra\n') }],
      ['Table section pointing at a missing CSV', { files: [`${TABLED}.csv`], pattern: /missing/,
        mutate: (t) => t.remove(`${PAGE_DIR}/${TABLED}.csv`) }],
      ['sphere CSV: duplicate stem', { files: ['stable-stems.csv'], pattern: /duplicate entry for stem 2/,
        mutate: (t) => t.edit('content/spheres/stable-stems.csv', (s) => s + '2,\\mathbb{Z}/2,,ravenel-stable\n') }],
      ['sphere CSV: unknown source', { files: ['stable-stems.csv'], pattern: /unknown source/,
        mutate: (t) => t.edit('content/spheres/stable-stems.csv', once(',Generated by the stable composite $\\eta^2$.,ravenel-stable', ',Generated by the stable composite $\\eta^2$.,no-such-source')) }],
      ['page directory with an invalid name', { files: ['Authoring_Check'], pattern: /lowercase|directory/i,
        mutate: (t) => { t.write('content/Authoring_Check/page.yml', pageYml()); t.write(`content/Authoring_Check/${MAIN}-x.md`, mainMd()); } }],
    ];
    const limit = Math.max(1, Math.min(8, availableParallelism() - 1));
    const queue = [...failures];
    await Promise.all(Array.from({ length: limit }, async () => {
      for (let item; (item = queue.shift());) {
        const [name, spec] = item;
        await check('rejects ' + name, () => expectFailure(withPage, root, name, spec));
      }
    }));
  } finally {
    if (keep) console.log('kept ' + root);
    else rmSync(root, { recursive: true, force: true });
  }
}

const started = Date.now();
try {
  await main();
} catch (error) {
  results.push({ name: 'setup', ok: false, error });
}
const order = (r) => (r.name.startsWith('rejects ') ? 1 : 0);
for (const r of results.sort((a, b) => order(a) - order(b))) {
  console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.name}${r.ms !== undefined ? ` (${(r.ms / 1000).toFixed(1)} s)` : ''}`);
  if (!r.ok) console.log(String(r.error?.stack || r.error).replace(/^/gm, '     '));
}
const failed = results.filter((r) => !r.ok).length;
console.log(`${results.length - failed}/${results.length} checks passed in ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exitCode = failed ? 1 : 0;
