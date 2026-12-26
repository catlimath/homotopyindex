// Reads the authored sphere tables from a folder such as content/spheres:
//
//   stable-stems.csv     header: stem,group,note,source
//   unstable-groups.csv  header: degree,dimension,group,note,source
//   sources.json         { "<source id>": { "label", "locator"?, "detail"?, "url" }, ... }
//
// Integral additive groups. An omitted entry is outside this catalog, not zero.
// For pi_m(S^n), degree = m, dimension = n and stem = m - n.
//
// CSV cells are taken literally, so TeX needs no escaping there; an empty note cell
// means "no note". In sources.json, a TeX backslash must be written as \\.
// Rows keep their file order. readSpheres returns the same shape as the old
// spheres.mjs exports, and throws one Error listing every problem it finds.

import { readFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { readCsvRecords } from './csv.mjs';

export const sphereFiles = {
  stableStems: 'stable-stems.csv',
  unstableGroups: 'unstable-groups.csv',
  sources: 'sources.json',
};
export const stableStemColumns = ['stem', 'group', 'note', 'source'];
export const unstableGroupColumns = ['degree', 'dimension', 'group', 'note', 'source'];
// Output order of source fields. Label and URL are required.
export const sourceFields = ['label', 'locator', 'detail', 'url'];
// sphere-view.js cites these by ID without checking that they exist.
export const sourcesCitedByView = ['isaksen-wang-xu', 'toda', 'connectivity-and-degree', 'freudenthal'];

const controlCharacter = /[\u0000-\u001f\u007f]/;
const sourceId = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
const nonnegativeInteger = /^(?:0|[1-9][0-9]*)$/;

function unbalancedDollars(text) {
  return (text.match(/(?<!\\)\$/g) ?? []).length % 2 === 1;
}

// Problems with a string that is common to CSV cells and JSON values.
function textProblem(value) {
  if (controlCharacter.test(value)) {
    return 'contains a line break, tab or other control character';
  }
  if (value !== value.trim()) return 'has leading or trailing whitespace';
  return null;
}

// Throws if a syntactically valid JSON text repeats a key within one object,
// which JSON.parse would otherwise resolve silently in favour of the last one.
function checkDuplicateKeys(text, label) {
  const stack = [];
  let line = 1;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '\n') line++;
    else if (c === '{') stack.push({ keys: new Map(), expectKey: true });
    else if (c === '[') stack.push(null);
    else if (c === '}' || c === ']') stack.pop();
    else if (c === ',') { if (stack.at(-1)) stack.at(-1).expectKey = true; }
    else if (c === ':') stack.at(-1).expectKey = false;
    else if (c === '"') {
      let j = i + 1;
      while (text[j] !== '"') j += text[j] === '\\' ? 2 : 1;
      const top = stack.at(-1);
      if (top?.expectKey) {
        const key = JSON.parse(text.slice(i, j + 1));
        if (top.keys.has(key)) {
          throw new Error(`${label}:${line}: duplicate key ${JSON.stringify(key)} (first on line ${top.keys.get(key)})`);
        }
        top.keys.set(key, line);
      }
      i = j;
    }
  }
}

