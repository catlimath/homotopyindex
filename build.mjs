// Run: node build.mjs [template.html] (Node 24). Source: content/<page>/page.yml and *.md.
// Typesets every $…$ / $$…$$ in the catalog with the vendored KaTeX (typography/katex) and
// inlines its CSS with the needed fonts as data URIs. index.html makes no network requests.
import { existsSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import katex from './typography/katex/katex.mjs';
import './markdown-view.js';
import { checkExamples } from './tools/example-check.mjs';
import './search-excerpt.js';
import { readContent } from './tools/content.mjs';
import { buildReferenceDates } from './tools/reference-dates.mjs';
const here = name => fileURLToPath(new URL(name, import.meta.url));
const { objects, entries, proposals, references, spherePage, spheres, browseGroups, kindsToAreas, searchExamples,
  retiredMapPages, mergedResults, oldRecordPages, pageDefaults, titleSections, repository, contact } =  readContent(here('content/'));
const { stableStems, unstableGroups, sphereSources }=spheres;
const pagesById=new Map(references.map(page=>[page.id,page]));
const browseById=new Map(browseGroups.map(area=>[area.id,area]));
const ids = new Set(objects.map(({ id }) => id));
const unique = (list) => new Set(list.map(({ id }) => id)).size === list.length;
if (!unique(objects) || !unique([...entries,...proposals])) throw new Error('Duplicate object, calculation or proposal ID');
const paths=new Map([...references,spherePage].flatMap(p=>p.sections.flatMap(s=>s.members.map(id=>[id,`content/${p.id}/${id}.md`]))));
for (const entry of [...entries,...proposals]) {
  const path=paths.get(entry.id);
  if (!entry.sources?.length || !(entry.result||entry.blocks?.length||entry.table)) throw new Error(path+': missing sources or mathematical content');
  for(const id of entry.objects||[])if(!ids.has(id))throw new Error(path+': unknown object '+id);
  for (const { url } of entry.sources) if (!['https:','http:'].includes(new URL(url).protocol)) throw new Error(path+': invalid source URL '+url);
}

for(const entry of entries){
  if(!entry.family)continue;
  const {space,variance}=entry.family;
  const subject=objects.find(o=>o.id===space)?.display?.slice(1,-1);
  if(!subject)throw new Error('Invalid subject: '+space);
  const theory=entry.family.theory==='general'?'E':objects.find(o=>o.id===entry.family.theory)?.display?.slice(1,-1);
  const extra=entry.family.includesTheories;
  if(extra!==undefined && !(entry.family.theory==='general' && Array.isArray(extra) && extra.length && new Set(extra).size===extra.length && extra.every(id=>ids.has(id)&&entry.objects?.includes(id))))throw Error(paths.get(entry.id)+': includesTheories must list explicit specializations of a general result');
  if(!theory||!['Homology','Cohomology'].includes(variance))throw new Error(paths.get(entry.id)+': invalid family theory or variance');
}
const entryIds = new Set([...entries,...proposals].map(record=>record.id));
for(const entry of [...entries,...proposals]){
  if(entry.family&&(!ids.has(entry.family.space)||entry.family.theory!=='general'&&!ids.has(entry.family.theory)))throw new Error('Invalid family: '+entry.id);

  for(const id of entry.related||[])if(!entryIds.has(id))throw new Error(paths.get(entry.id)+': unknown related calculation '+id);
}

for(const record of [...entries,...proposals]){
  if(record.degreeTable && (!ids.has(record.degreeTable.object)||!Number.isSafeInteger(record.degreeTable.first)||!record.table?.columns[record.degreeTable.column]))throw new Error(paths.get(record.id)+': invalid degree lookup');
  if(record.table && (!record.table.rows.length || record.table.rows.some(row=>row.length!==record.table.columns.length)))throw new Error('Invalid table: '+record.id);
  for(const id of record.objects||[])if(!ids.has(id))throw new Error('Invalid object on '+record.id+': '+id);
  for(const arrow of record.arrows||[])if(!['named','space'].includes(arrow.role)||![arrow.from,arrow.to,...(arrow.targets||[])].every(id=>id==='*'||ids.has(id)))throw new Error(paths.get(record.id)+': invalid arrow role or endpoint');
  if(record.browse&&!browseById.has(record.browse))throw new Error(paths.get(record.id)+': invalid browse subject '+record.browse);
}

const recordIds=new Set([...entries,...proposals].map(x=>x.id));
const assigned=new Set(); // Includes the old sphere-third-stem permalink, which routes to the table.
if(!unique(references)||references.some(p=>p.id==='spheres'))throw new Error('Duplicate reference ID');
for(const page of [...references,spherePage]){
  if(!page.title||!page.description||!page.sections.length||!unique(page.sections))throw new Error('Invalid reference: '+page.id);
  for(const section of page.sections){
    if(!section.members.length)throw new Error('Empty section: '+page.id);
    for(const id of section.members){
      if(!recordIds.has(id)||assigned.has(id))throw new Error('Unknown or duplicate reference member: '+id);
      assigned.add(id);
    }
  }
}
for(const id of recordIds)if(!assigned.has(id))throw new Error('No reference page for '+id);
for(const [oldId,members] of Object.entries(retiredMapPages)){
  if(pagesById.has(oldId)||!members.length||members.some(id=>!assigned.has(id)))throw new Error('Invalid retired page: '+oldId);
}
const pageAreas=new Map();
for(const group of browseGroups){
  if(group.previews?.some(id=>!group.pages.includes(id)))throw new Error('Invalid preview in '+group.id);
  for(const [id,label] of Object.entries(group.headings??{})){
    if(!group.pages.includes(id)||typeof label!=='string'||!label.trim())throw new Error('Invalid browse heading in '+group.id+' at '+id);
  }
}
for(const group of browseGroups)for(const id of group.pages){
  if((id!=='spheres'&&!pagesById.has(id))||pageAreas.has(id))throw new Error('Unrecognized or repeated browse reference: '+id);
  pageAreas.set(id,group.id);
}
for(const id of [...pagesById.keys(),'spheres'])if(!pageAreas.has(id))throw new Error('Missing from Browse: '+id);
const browseRelated=Object.fromEntries(browseGroups.map(g=>[g.id,[]]));
const allRecords=new Map([...entries,...proposals].map(e=>[e.id,e]));
for(const page of references){
  for(const section of page.sections){
    // Section headings describe what was computed; some original topic titles were questions with broader scope.
    if(section.members.length===1 && section.title)allRecords.get(section.members[0]).sectionTitle=section.title;
  }
  for(const id of page.sections.flatMap(s=>s.members)){
    const record=allRecords.get(id);
    for(const area of record.alsoIn||[])if(!browseById.has(area))throw new Error('Unknown browse area on '+id+': '+area);
    const secondary=new Set([record.browse,kindsToAreas[record.kind],...(record.alsoIn||[])]);
    if(record.arrows?.length)secondary.add('maps');
    for(const area of secondary)if(area && area!==pageAreas.get(page.id))browseRelated[area].push(id);
  }
}
// A presentation in a search snippet, aside or folded explanation is not the principal display.
const presentationKinds=new Set(['Coefficients','Cohomology','Homology','Cooperations','Coefficient map','Homotopy groups','Group cohomology','Group actions','Hopf rings','Maps','Character maps','Orientation','Power operations']);
const exampleRecords = new Set();
for (const page of references) for (const section of page.sections) {
  if ((!page.collection && section.group === 'Examples') || ExcerptMarkdown.exampleTitle(section.title))
    for (const id of section.members) exampleRecords.add(id);
}
const standaloneDisplay=/(?:^|\n)[ \t]*\$\$[^$]+?\$\$[.,;]?(?:[ \t]+\{\.(?:primary|computation)\})?[ \t]*(?:$|\n)/;
for(const record of allRecords.values()){
  checkExamples(record, exampleRecords.has(record.id) ||
    ExcerptMarkdown.exampleTitle(record.sectionTitle || record.display || record.title), paths.get(record.id));
  const visible=[record.result,...(record.blocks||[]).filter(b=>!b.aside && !b.explanation).map(b=>b.text)];
  const marked = visible.filter(Boolean).flatMap(t=>ExcerptMarkdown.protect(t).math).filter(m=>m.role);
  if(marked.length && marked.filter(m=>m.role==='primary').length!==1)
    throw Error(paths.get(record.id)+': mark exactly one visible computation as {.primary} for search');
  if(record.blocks?.some(b=>b.explanation) && !record.table && !visible.some(Boolean))throw Error(paths.get(record.id)+': state the result outside the optional explanation');
  const compact=references.some(p=>!p.collection&&p.sections.some(s=>s.group==='Examples'&&s.members.includes(record.id)));
  if(compact && (!record.result||record.table||record.blocks?.length||record.scope))throw Error(paths.get(record.id)+': a compact example needs a self-contained Result, without separate Scope, Details or Table');
  if(presentationKinds.has(record.kind) && !compact && !record.table && !visible.some(t=>t && standaloneDisplay.test(t)))throw Error(paths.get(record.id)+': put the algebra, module, exact sequence or other computed result on its own $$…$$ display line, or supply a table');
  // Check the format, not whether the map is total or has a generator formula.
  // Some results only determine an image or a range; a table can also be clearer.
  const namedMap=['Maps','Coefficient map','Character maps','Orientation'].includes(record.kind) || record.arrows?.some(a=>a.role==='named');
  if(record.mapDisplay==='value'){
    const stated=visible.some(t=>t && [...t.matchAll(/\$\$([^$]+?)\$\$/g)].some(([,tex])=>/=|\\(?:equiv|cong|simeq)\b/.test(tex)));
    if(!stated)throw Error(paths.get(record.id)+': mapDisplay: value needs a displayed equality or congruence');
  }else if(namedMap && !record.table && !visible.some(t=>t && /\$\$\s*\\begin\{(?:aligned|gathered|alignedat)\}/.test(t)))throw Error(paths.get(record.id)+': put the map and its rule together in an aligned or gathered display in Result or an open Details block, or use a table');
  for(const text of [record.scope,record.table?.caption,record.result,...(record.blocks||[]).map(b=>b.text)]){
    for(const [,page,query] of (text||'').matchAll(/\]\(#reference\/([a-z0-9-]+)(?:\?([^\s)]*))?\)/g)){
      const dest=page==='spheres'?spherePage:pagesById.get(page),at=new URLSearchParams(query||'').get('at');
      if(!dest || (at && !dest.sections.some(s=>s.members.includes(at))))throw Error(paths.get(record.id)+': unknown linked reference or section '+page+(at?'?at='+at:''));
    }
  }
}
const sphereKeys=new Set();
for(const row of [...stableStems,...unstableGroups]){
  const key=row.stem!==undefined?'s'+row.stem:`${row.dimension}/${row.degree}`;
  if(sphereKeys.has(key)||!row.group||!sphereSources[row.source])throw new Error('Invalid sphere entry: '+key);
  sphereKeys.add(key);
}


const referenceDates = buildReferenceDates(JSON.parse(readFileSync(here('content/_data/reference-dates.json'), 'utf8')), [
  ...[...entries, ...proposals].flatMap(r => r.sources.map(source => ({ source, path: paths.get(r.id) }))),
  ...Object.values(sphereSources).map(source => ({ source, path: 'content/spheres/sources.json' })),
]);

// Collect formulas from every authored string, except identifiers and URLs.
const formulas = /(\${1,2})([^$]+?)\1/g;
const modes = new Map(), locations = new Map(); // tex -> output modes and first source location
function collect(value, where) {
  if (typeof value === 'string') {
    if (value.replace(formulas, '').includes('$')) throw new Error(`Unbalanced $ in ${where}: ${value}`);
    for (const [, fence, body] of value.matchAll(formulas)) {
      const tex = body.trim();
      if (!modes.has(tex)) { modes.set(tex, new Set()); locations.set(tex,where); }
      modes.get(tex).add(fence === '$$' ? 'display' : 'inline');
    }
  } else if (Array.isArray(value)) value.forEach((item, i) => collect(item, `${where}[${i}]`));
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) if (!['id', 'url', 'objects', 'names', 'index'].includes(k)) collect(v, `${where}.${k}`);
  }
}
collect(objects, 'content/_data/objects.json'); for(const record of [...entries,...proposals])collect(record,paths.get(record.id));

