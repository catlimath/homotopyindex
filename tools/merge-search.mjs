// Import reviewed names and index terms into their owners. Only the named YAML fields are rewritten.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { parseYaml } from './yaml.mjs';
import yaml from './vendor/js-yaml/js-yaml.mjs';

const root = fileURLToPath(new URL('../content/', import.meta.url));
const options = Object.fromEntries(['names', 'headings', 'terms'].map(k => [k, { type: 'string' }]));
options['replace-index'] = { type: 'boolean' };
const { values } = parseArgs({ options });
if (values['replace-index'] && !values.terms) throw Error('--replace-index requires a complete --terms TSV');
if (!Object.keys(values).length) throw Error('Usage: node tools/merge-search.mjs [--names JSON] [--headings JSON] [--terms TSV]');
const read = file => readFileSync(file, 'utf8');
const files = new Map();
function add(page, id, field, value) {
  const slug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  if (!slug.test(page) || (id && !slug.test(id))) throw Error(`Invalid destination ${page}/${id}`);
  const file = join(root, page, id ? id + '.md' : 'page.yml');
  if (!files.has(file)) files.set(file, { names: [], index: [] });
  files.get(file)[field].push(value);
}
if (values.names) for (const r of JSON.parse(read(values.names))) add(r.page, r.id, 'names', r.name);
if (values.headings) for (const r of JSON.parse(read(values.headings))) {
  if (r.disposition === 'calculation') add(r.page, r.id, 'names', { name: r.name, heading: r.heading });
}
if (values.terms) {
  if (values['replace-index']) {
    for (const page of readdirSync(root, { withFileTypes: true }).filter(p => p.isDirectory() && !p.name.startsWith('_'))) {
      for (const name of readdirSync(join(root, page.name)).filter(f => f === 'page.yml' || f.endsWith('.md'))) {
        const file = join(root, page.name, name);
        if (!files.has(file)) files.set(file, { names: [], index: [] });
      }
    }
  }
  const [headers, ...rows] = read(values.terms).trimEnd().split(/\r?\n/).map(s => s.split('\t'));
  for (const k of ['page', 'record_id', 'term', 'principal']) if (!headers.includes(k)) throw Error('Missing TSV column: ' + k);
  for (const row of rows) {
    const { page, record_id, term, principal } = Object.fromEntries(headers.map((k,i) => [k, row[i]]));
    if (!term?.trim() || !/^(true|false|yes|no|0|1)$/i.test(principal)) throw Error(`Invalid index row: ${row}`);
    add(page, record_id, 'index', /^(yes|true|1)$/i.test(principal) ? { term, principal: true } : term);
  }
}

function merge(source, changes, file) {
  const record = file.endsWith('.md');
  const front = record && /^---\r?\n([\s\S]*?\r?\n)---(?:\r?\n|$)/.exec(source);
  let header = record ? front?.[1] || '' : source;
  const parsed = parseYaml(header, file) || {};
  let changed = false;
  for (const [field, additions] of Object.entries(changes)) {
    const replace = field === 'index' && values['replace-index'];
    if (!additions.length && !replace) continue;
    const existing = parsed[field] || [];
    const key = v => field === 'index' ? v.term ?? v : JSON.stringify([v.name ?? v, v.heading, v.column]);
    const merged = new Map((replace ? [] : existing).map(v => [key(v), v]));
    for (const v of additions) merged.set(key(v), v);
    const terms = [...merged.values()];
    if (JSON.stringify(existing) === JSON.stringify(terms)) continue;
    const block = yaml.dump({ [field]: terms }, { lineWidth: -1, noRefs: true, quotingType: "'" });
    const fieldBlock = new RegExp(`^${field}:[^\\n]*(?:\\n(?:[ \\t]+|-(?: |$))[^\\n]*)*(?:\\n|$)`, 'm');
    header = fieldBlock.test(header) ? header.replace(fieldBlock, () => block) : header.trimEnd() + '\n' + block;
    changed = true;
  }
  if (!changed) return source;
  return record ? `---\n${header.trimStart()}---\n` + source.slice(front?.[0].length || 0) : header;
}
// Parse every input and compute all replacements before writing any file.
const edits = [];
for (const [file, changes] of files) {
  const source = read(file), updated = merge(source, changes, file);
  if (source !== updated) edits.push([file, updated]);
}
for (const [file, updated] of edits) writeFileSync(file, updated);
console.log(`Updated search metadata in ${edits.length} file(s).`);
