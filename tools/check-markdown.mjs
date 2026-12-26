// Check Markdown result bodies (result and blocks[].text) against the supported subset.
// Run: node tools/check-markdown.mjs [content-dir | index.html]
// Errors are syntax that would be shown literally or dropped; warnings are likely typos.
// Exit status 1 if there is any error.
import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const source = readFileSync(fileURLToPath(new URL('../markdown-view.js', import.meta.url)), 'utf8');
const context = vm.createContext({ URL });
vm.runInContext(source + '\n;globalThis.md={markdownTree,mdProtect,mdRuns,markdownText};', context);
const md = context.md;
export const { markdownTree, markdownText } = md;

const lineRules = [
  [/^ {0,3}#{1,6}(\s|$)/, 'headings are not supported in a result body'],
  [/^\s*(```|~~~)/, 'fenced code blocks are not supported'],
  [/^ {0,3}>/, 'block quotes are not supported'],
  [/^ {0,3}([-*_=])( *\1){2,} *$/, 'horizontal rules and underlined headings are not supported'],
  [/^\s*\|.*\|\s*$/, 'Markdown tables are not supported; use a table CSV'],
];

// Returns [{level:'error'|'warning', message}] for one body.
export function markdownProblems(text) {
  const problems = [];
  const error = (message) => problems.push({ level: 'error', message });
  const warn = (message) => problems.push({ level: 'warning', message });
  const { body } = md.mdProtect(text);
  if (/[\uE000-\uF8FF]/.test(text.replace(/\$\$[\s\S]*?\$\$|\$[^$]+?\$/g, ''))) error('private-use characters are not allowed');
  for (const [n, line] of body.split('\n').entries())
    for (const [rule, message] of lineRules) if (rule.test(line)) error(`line ${n + 1}: ${message}`);
  if (/<\/?[A-Za-z][^>]*>|<!--/.test(body)) error('raw HTML and <autolinks> are shown as literal text');
  if (/&(#\d+|#x[0-9a-f]+|[a-z]+);/i.test(body)) warn('HTML entities are shown literally; type the character');
  if (/!\[[^\]]*\]\(/.test(body)) error('images are not supported');
  if (/`[^`]*[\uE000-\uF8FF][^`]*`/.test(body)) error('a code span cannot contain $...$: dollar signs always start math');
  if (/\]\([^)\n]*\s[^)\n]*\)/.test(body)) error('link destinations cannot contain spaces or titles');
  if (/(^|[\s(])(__?)[^\s_](?:[^_\n]*[^\s_])?\2(?=$|[\s).,;:!?])/m.test(body)) warn('underscores are literal; use *emphasis* or **bold**');

  const { blocks, math } = markdownTree(text), seen = [];
  const inline = (nodes) => {
    for (const n of nodes) {
      if (n.t === 'math') seen.push(n.i);
      if (n.t === 'link' && !n.href) error(`unsupported link destination "${n.dest}": use https://, http:// or #internal`);
      if (n.t === 'text' && n.v.includes('*')) warn(`literal * near "${n.v.trim().slice(0, 40)}"; escape as \\* if intended`);
      if (n.t === 'text' && n.v.includes('`')) warn('unmatched backtick shown literally');
      if (n.t === 'text' && /\[[^\]]*\]\(/.test(n.v)) error(`malformed link near "${n.v.trim().slice(0, 40)}"`);
      if (n.c) inline(n.c);
    }
  };
  const walk = (list) => {
    for (const b of list) {
      if (b.type === 'list') b.items.forEach(walk);
      else for (const run of md.mdRuns(b.text, math)) run.display !== undefined ? seen.push(run.display) : inline(run.inline);
    }
  };
  walk(blocks);
  // Every formula must be rendered exactly once, in source order.
  if (seen.length !== math.length || seen.some((i, k) => i !== k)) error('internal: formulas were not all rendered in order');
  return problems;
}

// [label, text] for every Markdown body in a catalog-shaped object.
export function markdownBodies(catalog) {
  const out = [];
  for (const r of [...(catalog.entries || []), ...(catalog.proposals || [])]) {
    if (r.result) out.push([`${r.id}: result`, r.result]);
    for (const [i, b] of (r.blocks || []).entries()) out.push([`${r.id}: ${b.heading || 'block ' + (i + 1)}`, b.text]);
  }
  return out;
}

async function load(path) {
  if (statSync(path).isDirectory()) {
    const { readContent } = await import('./content.mjs');
    return readContent(resolve(path));
  }
  const html = readFileSync(path, 'utf8');
  const json = html.match(/<script type="application\/json" id="catalog">([\s\S]*?)<\/script>/);
  if (!json) throw new Error(path + ': no catalog');
  return JSON.parse(json[1]);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const path = process.argv[2] || fileURLToPath(new URL('../content', import.meta.url));
  let errors = 0, warnings = 0;
  const catalog = await load(path);
  const bodies = markdownBodies(catalog);
  for (const r of [...(catalog.entries || []), ...(catalog.proposals || [])]) {
    for (const [field, value] of Object.entries({ answer:r.answer, scope:r.scope, coverage:r.coverage, caption:r.table?.caption })) {
      if (typeof value === 'string' && /\]\((?:#|https?:\/\/)/.test(md.mdProtect(value).body)) {
        console.log(`error: ${r.id}: ${field} does not render Markdown links; put the link in Result or Details`);
        errors++;
      }
    }
  }
  for (const [label, text] of bodies) {
    for (const { level, message } of markdownProblems(text)) {
      console.log(`${level}: ${label}: ${message}`);
      if (level === 'error') errors++; else warnings++;
    }
  }
  console.log(`${bodies.length} Markdown bodies checked: ${errors} errors, ${warnings} warnings.`);
  process.exitCode = errors ? 1 : 0;
}