for (const p of [...references,spherePage]) collect(p,'content/'+p.id+'/page.yml');
collect(spheres,'content/spheres'); collect(browseGroups,'content/_data/browse.json');
for(const row of [...stableStems,...unstableGroups])collect('$'+row.group+'$', 'group');
collect(String.raw`$\pi_{m}(S^{n})$ $\pi_{k}(S^{n})$`,'sphere conventions');
for(const row of stableStems)collect(`$\\pi_{${row.stem}}(\\mathbb S)$`,'stable stem label');
for(const row of [...unstableGroups,{degree:3,dimension:3}])collect(`$\\pi_{${row.degree}}(S^{${row.dimension}})$`,'unstable group label');

// Only titles and summary sentences can be highlighted. Pre-typeset their inline math in bold before collecting the fonts.
const boldText = text => {
  for (const [,fence,body] of (text || '').matchAll(formulas)) if (fence === '$') modes.get(body.trim())?.add('bold');
};
for (const p of [...references,spherePage]) { boldText(p.title); boldText(SearchExcerpts.firstSentence(p.description)); }
for (const r of allRecords.values()) {
  boldText(r.sectionTitle); boldText(r.title);
  for (const b of r.blocks || []) { boldText(b.heading); boldText(SearchExcerpts.firstSentence(b.text)); }
  for (const t of [r.summary,r.answer,r.result,r.table?.caption]) boldText(SearchExcerpts.firstSentence(t));
}
for (const r of [...stableStems,...unstableGroups]) boldText(SearchExcerpts.firstSentence(r.note));