function parseSources(text, label, problems) {
  if (text.startsWith('\uFEFF')) text = text.slice(1);
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new Error(`${label}: invalid JSON: ${error.message}`);
  }
  checkDuplicateKeys(text, label);
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error(`${label}: expected an object mapping source IDs to sources`);
  }
  const sources = {};
  for (const [id, source] of Object.entries(data)) {
    const where = `${label}: source ${JSON.stringify(id)}`;
    if (!sourceId.test(id)) {
      problems.push(`${where}: ID must be lowercase words joined by hyphens, starting with a letter`);
      continue;
    }
    if (source === null || typeof source !== 'object' || Array.isArray(source)) {
      problems.push(`${where}: expected an object`);
      continue;
    }
    for (const key of Object.keys(source)) {
      if (!sourceFields.includes(key)) problems.push(`${where}: unknown field ${JSON.stringify(key)}; allowed fields are ${sourceFields.join(', ')}`);
    }
    const output = {};
    for (const field of sourceFields) {
      if (!(field in source)) {
        if (field === 'label' || field === 'url') problems.push(`${where}: missing ${field}`);
        continue;
      }
      const value = source[field];
      if (typeof value !== 'string' || value === '') {
        problems.push(`${where}: ${field} must be a nonempty string (omit optional fields instead of leaving them empty)`);
        continue;
      }
      const problem = textProblem(value);
      if (problem) {
        problems.push(`${where}: ${field} ${problem}`
          + (controlCharacter.test(value) ? '; write TeX backslashes as \\\\ in JSON (\\t, \\n, \\b, \\f and \\r are escapes)' : ''));
      }
      if (field === 'url' && !/^https?:\/\/\S+$/.test(value)) problems.push(`${where}: url must start with http:// or https:// and contain no spaces`);
      if (field !== 'url' && unbalancedDollars(value)) problems.push(`${where}: ${field} has an unmatched $`);
      output[field] = value;
    }
    sources[id] = output;
  }
  for (const id of sourcesCitedByView) {
    if (!Object.hasOwn(data, id)) problems.push(`${label}: missing source ${JSON.stringify(id)}, which sphere-view.js cites by ID`);
  }
  return sources;
}

function parseTable(text, label, columns, keyColumns, sources, problems) {
  const [header, ...records] = readCsvRecords(text, label);
  if (header.fields.join(',') !== columns.join(',')) {
    throw new Error(`${label}:${header.line}: header must be exactly ${columns.join(',')}; found ${header.fields.join(',')}`);
  }
  const rows = [];
  const firstLine = new Map();
  for (const { line, fields } of records) {
    const where = `${label}:${line}`;
    const cells = Object.fromEntries(columns.map((column, index) => [column, fields[index]]));
    let valid = true;
    const complain = message => { problems.push(`${where}: ${message}`); valid = false; };
    for (const column of columns) {
      const problem = textProblem(cells[column]);
      if (problem) complain(`${column} ${problem}`);
    }
    const row = {};
    for (const column of keyColumns) {
      const value = cells[column];
      if (!nonnegativeInteger.test(value) || !Number.isSafeInteger(Number(value))) {
        complain(`${column} ${JSON.stringify(value)} is not a nonnegative integer written in decimal without leading zeros`);
      }
      row[column] = Number(value);
    }
    if (cells.group === '') complain('group is empty');
    else if (cells.group.includes('$')) complain('group is a TeX formula and must not contain $');
    if (unbalancedDollars(cells.note)) complain('note has an unmatched $');
    if (!Object.hasOwn(sources, cells.source)) complain(`unknown source ${JSON.stringify(cells.source)}`);
    const key = keyColumns.map(column => `${column} ${cells[column]}`).join(', ');
    if (firstLine.has(key)) complain(`duplicate entry for ${key} (first on line ${firstLine.get(key)})`);
    else firstLine.set(key, line);

    row.group = cells.group;
    if (cells.note !== '') row.note = cells.note;
    row.source = cells.source;
    if (valid) rows.push(row);
  }
  return rows;
}

// Parses the three files from their texts. Labels are used in error messages.
export function parseSpheres({ stableStems, unstableGroups, sources }, labels = sphereFiles) {
  const problems = [];
  const sphereSources = parseSources(sources, labels.sources, problems);
  const result = {
    stableStems: parseTable(stableStems, labels.stableStems, stableStemColumns, ['stem'], sphereSources, problems),
    unstableGroups: parseTable(unstableGroups, labels.unstableGroups, unstableGroupColumns, ['degree', 'dimension'], sphereSources, problems),
    sphereSources,
  };
  if (problems.length) {
    const error = new Error(`Invalid sphere tables (${problems.length} ${problems.length === 1 ? 'problem' : 'problems'}):\n` + problems.join('\n'));
    error.problems = problems;
    throw error;
  }
  return result;
}

export function readSpheres(folder) {
  if (typeof folder !== 'string' || !isAbsolute(folder)) {
    throw new Error(`readSpheres: expected an absolute folder path, got ${JSON.stringify(folder)}`);
  }
  const texts = {};
  const labels = {};
  for (const [name, file] of Object.entries(sphereFiles)) {
    labels[name] = join(folder, file);
    texts[name] = readFileSync(labels[name], 'utf8');
  }
  return parseSpheres(texts, labels);
}
