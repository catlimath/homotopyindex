// Reader and writer for result files: content/<page-id>/<record-id>.md.
//
// A result file is Markdown with optional YAML front matter:
//
//   ---
//   kind: Coefficients
//   objects: [mu]
//   aliases:
//     - 'MU_*'
//   ---
//
//   # $\mathrm{MU}_*$: polynomial generators
//
//   ## Answer        (optional short preview; each section appears at most once,
//   ## Summary        in any order; Sources and at least one of Result,
//   ## Scope          Details or Table are required)
//   ## Result        (the statement; required for legacy proposals)
//                    For maps, group domain, codomain and action in a single TeX
//                    display in Result or Details; use one display per direction.
//   ## Table         (caption text, then a last line `Data: [<id>.csv](<id>.csv)`)
//   ## Coverage      (optional indexing note, not rendered)
//   ## Details       (`### Heading`, optionally ending in {.aside}, {.continuation}, {.paragraph} or {.explanation})
//   ## Sources       (required; one item per line: `- [Label](https://example.org/paper) — locator`)
//
// The record id is the file's basename. The H1 is the section title; `title` and
// `display` default to it and appear in the front matter only when they differ
// (legacy proposals have no `display` unless one is given).
// Text sections are raw Markdown with $…$ TeX and are returned verbatim, without
// surrounding blank lines. A line of section text may not start with `#`.
//
// Front matter keys (all optional): title, display, crossReferenceTitle, kind, browse, group, keywords
// (strings); objects, related, alsoIn (lists of ids; alsoIn names extra browse
// groups); aliases (list of strings); family,
// degreeTable (maps); arrows (list of maps); basedOnly (boolean); legacy (`proposal`
// for records migrated from the old proposal collection). The id, page, ordering and
// generated fields (sectionTitle, pageTitle, pageDescription, page, construction) are
// not stored here.
//
// Front matter is YAML 1.2 (core schema); tools/yaml.mjs's header lists what it rejects.
// Error line numbers are file line numbers.
//
// A table lives in the adjacent CSV file with the same basename: header row first,
// then one line per row, all cells strings.
import { existsSync, readFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { parseYaml } from './yaml.mjs';
import { readCsv, writeCsv } from './csv.mjs';
import { checkSearchFields, searchKeys } from './search-metadata.mjs';

const STRING_KEYS = ['title', 'display', 'crossReferenceTitle', 'kind', 'browse', 'group', 'keywords', 'mapDisplay'];
const ID_LIST_KEYS = ['objects', 'related', 'alsoIn'];
const MAP_KEYS = ['family', 'degreeTable'];
const FRONT_MATTER_KEYS = [...searchKeys, ...STRING_KEYS, ...ID_LIST_KEYS, 'aliases', ...MAP_KEYS, 'arrows', 'basedOnly', 'legacy'];
const GENERATED_KEYS = ['id', 'sectionTitle', 'pageTitle', 'pageDescription', 'page', 'construction'];
const LEGACY_VALUES = ['proposal'];

// Body sections: heading -> record field, in the order the writer emits them.
const TEXT_SECTIONS = { Answer: 'answer', Summary: 'summary', Scope: 'scope', Result: 'result' };
const SECTION_ORDER = ['Answer', 'Summary', 'Scope', 'Result', 'Table', 'Coverage', 'Details', 'Sources'];
const BODY_KEYS = [...Object.values(TEXT_SECTIONS), 'coverage', 'table', 'blocks', 'sources'];

const BLOCK_MODIFIERS = ['aside', 'continuation', 'paragraph', 'explanation'];
const SOURCE_SEPARATOR = ' — ';
const ID = /^[a-z0-9][a-z0-9-]*$/;

class ResultError extends Error {}
const fail = (file, line, message) => {
  throw new ResultError(line ? `${file}:${line}: ${message}` : `${file}: ${message}`);
};

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// ---------------------------------------------------------------------------
// Reading

export function readResult(file) {
  const id = basename(file).replace(/\.md$/, '');
  if (!file.endsWith('.md') || !ID.test(id)) fail(file, 0, 'a result file must be named <lowercase-kebab-id>.md');
  let text;
  try { text = readFileSync(file, 'utf8'); } catch (error) { fail(file, 0, `cannot read: ${error.message}`); }
  const csvFile = join(dirname(file), `${id}.csv`);
  const csvText = existsSync(csvFile) ? readFileSync(csvFile, 'utf8') : undefined;
  return parseResult(text, { file, id, csvFile, csvText });
}

// As readResult, from text. `csvText` is the adjacent table, if any.
export function parseResult(text, { file, id, csvFile = `${id}.csv`, csvText }) {
  if (text.startsWith('\uFEFF')) text = text.slice(1);
  text = text.replaceAll('\r\n', '\n');
  if (text.includes('\r')) fail(file, text.slice(0, text.indexOf('\r')).split('\n').length, 'carriage return without a following line feed; use LF or CRLF line endings');
  if (/<\s*(script|style|iframe)\b/i.test(text)) fail(file, 0, 'raw <script>, <style> or <iframe> is not allowed in a result file');
  const lines = text.split('\n');

  // Front matter.
  let meta = {};
  let start = 0;
  if (lines[0] === '---') {
    const end = lines.indexOf('---', 1);
    if (end < 0) fail(file, 1, 'front matter starting with `---` is not closed by a `---` line');
    // A leading empty line keeps YAML line numbers equal to file line numbers.
    let parsed;
    try { parsed = parseYaml('\n' + lines.slice(1, end).join('\n'), file); } catch (error) {
      throw new ResultError(error.message.startsWith(file) ? error.message : `${file}: front matter: ${error.message}`);
    }
    if (parsed != null && !isPlainObject(parsed)) fail(file, 2, 'front matter must be a map of `key: value` lines');
    meta = parsed || {};
    start = end + 1;
  }
  const metaLine = (key) => {
    const at = lines.findIndex((line, i) => i < start && line.startsWith(key + ':'));
    return at < 0 ? 1 : at + 1;
  };
  for (const key of Object.keys(meta)) {
    if (GENERATED_KEYS.includes(key)) fail(file, metaLine(key), `\`${key}\` is derived (from the file name, H1 or page manifest); remove it`);
    if (BODY_KEYS.includes(key)) fail(file, metaLine(key), `\`${key}\` belongs in the body as a \`##\` section, not in front matter`);
    if (!FRONT_MATTER_KEYS.includes(key)) fail(file, metaLine(key), `unknown front matter key \`${key}\`; expected one of ${FRONT_MATTER_KEYS.join(', ')}`);
  }
  checkMeta(meta, file, metaLine);

  // Body: one H1, then `##` sections.
  let title;
  const sections = new Map(); // heading -> { line, lines: [[lineNumber, text]] }
  let current = null;
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    const n = i + 1;
    if (/^\s*```|^\s*~~~/.test(line)) fail(file, n, 'code blocks are not supported in result files');
    const heading = line.match(/^(#+)(\s+(.*?))?\s*$/);
    if (/^\s+#/.test(line) && current?.name !== 'Details') fail(file, n, 'indented `#` line; headings must start in the first column');
    if (heading && heading[1].length === 1) {
      if (title !== undefined) fail(file, n, 'only one `#` title is allowed; use `##` for sections and `###` for blocks under Details');
      if (!heading[3]) fail(file, n, 'empty `#` title');
      title = heading[3];
      continue;
    }
    if (title === undefined) {
      if (line.trim() === '') continue;
      fail(file, n, 'expected the `# Title` line before any other content');
    }
    if (heading && heading[1].length === 2) {
      const name = heading[3] || '';
      if (name === 'Source' || name === 'Target') fail(file, n, 'place the map, its presentations and its rule together in an aligned display in Result or Details, not separate Source/Target sections');
      if (!SECTION_ORDER.includes(name)) fail(file, n, `unknown section \`## ${name}\`; expected one of ${SECTION_ORDER.join(', ')}`);
      if (sections.has(name)) fail(file, n, `duplicate section \`## ${name}\``);
      current = { name, line: n, lines: [] };
      sections.set(name, current);
      continue;
    }
    if (heading && heading[1].length === 3 && current?.name === 'Details') { current.lines.push([n, line]); continue; }
    if (line.startsWith('#')) fail(file, n, heading ? `\`${heading[1]}\` heading not allowed here; \`###\` blocks belong under \`## Details\`` : 'a line may not start with `#`');
    if (!current) {
      if (line.trim() === '') continue;
      fail(file, n, 'text after the title must be inside a `##` section (for example `## Answer`)');
    }
    current.lines.push([n, line]);
  }
  if (title === undefined) fail(file, 0, 'missing `# Title` line');

  const legacy = meta.legacy;
  // Legacy proposals had no display label; new records default it to the H1.
  const record = { id, title: meta.title ?? title, ...(meta.display !== undefined || !legacy ? { display: meta.display ?? title } : {}), sectionTitle: title };
  for (const key of STRING_KEYS) if (meta[key] !== undefined) record[key] = meta[key];
  record.objects = meta.objects ?? [];
  if (meta.aliases !== undefined || !legacy) record.aliases = meta.aliases ?? [];
  for (const key of ['related', 'alsoIn', 'family', 'arrows', 'degreeTable', 'basedOnly']) if (meta[key] !== undefined) record[key] = meta[key];

  for (const [name, field] of Object.entries(TEXT_SECTIONS)) {
    if (sections.has(name)) record[field] = sectionText(sections.get(name), file);
  }
  if (sections.has('Coverage')) record.coverage = sectionText(sections.get('Coverage'), file);
  if (legacy === 'proposal' && !sections.has('Result')) fail(file, 0, 'a legacy proposal needs a `## Result` section');
  if (!['Result', 'Details', 'Table'].some((name) => sections.has(name))) {
    fail(file, 0, 'state the mathematics in `## Result`, `## Details` or `## Table`; `## Answer` is only a short preview');
  }

  if (sections.has('Details')) record.blocks = readBlocks(sections.get('Details'), file);
  else if (!legacy) record.blocks = [];

  if (sections.has('Table')) record.table = readTable(sections.get('Table'), file, id, csvFile, csvText);
  else if (csvText !== undefined) fail(csvFile, 0, `no \`## Table\` section in ${basename(file)} points to this table`);

  for (const key of searchKeys) if (meta[key] !== undefined) record[key] = meta[key];
  checkSearchFields(record, file);
  if (!sections.has('Sources')) fail(file, 0, 'missing `## Sources` section; every result needs at least one citation');
  record.sources = readSources(sections.get('Sources'), file);
  return { record, legacy };
}

function checkMeta(meta, file, metaLine) {
  const bad = (key, message) => fail(file, metaLine(key), `\`${key}\` ${message}`);
  for (const key of STRING_KEYS) {
    if (key in meta && (typeof meta[key] !== 'string' || meta[key].trim() === '')) bad(key, 'must be a non-empty string');
  }
  if ('mapDisplay' in meta && meta.mapDisplay !== 'value') bad('mapDisplay', 'must be value (omit for a structural map)');
  for (const key of ID_LIST_KEYS) {
    if (key in meta && (!Array.isArray(meta[key]) || meta[key].some((v) => typeof v !== 'string' || !ID.test(v)))) {
      bad(key, 'must be a list of lowercase-kebab ids, e.g. `[mu, bp]`');
    }
  }
  if ('aliases' in meta && (!Array.isArray(meta.aliases) || meta.aliases.some((v) => typeof v !== 'string' || v.trim() === ''))) {
    bad('aliases', 'must be a list of non-empty strings');
  }
  for (const key of MAP_KEYS) if (key in meta && !isPlainObject(meta[key])) bad(key, 'must be a map, e.g. `{space: bu, theory: general, variance: Homology}`');
  if ('arrows' in meta && (!Array.isArray(meta.arrows) || !meta.arrows.every(isPlainObject))) bad('arrows', 'must be a list of maps, e.g. `- {from: bsu, to: bu, role: named}`');
  if ('basedOnly' in meta && typeof meta.basedOnly !== 'boolean') bad('basedOnly', 'must be true or false');
  if ('legacy' in meta && !LEGACY_VALUES.includes(meta.legacy)) bad('legacy', `must be ${LEGACY_VALUES.join(' or ')}; omit it for new results`);
}

// Lines of a section without surrounding blank lines.
function trimmed(section) {
  const lines = section.lines.slice();
  while (lines.length && lines[0][1].trim() === '') lines.shift();
  while (lines.length && lines.at(-1)[1].trim() === '') lines.pop();
  return lines;
}

function sectionText(section, file) {
  const lines = trimmed(section);
  if (!lines.length) fail(file, section.line, `empty \`## ${section.name}\` section; remove it or add text`);
  return lines.map(([, line]) => line).join('\n');
}

function readBlocks(section, file) {
  const blocks = [];
  let block = null;
  const finish = () => {
    if (!block) return;
    const lines = trimmed(block);
    if (!lines.length) fail(file, block.line, `empty block \`### ${block.heading}\``);
    blocks.push({ ...(block.modifier ? { [block.modifier]: true } : {}), heading: block.heading, text: lines.map(([, l]) => l).join('\n') });
  };
  for (const [n, line] of section.lines) {
    const heading = line.match(/^###(\s+(.*?))?\s*$/);
    if (heading) {
      finish();
      let text = heading[2] || '';
      const modifier = BLOCK_MODIFIERS.find(key => text === `{.${key}}` || text.endsWith(` {.${key}}`));
      if (modifier) text = text.slice(0, -`{.${modifier}}`.length).trimEnd();
      if (!text) fail(file, n, 'empty `###` block heading');
      if (text.includes('{.')) fail(file, n, 'expected at most one trailing ` {.aside}`, ` {.continuation}`, ` {.paragraph}` or ` {.explanation}`');
      if (modifier === 'explanation' && text.includes('$$')) fail(file, n, 'use inline math in the explanation heading; put displays in its body');
      if (modifier === 'explanation' && (text === 'Alternate presentations' || /^Examples?(?:\.|$)/.test(text))) {
        fail(file, n, 'keep alternate presentations and examples in ordinary Details blocks, not explanations');
      }
      block = { heading: text, modifier, line: n, lines: [], name: text };
      continue;
    }
    if (!block) {
      if (line.trim() === '') continue;
      fail(file, n, '`## Details` holds only `### Heading` blocks; put this text under a `###` heading');
    }
    block.lines.push([n, line]);
  }
  finish();
  if (!blocks.length) fail(file, section.line, 'empty `## Details` section; remove it or add `###` blocks');
  return blocks;
}

const SOURCE_LINE = /^- \[(.+)\]\((<[^<>\s]+>|[^<>\s()]+)\)(?: — (.*))?$/;

function readSources(section, file) {
  const sources = [];
  for (const [n, line] of section.lines) {
    if (line.trim() === '') continue;
    const match = line.match(SOURCE_LINE);
    if (!match) fail(file, n, 'expected a citation line `- [Author · Title](https://…) — exact locator`');
    const [, label, rawUrl, detail] = match;
    const url = rawUrl.startsWith('<') ? rawUrl.slice(1, -1) : rawUrl;
    checkUrl(url, file, n);
    if (detail === undefined || detail.trim() === '') fail(file, n, 'add the exact locator after ` — ` (theorem, section, equation or page)');
    if (detail !== detail.trim() || label !== label.trim()) fail(file, n, 'unexpected surrounding whitespace in the citation');
    sources.push({ label, detail, url });
  }
  if (!sources.length) fail(file, section.line, 'empty `## Sources` section; every result needs at least one citation');
  return sources;
}

function checkUrl(url, file, line) {
  let parsed;
  try { parsed = new URL(url); } catch { fail(file, line, `invalid URL ${url}`); }
  if (!['http:', 'https:'].includes(parsed.protocol)) fail(file, line, `only http(s) URLs are allowed, not ${url}`);
}

function readTable(section, file, id, csvFile, csvText) {
  const lines = trimmed(section);
  const pointer = `Data: [${id}.csv](${id}.csv)`;
  if (!lines.length || lines.at(-1)[1] !== pointer) {
    fail(file, lines.at(-1)?.[0] ?? section.line, `the last line of \`## Table\` must be \`${pointer}\` (the CSV file next to this one)`);
  }
  if (csvText === undefined) fail(file, lines.at(-1)[0], `table file ${csvFile} is missing`);
  const rows = readCsv(csvText, csvFile);
  if (rows.length < 2) fail(csvFile, 0, 'a table needs a header row and at least one data row');
  const caption = lines.slice(0, -1);
  while (caption.length && caption.at(-1)[1].trim() === '') caption.pop();
  return {
    ...(caption.length ? { caption: caption.map(([, l]) => l).join('\n') } : {}),
    columns: rows[0],
    rows: rows.slice(1),
  };
}

// ---------------------------------------------------------------------------
// Writing (the inverse of parseResult, used for migration and tests)

// Returns { markdown, csv } where csv is undefined without a table. `record.sectionTitle`
// (or else `record.display`) becomes the H1.
export function formatResult(record, { legacy } = {}) {
  const where = record.id || 'record';
  for (const key of Object.keys(record)) {
    if (!['id', 'sectionTitle', ...FRONT_MATTER_KEYS, ...BODY_KEYS].includes(key)) throw new Error(`${where}: cannot store field ${key}`);
  }
  if (legacy !== undefined && !LEGACY_VALUES.includes(legacy)) throw new Error(`${where}: unknown legacy collection ${legacy}`);
  const h1 = record.sectionTitle ?? record.display ?? record.title;
  if (typeof h1 !== 'string' || !h1.trim() || h1.includes('\n')) throw new Error(`${where}: needs a one-line title`);

  const meta = [];
  const put = (key, value) => meta.push(`${key}: ${value}`);
  for (const key of STRING_KEYS) {
    if (record[key] === undefined || ((key === 'title' || key === 'display') && record[key] === h1)) continue;
    put(key, yamlScalar(record[key], false));
  }
  if (record.objects?.length) meta.push(...yamlList('objects', record.objects));
  if (record.aliases !== undefined && !(record.aliases.length === 0 && !legacy)) {
    meta.push(record.aliases.length ? 'aliases:' : 'aliases: []', ...record.aliases.map((a) => `  - ${yamlQuoted(a)}`));
  }
  for (const key of searchKeys) if (record[key] !== undefined) {
    meta.push(record[key].length ? `${key}:` : `${key}: []`, ...record[key].map(value => '  - ' + yamlFlow(value)));
  }
  for (const key of ['related', 'alsoIn']) if (record[key] !== undefined) meta.push(...yamlList(key, record[key]));
  if (record.family !== undefined) put('family', yamlFlow(record.family));
  if (record.arrows !== undefined) meta.push('arrows:', ...record.arrows.map((a) => `  - ${yamlFlow(a)}`));
  if (record.degreeTable !== undefined) put('degreeTable', yamlFlow(record.degreeTable));
  if (record.basedOnly !== undefined) put('basedOnly', yamlFlow(record.basedOnly));
  if (legacy) put('legacy', legacy);

  const out = [];
  if (meta.length) out.push('---', ...meta, '---', '');
  out.push(`# ${h1}`);
  const section = (name, body) => out.push('', `## ${name}`, '', body);
  const text = (value, what) => {
    if (typeof value !== 'string' || !value.trim()) throw new Error(`${where}: empty ${what}`);
    if (value !== value.replace(/^\s*\n|\n\s*$/g, '') || /^\s*(#|```|~~~)/m.test(value)) throw new Error(`${where}: ${what} cannot be stored verbatim`);
    return value;
  };
  let csv;
  for (const name of SECTION_ORDER) {
    if (TEXT_SECTIONS[name]) { if (record[TEXT_SECTIONS[name]] !== undefined) section(name, text(record[TEXT_SECTIONS[name]], name)); continue; }
    if (name === 'Coverage' && record.coverage !== undefined) section(name, text(record.coverage, 'coverage'));
    if (name === 'Table' && record.table) {
      const { caption, columns, rows, ...rest } = record.table;
      if (Object.keys(rest).length) throw new Error(`${where}: unsupported table fields ${Object.keys(rest)}`);
      csv = writeCsv([columns, ...rows]);
      const pointer = `Data: [${record.id}.csv](${record.id}.csv)`;
      section(name, caption === undefined ? pointer : `${text(caption, 'table caption')}\n\n${pointer}`);
    }
    if (name === 'Details' && record.blocks?.length) {
      section(name, record.blocks.map((b) => {
        const { heading, text: body, ...fields } = b;
        const modifiers = Object.keys(fields).filter(key => fields[key] !== undefined);
        if (Object.keys(fields).some(key => !BLOCK_MODIFIERS.includes(key)) || modifiers.length > 1 || modifiers.some(key => fields[key] !== true)) throw new Error(`${where}: unsupported block fields`);
        if (/\n|\{\./.test(heading)) throw new Error(`${where}: block heading cannot be stored`);
        return `### ${heading}${modifiers.length ? ` {.${modifiers[0]}}` : ''}\n\n${text(body, `block ${heading}`)}`;
      }).join('\n\n'));
    }
    if (name === 'Sources') {
      if (!record.sources?.length) throw new Error(`${where}: no sources`);
      section(name, record.sources.map(({ label, detail, url, ...rest }) => {
        if (Object.keys(rest).length) throw new Error(`${where}: unsupported source fields`);
        const target = /[\s()<>]/.test(url) ? `<${url}>` : url;
        const line = `- [${label}](${target})${SOURCE_SEPARATOR}${detail}`;
        if (line.includes('\n') || !SOURCE_LINE.test(line)) throw new Error(`${where}: citation cannot be stored: ${label}`);
        return line;
      }).join('\n'));
    }
  }
  return { markdown: out.join('\n') + '\n', csv };
}

const RESERVED = /^(true|false|null|yes|no|on|off|y|n|~)$/i;

function yamlQuoted(value) {
  if (/[\n\r\t]/.test(value)) throw new Error(`cannot write multi-line YAML string ${JSON.stringify(value)}`);
  return `'${value.replaceAll("'", "''")}'`;
}

function yamlScalar(value, flow) {
  if (typeof value === 'boolean') return String(value);
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) throw new Error(`cannot write number ${value}`);
    return String(value);
  }
  if (typeof value !== 'string') throw new Error(`cannot write YAML value ${JSON.stringify(value)}`);
  const plain = flow ? /^[A-Za-z][A-Za-z0-9-]*$/ : /^[A-Za-z][A-Za-z0-9 -]*[A-Za-z0-9]$|^[A-Za-z]$/;
  return plain.test(value) && !RESERVED.test(value) && !/ {2}| -/.test(value) ? value : yamlQuoted(value);
}

function yamlFlow(value) {
  if (Array.isArray(value)) return `[${value.map(yamlFlow).join(', ')}]`;
  if (isPlainObject(value)) {
    return `{${Object.entries(value).map(([k, v]) => {
      if (!/^[A-Za-z][A-Za-z0-9]*$/.test(k)) throw new Error(`cannot write YAML key ${k}`);
      return `${k}: ${yamlFlow(v)}`;
    }).join(', ')}}`;
  }
  return yamlScalar(value, true);
}

function yamlList(key, list) {
  const flow = `${key}: ${yamlFlow(list)}`;
  return flow.length <= 100 ? [flow] : [`${key}:`, ...list.map((v) => `  - ${yamlScalar(v, true)}`)];
}