// Unknown TeX commands and strict KaTeX errors name the authoring file and fail the build.
const options = (displayMode, tex) => ({
  displayMode, output: 'htmlAndMathml', throwOnError: true, trust: false,
  strict: (code, message) => { throw new Error(`KaTeX ${code} in $${tex}$: ${message}`); },
});
const math = Object.create(null);
for (const [tex, used] of modes) {
  math[tex] = {};
  for (const mode of used) {
    const source = mode === 'bold' ? `\\boldsymbol{${tex}}` : tex;
    try { math[tex][mode]=katex.renderToString(source, options(mode==='display',tex)); }
    catch(e){throw Error(locations.get(tex)+': '+e.message);}
  }
}

// Inline KaTeX CSS, embedding only the font families that the rendered output can reach.
const katexDir = (name) => here(`typography/katex/${name}`);
let css = readFileSync(katexDir('katex.min.css'), 'utf8');
const rendered = Object.values(math).flatMap((m) => Object.values(m)).join('');
const used = new Set([...rendered.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)));
const families = new Set(['KaTeX_Main']); // also the opt-in .tex text face
for (const [, selectors, body] of css.matchAll(/([^{}@]+)\{([^{}]*font-family:[^{}]*)\}/g)) {
  const reachable = selectors.split(',').some((sel) => {
    const classes = sel.match(/\.[\w-]+/g) || [];
    return classes.length > 0 && classes.every((c) => used.has(c.slice(1)));
  });
  if (reachable) for (const f of body.match(/KaTeX_\w+/g)) families.add(f);
}
css = css.replace(/@font-face\{([^}]*)\}/g, (face, body) => {
  const family = body.match(/font-family:"?(KaTeX_\w+)/)[1];
  if (!families.has(family)) return '';
  const file = body.match(/url\((fonts\/[\w-]+)\.woff2\)/)[1];
  const data = readFileSync(katexDir(`${file}.woff2`)).toString('base64');
  return `@font-face{${body.replace(/src:[^;}]*/, `src:url(data:font/woff2;base64,${data}) format("woff2")`)}}`;
});
if (/url\((?!data:)/.test(css)) throw new Error('External URL left in math CSS');
const site = ['typography/tex.css','reference.css','sphere-view.css','browse.css','search.css'].map(name=>readFileSync(here(name),'utf8')).join('\n');
const license = readFileSync(katexDir('LICENSE'), 'utf8');
const read = file => readFileSync(here(file), 'utf8');
const vendor = read('tools/vendor/minisearch/index.js').replace(/^\/\/# sourceMappingURL=.*$/m, '');
const searchFiles = ['notation.js', 'search-documents.js', 'search-engine.js', 'search-excerpt.js'];
if (existsSync(here('table-signatures.js'))) searchFiles.push('table-signatures.js');
const library = `/* MiniSearch 7.2.0\n${read('tools/vendor/minisearch/LICENSE')}\n*/\n${vendor}`;
const searchScript = `<script id="search-core">${[library, ...searchFiles.map(read)].join('\n')}</script>`;
const notices = 'Homotopy Index website code\n' + read('LICENSE') + '\nKaTeX\n' + license + '\nKaTeX fonts\n' + read('typography/katex/FONT-LICENSE');
const head = `${searchScript}<style id="math-style">/* ${notices}\n*/\n${css}\n${site}</style>`;

// A monomial in the polynomial generators of MU in degree 2n is a partition of n.
const muRanks=Array(81).fill(0);muRanks[0]=1;
for(let part=1;part<muRanks.length;part++)for(let n=part;n<muRanks.length;n++)muRanks[n]+=muRanks[n-part];
const contributorFiles={template:readFileSync(here('examples/result-template.md'),'utf8'), guide:readFileSync(here('README.md'),'utf8')};
// Thousands of formulas reuse exactly the same KaTeX tags. Store each common
// tag once. Expansion is local and lossless, even if a formula uses a PUA glyph.
const frequencies=new Map(),mathTags=Object.create(null),token=new Map();
const reserved=/[\uE800-\uF7FF]/g, usedGlyphs=new Set(rendered.match(reserved)||[]);
for(const [tag] of rendered.matchAll(/<[^>]+>/g))frequencies.set(tag,(frequencies.get(tag)||0)+1);
const savings=([s,n])=>(s.length-3)*(n-1)-12;
let code=0xE800;
for(const [s] of [...frequencies].filter(pair=>savings(pair)>0).sort((a,b)=>savings(b)-savings(a))){
  while(code<=0xF7FF && usedGlyphs.has(String.fromCharCode(code)))code++;
  if(code>0xF7FF)break;
  const glyph=String.fromCharCode(code++);mathTags[glyph]=s;token.set(s,glyph);
}
for(const modes of Object.values(math))for(const key of Object.keys(modes)){
  const src=modes[key],packed=src.replace(/<[^>]+>/g,s=>token.get(s)||s);
  if(packed.replace(reserved,c=>mathTags[c]??c)!==src)throw Error('Invalid packed math markup');
  modes[key]=packed;
}
const catalog = { contact, contributorFiles, objects, entries, proposals, references, referenceDates, spheres, spherePage, searchExamples,
  browseGroups, browseRelated, retiredMapPages, mergedResults, oldRecordPages, pageDefaults, titleSections, repository, muRanks, math, mathTags };
const templatePath = process.argv[2] || here('template.html');
const template = readFileSync(templatePath, 'utf8');
if (template.split('__CATALOG_JSON__').length !== 2) throw new Error('Missing or duplicate catalog slot');
const json = JSON.stringify(catalog).replaceAll('<', '\\u003c');
const views = ['markdown-view.js', 'contribute-view.js', 'reference-view.js', 'browse-view.js', 'sphere-view.js',
  'search-view.js', 'search-copy.js'].map(read).join('\n');
if(template.split('__VIEWS__').length!==2)throw new Error('Missing or duplicate views slot');
const monogram = 'data:image/svg+xml;base64,' + readFileSync(here('typography/hi.svg')).toString('base64');
let document = template.replaceAll('__HI_ICON__',monogram).replace('__VIEWS__',()=>views).replace('__CATALOG_JSON__', () => json);
if (document.includes('__MATH_STYLE__')) document = document.replace('__MATH_STYLE__', () => head);
else if (document.includes('</head>')) document = document.replace('</head>', () => `${head}</head>`);
else throw new Error('No __MATH_STYLE__ slot or </head>');
writeFileSync(here('index.html.tmp'), document);
renameSync(here('index.html.tmp'), here('index.html'));
const kb = (s) => `${Math.round(Buffer.byteLength(s) / 1024)} KB`;
console.log(`${objects.length} objects, ${references.length+1} reference pages, ${assigned.size-1} component results, ${sphereKeys.size} sphere table entries, ` +
  `${modes.size} formulas typeset; fonts: ${[...families].sort().join(', ')}; math CSS ${kb(head)}, page ${kb(document)}.`);
