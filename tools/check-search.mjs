// Exercise the search engine and catalog that are actually in index.html. Node 24, no browser, network, or installed packages.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInThisContext } from 'node:vm';
import { createHash } from 'node:crypto';
import MiniSearch from './vendor/minisearch/index.js';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = id => html.match(new RegExp(`<script[^>]* id="${id}">([\\s\\S]*?)</script>`))[1];
runInThisContext(script('search-core'));
const markdown = readFileSync(new URL('../markdown-view.js', import.meta.url),'utf8');
assert(html.includes(markdown), 'Stale build: run node build.mjs');
runInThisContext(markdown);
const catalog = JSON.parse(script('catalog'));
const engine = createHomotopySearch(catalog), search = q => engine.search(q);
const pages = new Map([...catalog.references, catalog.spherePage].map(p => [p.id,p]));
const records = new Map([...catalog.entries,...catalog.proposals].map(r => [r.id,r]));
const names = [], terms = [];
function collect(owner, page, id) {
  const named = new Set();
  for (const n of owner.names || []) {
    const text = n.name ?? n; names.push({ text, page, id, heading: n.heading, authored: true }); named.add(text);
  }
  for (const text of new Set([owner.title,owner.sectionTitle])) if (text && !named.has(text)) names.push({ text, page, id });
  for (const t of owner.index || []) terms.push(t.term ?? t);
}
for (const p of pages.values()) {
  collect(p, p.id);
  for (const s of p.sections) for (const id of s.members) collect(records.get(id), p.id, id);
}
const same = (hit, n) => hit?.page === n.page && hit.id === n.id && hit.heading === n.heading;
function opens(hit, n) {
  if (same(hit,n)) return true;
  const page = pages.get(n.page);
  // A bare page visibly opens its own lead computation. Also report the strict address count, which exposes literal homographs.
  return hit?.page === n.page && !page.collection && !n.heading && !hit.heading && !hit.id && !!n.id && page.sections[0].members[0] === n.id;
}
const failures = [];
let strict = 0, authored = 0, pageFirst = 0, halfway = 0, streaks = 0, pageHalfway = 0, pageStreaks = 0, edits = 0, boundaries = 0, retainedNames = 0;
const prefixCache = new Map();
function top(q) {
  if (!prefixCache.has(q)) {
    const hits = search(q).results;
    assert.equal(new Set(hits.map(h => h.page)).size,hits.length, `Repeated page: ${q}`);
    prefixCache.set(q,hits.slice(0,3).map(({page,id,heading,field,matched}) => ({page,id,heading,field,matched})));
  }
  return prefixCache.get(q);
}
const quick = process.argv.includes('--quick');
for (const n of names) {
  const result = top(n.text), exact = same(result[0], n); strict += Number(exact);
  pageFirst += Number(result[0]?.page === n.page);
  if (n.authored) authored++;
  if (!exact && (n.authored || !opens(result[0],n))) failures.push(`Full name: ${n.text} → ${JSON.stringify(result[0])} (wanted ${n.page}/${n.id || ''})`);
  if (quick) continue;
  const chars = [...n.text]; let prefix = '', streak = true, pageStreak = true;
  for (const [i,ch] of chars.entries()) {
    const previous = prefix; prefix += ch;
    if (i+1 >= Math.ceil(chars.length / 2)) {
      const hits = top(prefix), hit = hits.some(r => opens(r,n)), onPage = hits.some(r => r.page === n.page);
      halfway += Number(hit); pageHalfway += Number(onPage); edits++; streak &&= hit; pageStreak &&= onPage;
    }
    if (i && /[\p{L}\d]/u.test(ch) && !/[\p{L}\d]/u.test(chars[i+1] || '')) {
      boundaries++;
      const before = top(previous)[0], after = top(prefix)[0];
      if (before && (!after || !top(prefix+' ').length)) failures.push(`Empty at word completion: ${prefix}`);
      if (before?.field === 'name' && engine.tokens(before.matched).join(' ').startsWith(engine.tokens(prefix).join(' '))) {
        retainedNames++;
        if (after?.field !== 'name' && after?.field !== 'cell') failures.push(`A surviving name lost to a weaker field: ${prefix}`);
      }
    }
  }
  streaks += Number(streak); pageStreaks += Number(pageStreak);
}
console.log(`Full names: ${names.length} name/title associations (${authored} authored names). `
  + `${pageFirst} correct page; ${strict} first at the literal address.`);
if (!quick) {
  console.log(`Typing, page: ${pageHalfway}/${edits} top-three edits after halfway; ${pageStreaks}/${names.length} stay throughout.`);
  console.log(`Typing, section: ${halfway}/${edits} top-three edits after halfway; ${streaks}/${names.length} stay throughout.`);
  console.log(`${boundaries} word endings; ${retainedNames} surviving name-prefix checks.`);
}
const words = [...new Set([...names.map(n => n.text), ...terms].flatMap(engine.tokens))];
const heads = new MiniSearch({ fields:['word'], tokenize:s => [s], processTerm:s => s });
const headForms = text => [engine.tokens(text)[0],SearchNotation.tokens(text)[0]].filter(Boolean);
heads.addAll([...new Set(engine.phrases.flatMap(p => headForms(p.text)))].map(word => ({id:word,word})));
const objects = new Set(catalog.objects.flatMap(o => [o.symbol,o.display,o.name,...(o.aliases || [])]).filter(Boolean)
  .map(s => SearchNotation.tokens(s).join(' ')));
const bodyWords = new Set([...records.values()].flatMap(r => (r.result || '').toLowerCase().match(/[a-z]{4,}/g) || []));
let absent = 0;
for (const w of bodyWords) {
  if (words.some(v => v.startsWith(w)) || names.some(n => SearchNotation.spelling(n.text).startsWith(w))) continue;
  if (engine.tokens(w).join(' ') !== w) continue;
  const possible = new Set(heads.search(w,{fuzzy:w.length > 3 ? 2 : false}).map(h => h.id));
  for (const hit of search(w).results) {
    const allowed = hit.field === 'object' ? objects.has(w) : headForms(hit.matched).some(head => possible.has(head));
    assert(allowed, `Unindexed word ${w} did not match a genuine headword: ${hit.matched}`);
  }
  absent++;
}
console.log(`Checked ${absent} unindexed, non-prefix words from Result prose (only indexed headword typos or known objects may match).`);
function expect(q, predicate) {
  const result = search(q), hits = result.results;
  const labels = hits.slice(0,3).map(x => x.href);
  assert.equal(new Set(hits.map(h => h.page)).size,hits.length, `Repeated page: ${q}`);
  if (!predicate(result)) failures.push(`Example: ${q} → ${result.mode} ${labels}`);
  console.log(`${q}: ${result.mode} (${hits.length}) ${labels.join(' | ')}`);
}
const first = (page,id) => r => r.results[0]?.page === page && (id === undefined || r.results[0].id === id);
for (const q of ['Lu','Lub','Lubi','Lubin','Lubin-T','Lubin-Tate','Lubin-Tate s','Lubin-Tate spectru','Lubin-Tate spectrum','lubin tate']) {
  expect(q, first('morava-e-theory'));
}
for (let n=1; n<='Whitney sum'.length; n++) expect('Whitney sum'.slice(0,n),first('homology-bu','bu-general-homology'));
// The general operation and its values on particular spaces have different destinations.
expect('Adams operations',first('k-theory-adams-operations'));
expect('Adams operations on vector bundles',first('k-theory-adams-operations','ku-adams-bundles'));
for (const q of ['Adams operations on CP∞','Adams operations on CP^n','Adams operations on CP^infty'])
  expect(q,first('cohomology-cp','ku-line-power'));
expect('Adams operations on BU',first('cohomology-bu','ku-stable-classifying'));
// Distinguish the stable rings from the finite-rank bases and target the named calculation.
for (const [q,page,id,heading] of [
  ['KU_0(BU)','homology-bu','bu-general-homology','Example.'],
  ['KU^0(BU)','cohomology-bu','ku-stable-classifying'],
  ['KU_0(BU(n))','homology-bu','ku-unitary-finite-duals'],
  ['KU^0(BU(n))','cohomology-bu','ku-bu-n-representation'],
  ['KU_0(BSU)','homology-bsu','bsu-ku-example'],
  ['KU^0(BSU)','cohomology-bsu','ku-stable-bsu'],
  ['KU_0(BSU(n))','homology-bsu','ku-special-symplectic-finite-duals'],
  ['KU^0(BSU(n))','cohomology-bsu','ku-bsu-bsp-exterior-powers'],
  ['BU pairing','homology-bu','bu-pairing'],
  ['Chern roots BU','cohomology-bu','bu-finite-rank-cohomology','Splitting'],
  ['c1 on BSU','cohomology-bsu','bsu-bu-cohomology'],
  ['BSU homology cocycle presentation','homology-bsu','bsu-cocycle'],
  ['Bézout formula for BSU homology','homology-bsu','bsu-polynomial-generators'],
  ['BSU coproduct','homology-bsu','bsu-cocycle','Coproduct'],
  ['BSU indecomposables','homology-bsu','bsu-bu-homology','Indecomposables'],
  ['H_*(BSU; F_p)','homology-bsu','bsu-polynomial-generators','Generators in characteristic']
]) expect(q,r => first(page,id)(r) && (!heading || r.results[0].heading?.startsWith(heading)));
// The abbreviation should bring up all six Eilenberg–MacLane pages before unrelated spaces.
const emPages = new Set([
  'morava-k-eilenberg-maclane', 'morava-k-finite-eilenberg-maclane-cohomology',
  'morava-e-eilenberg-maclane-homology', 'morava-e-eilenberg-maclane-cohomology',
  'homology-abelian-eilenberg-maclane', 'ordinary-abelian-eilenberg-maclane-maps'
]);
for (const q of ['EM spaces', 'em space', 'EM-spaces']) {
  assert.deepEqual(new Set(search(q).results.slice(0,emPages.size).map(hit => hit.page)),emPages,q);
}
expect('morava k thoery of EM spaces',first('morava-k-eilenberg-maclane'));
// Expand prose before determining homology versus cohomology. Preserve mathematical atoms.
for (const [short,full] of [
  ['htpy gps','homotopy groups'], ['gp grp grps','group group groups'],
  ['hlgy hmlgy homol','homology homology homology'], ['cohlgy cohmlgy cohom','cohomology cohomology cohomology'],
  ['spc spcs pt pts','space spaces point points'], ['coeff coeffs','coefficient coefficients'],
  ['op ops coop coops','operation operations cooperation cooperations'],
  ['geom cplx rep reps thy pwr','geometric complex representation representations theory power'],
  ['HFP','homotopy fixed points'], ['Serre SS','Serre spectral sequence'], ['Tate sseq','Tate spectral sequence']
]) assert.deepEqual(engine.tokens(short),engine.tokens(full),short);
assert.deepEqual(engine.tokens('HFp'),engine.tokens('HF_p'));
assert.notDeepEqual(engine.tokens('HFP'),engine.tokens('HFp'));
assert.deepEqual(engine.tokens('hom coh Sp Ext X^{op}'),['hom','coh','sp','ext','x^op']);
for (const [q,page] of [
  ['htpy grps of tmf','topological-modular-forms'], ['stable htpy gps','spheres'],
  ['hlgy of BU','homology-bu'], ['cohlgy of BU','cohomology-bu'],
  ['mod p cohlgy of EM spcs','ordinary-abelian-eilenberg-maclane-maps'],
  ['htpy grps of ku','connective-topological-k-theory'], ['htpy grps of KU','periodic-topological-k-theory'],
  ['coeff ring of MU','complex-bordism'], ['MU coops','complex-bordism-cooperations'],
  ['HFP','homotopy-orbits-fixed-points'], ['HFp','steenrod-algebra'],
  ['geom fixed pts','geometric-fixed-points'], ['Morava stab gp','morava-stabilizer-groups'],
  ['DL ops','dyer-lashof-algebra'], ['SW classes','orthogonal-classifying-spaces'],
  ['GH duality','gross-hopkins-duality'], ['BK functor','unstable-unitary-periodic-homotopy'],
  ['FGL','cohomology-cp'], ['universal FGL','complex-bordism'], ['p-typical FGL of BP','brown-peterson-coefficients'],
  ['alg K thy of finite fields','algebraic-k-finite-fields'], ['K(n) loc sphere','local-sphere-homotopy'],
  ['AHSS','finite-periodic-self-maps'], ['Morava E HFPSS','morava-e-homotopy-fixed-points']
]) expect(q,first(page));
expect('ASS for BP',r => first('brown-peterson-cohomology','bp-mod-p-cohomology')(r) && r.results[0].heading==='Example. The Adams spectral sequence');
expect('ANSS beta',first('periodic-stable-families','beta-pp-differential'));
expect('K(1) loc of ku',first('kn-localization','kn-ku-example'));
// Bare BU and the different stages of the Whitehead tower must stay distinct.
for (const [q,page] of [
  ['H^*(BU)','cohomology-bu'], ['H_*(BU)','homology-bu'],
  ['BU<2>','homology-bu'], ['BU<4>','homology-bsu'], ['BU<6>','homology-bu-six'],
  ['H^*(BU<8>)','cohomology-bu-covers'], ['homology of BU⟨12⟩','homology-bu-covers'],
  [String.raw`H^*(BU\langle 14\rangle)`,'cohomology-bu-covers'],
  ['H_*(BU(3))','homology-bu'], ['cohomology of BSU(5)','cohomology-bsu'],
  ['Wilson spaces','homology-wilson-spaces']
]) expect(q,first(page));
for (const q of ['homology of BU','homology of bu']) expect(q,first('homology-bu'));
const twins = [['BO','homology-bo','orthogonal-classifying-spaces'],['BSO','homology-bo','orthogonal-classifying-spaces'],
  ['BSpin','homology-bspin','cohomology-bspin'],['HP∞','homology-hp','cohomology-hp'],['CP∞','homology-cp','cohomology-cp'],
  ['MO(q)','morava-k-orthogonal-homology','orthogonal-complex-oriented-cohomology']];
for (const [object,hom,coh] of twins) for (const [page,other,forms] of [
  [hom,coh,['homology of','K-homology of','homolgy of','H_*','E_*','K(n)_*']], [coh,hom,['cohomology of','H^*','E^*','K(n)^*']]]) {
  for (const form of forms) {
    const q = form+' '+object, results = search(q).results, rank = results.findIndex(h => h.page === page), wrong = results.findIndex(h => h.page === other);
    assert(rank >= 0 && rank < 3 && (wrong < 0 || rank < wrong), `Wrong twin: ${q}: ${results.slice(0,3).map(h => h.href)}`);
    assert.equal(results[0].variance, page === hom ? 'homology' : 'cohomology', q);
  }
}
console.log('60 word, typo and scripted queries rank the matching variance ahead of its twin across six spaces.');
for (const q of ['BP','BP_*','π_* BP','BP coefficients','Brown–Peterson spectrum','Hazewinkel generators']) expect(q,first('brown-peterson-coefficients'));
for (const q of ['BP_*BP','BP cooperations','BP Hopf algebroid']) expect(q,first('brown-peterson-cooperations'));
for (const q of ['E2 power operations', 'power operations on E2', 'height 2 power operations'])
  expect(q, r => r.results[0]?.href === '#reference/height-two-power-operations');
expect('Rezk power operations',first('height-two-power-operations','e2-p2-power'));
expect('Rezk P(a)',first('height-two-power-operations','e2-p2-power'));
expect('Rezk power operation on u',first('height-two-power-operations','e2-p2-coordinate'));
expect('P(u) Morava E2 at 2',first('height-two-power-operations','e2-p2-coordinate'));
expect('Zhu power operations',first('height-two-power-operations','e2-p3-power'));
expect('power operations before transfers',first('height-two-power-operations','e2-total-power'));
expect('Dyer–Lashof',first('dyer-lashof-algebra'));
expect('Dyer–Lashof operations on MU',first('mu-homology-operations'));
expect('Nishida relations',first('dyer-lashof-algebra','nishida-relations'));
expect('Giusti–Salvatore–Sinha',first('cohomology-symmetric-groups','bsigma-mod-two-cup'));
expect('Guerra–Salvatore–Sinha',first('cohomology-symmetric-groups','bsigma-mod-odd-cup'));
for (const q of ['Bökstedt class','Bökstedt generator']) {
  expect(q,r => r.results[0]?.heading === 'Choice of generator' && r.results[0].id === 'thh-bokstedt-perfect-fields');
}
// Short lookups distinguish the theories from calculations involving them.
expect('E(1)',r => first('johnson-wilson-theory','johnson-wilson-coefficients')(r) && r.results[0].heading === 'Example. Height one');
for (const q of ['E_1','E(1) vs E_1','K(1) and KU']) expect(q,r =>
  first('chromatic-coefficient-rings','chromatic-residue-fields')(r) && r.results[0].heading === 'Example. Height one');
expect('chromatic coefficient rings',first('chromatic-coefficient-rings'));
expect('Morava E theory of BA',first('morava-e-abelian'));
expect('E_n^0(BA)',first('morava-e-abelian'));
expect('Drinfeld level structure',first('morava-e-abelian','en-abelian-level'));
expect('character matrix in E_n cohomology of BA',first('morava-e-abelian','en-abelian-restriction'));
expect('transfer ideal in Morava E theory of symmetric groups',first('morava-e-finite-subgroups','en-sigma-transfer'));
expect('E_n^0(BSigma_p)',first('cohomology-symmetric-groups','en-sym-prime-full-ring'));
expect('E(n) vs E_n',first('chromatic-coefficient-rings','chromatic-scalar-extension'));
expect('Adams summand',first('periodic-topological-k-theory','adams-summand-bott'));
expect('Adams summand THH',first('thh-adams-summand'));
for (const q of ['BP to Morava K','E(n) to K(n)','E(n) modulo I_n']) expect(q,first('morava-k-theory','morava-k-coefficients'));
expect('BP to Morava E',first('morava-e-theory','bp-to-en'));
for (const k of ['ku','ko']) expect(k+' to '+k.toUpperCase(),r => first('connective-topological-k-theory','ko-connective-coefficients')(r) && r.results[0].heading === 'Passage to periodic $K$-theory');
// Separate coefficient comparisons, cooperations, and operations after moving records.
expect('Image of v2 in Morava E at height two',first('morava-e-theory','bp-to-en'));
expect('K(n)-localization of E(n)',r => first('johnson-wilson-theory','johnson-wilson-coefficients')(r) && r.results[0].heading === 'Reduction and completion');
expect('two-periodic Morava K-theory',first('morava-k-theory','kn-two-periodic'));
expect('periodic Adams summand and E(1)',first('periodic-topological-k-theory','adams-summand-bott'));
expect('ER(2)',r => first('real-johnson-wilson-theory','er-restriction')(r) && r.results[0].heading === 'Example. Height two');
expect('E(n)_*E(n)',first('johnson-wilson-cooperations'));
expect('K(n)_*K(n)',first('morava-k-cooperations'));
expect('E_n completed cooperations',first('morava-e-cooperations'));
expect('Wood homology',first('steenrod-comodule-homology','connective-k-steenrod-comodules'));
expect('Morava K-theory',first('morava-k-theory')); expect('complex cobordism',first('complex-bordism'));
expect('Steenrod algebra',first('steenrod-algebra')); expect('BP<n>',r => first('bp-truncated-coefficients')(r) && !r.results[0].id);
expect('topological cyclic homology',r => r.results.some(h => h.page === 'topological-cyclic-homology-sphere'));
for (const q of ['homolog','homology']) expect(q,r => r.mode === 'list' && r.results.some(h => h.page === 'homology-bu'));
expect('horology',r => r.results.some(h => engine.tokens(h.matched)[0] === 'homology'));
expect('homotopy',r => r.results.length && r.results.filter(h => h.field !== 'object').every(h => engine.tokens(h.matched)[0]?.startsWith('homotopy')));
for (const q of ['milnor prim','milnor primiti','milnor primitiv','milnor primitive','milnor primitives','milnor primitve']) {
  expect(q,first('steenrod-algebra','steenrod-algebra-milnor'));
}
for (const q of ['pi3','π3','pi 3','pi_{3}','pi 3 of the sphere']) {
  expect(q,first('spheres',engine.tables ? 'sphere-third-stem' : undefined));
}
for (const q of ['p 3','p=3']) expect(q,r => engine.tokens(r.results[0]?.matched || '').join(' ').includes('p = 3') && !r.results[0].cell);
for (const n of [2,3,5,7,11]) assert.deepEqual(engine.tokens('p '+n),engine.tokens('p='+n));
for (const q of ['ranges','oranges']) expect(q,r => r.mode === 'empty' && !r.results.length);
for (const q of ['p-completion','stable range']) {
  const canonical = SearchNotation.tokens(q).join(' ');
  const tagged = engine.phrases.filter(p => p.field !== 'name' && SearchNotation.tokens(p.text).join(' ') === canonical);
  expect(q,r => r.results.length > 1 && r.results.every(h => h.complete || !tagged.some(p => p.target.href === h.href)));
  assert(tagged.length > 1, q);
}
for (const q of ['determinant map on BU','BU -> CP']) expect(q,first('homology-bu','bu-det'));
for (const [x,y] of [[String.raw`\mathbb{CP}^\infty`,'CP^∞'],['CPinf','CP^∞'],['BP⟨n⟩',String.raw`BP\langle n\rangle`],
  ['π_*','pi_*'],['BU → CP','BU to CP'],[String.raw`\tilde{H}^0`,'H̃^0']]) assert.deepEqual(SearchNotation.tokens(x),SearchNotation.tokens(y));
for (const ts of [['KU','KO','ku','ko'], ['H_*','H^*'], ['π_3','π_30'], ["x'",'x'],['H̃^0','H^0']]) {
  assert.equal(new Set(ts.map(t => SearchNotation.tokens(t).join(' '))).size, ts.length);
}
// Isolate protected symbols: the real periodic K page legitimately has *both* names KU and KO.
const symbols = ['KU','KO','ku','ko','H_*','H^*','π_3','π_30'];
const subjects = symbols.map((title,i) => ({ id:'t'+i, title, sections:[] }));
const toy = { references: subjects, entries:[], proposals:[], pageDefaults:{}, spherePage:{ id:'s', title:'Other', sections:[] },
  browseGroups:[{ pages:[...subjects.map(p => p.id),'s'] }] };
const isolated = createHomotopySearch(toy,{tables:false});
for (const p of subjects) assert.deepEqual(isolated.search(p.title).results.map(h => h.page), [p.id]);
assert.equal(isolated.search('KX').results.length,0);
const specimen = {...subjects[0],title:'Fiber bottle',names:['Circle KU homology'],index:['band sum']};
const printed = createHomotopySearch({ ...toy, references:[specimen] },{tables:false});
for (const w of ['bottle','sum','homology']) assert.equal(printed.search(w).results.length,0,`Interior word: ${w}`);
for (const w of ['fiber','band','KU','fiber bottle']) assert(printed.search(w).results.length,`Heading or symbol: ${w}`);
// A page with many excellent matches takes only one slot. The surviving row must be the best record, not the page or its first section.
const repeated = Array.from({length:16},(_,i) => ({id:'r'+i,sectionTitle:i===7 ? 'Central presentation' : 'Central presentation, detail '+i}));
const crowded = {id:'c',title:'Parent chapter',sections:[{members:repeated.map(r => r.id)}]};
const others = Array.from({length:15},(_,i) => ({id:'u'+i,title:'Central presentation for family '+i,sections:[]}));
const grouped = createHomotopySearch({...toy,entries:repeated,references:[crowded,...others],browseGroups:[{pages:['c',...others.map(p => p.id),'s']}]},
  {tables:false}).search('Central presentation').results;
assert.equal(grouped[0]?.id,'r7'); assert.equal(grouped.length,12); assert.equal(new Set(grouped.map(h => h.page)).size,12);
// Greek names are protected atoms. Ambiguous unmarked degrees suggest explicitly scripted readings, never replace one script by the other.
const labels = ['H_3','H^3','E2','E_2','E^2','Ω_2','Ω^2','π_3','Picard group','p=3','H_30','K(2)','K_2'];
const indexed = createHomotopySearch({...toy,references:labels.map((title,i) => ({id:'p'+i,title,sections:[]}))},{tables:false});
const shown = q => indexed.search(q).results.map(h => h.title);
assert.deepEqual(new Set(shown('H 3')),new Set(['H_3','H^3'])); assert.deepEqual(shown('H_3'),['H_3']);
assert.deepEqual(new Set(shown('Omega 2')),new Set(['Ω_2','Ω^2'])); assert.deepEqual(shown('Omega^2'),['Ω^2']);
assert.equal(shown('E 2')[0],'E2'); assert(shown('E 2').includes('E_2') && shown('E 2').includes('E^2'));
assert.deepEqual(shown('pi'),['π_3']); assert(!shown('p').includes('π_3'));
for (const [a,b] of [['pi n','π_n'],['pi_* KU','π_* KU'],['E 2','E2'],['delta','δ'],['Delta','Δ'],['Sigma','Σ'],['sigma','σ'],['Omega','Ω'],
  ['xi','ξ'],['tau','τ'],['nu','ν'],['eta','η'],['zeta','ζ'],['theta','θ'],['psi','ψ'],['chi','χ'],['lambda','λ'],['mu','μ']]) {
  assert.deepEqual(engine.tokens(a),engine.tokens(b),a);
}
assert.notDeepEqual(engine.tokens('sigma'),engine.tokens('Sigma')); assert.notDeepEqual(engine.tokens('mu'),engine.tokens('MU'));
const correction = createHomotopySearch({...toy,references:[{...subjects[0],title:'Homology'},
  {...subjects[1],title:'Second entry',index:['homotopy']}]},{tables:false});
assert.deepEqual(correction.search('homotopy').results.map(r => r.title),['Second entry']);
assert.equal(correction.search('horology').results[0].title,'Homology');
const tiers = createHomotopySearch({...toy,references:[{...subjects[0],title:'Steady morphisms',index:['curved maps']},
  {...subjects[1],title:'Curved maps',index:[{term:'steady morphism',principal:true}]}]},{tables:false});
assert.equal(tiers.search('steady morphism').results[0].title,'Steady morphisms');
assert.equal(tiers.search('steady morhism').results[0].title,'Steady morphisms');
if (engine.tables) {
  expect('π₆(SU(3))',r => r.results[0]?.cell?.value === '$\\mathbb Z/6$');
  expect('π_23(KO)',r => r.results[0]?.cell?.coordinate === '$7$' && r.results[0].cell.column === '$\\pi_n KO$');
  expect('Omega_16^Spin',r => r.results[0]?.cell?.coordinate === '$16$');
  expect('stable stem 6',r => r.results[0]?.href === '#reference/spheres?table=stable&stem=6');
  expect('π_27(S^24)',r => !r.results[0]?.cell && r.results[0]?.href === '#reference/spheres?table=unstable&degree=27&dimension=24');
  expect('H_*(K(Z,3);F_2)',first('homology-abelian-eilenberg-maclane','em-abelian-mod-p-dual'));
  expect('H^*(K(Z,3);F_2)',first('ordinary-abelian-eilenberg-maclane-maps','em-abelian-mod-p-cup'));

  // The integral table is no longer part of the mod-p article. Keep its last row
  // as a regression case for the degree slot inside a nested expression.
  const table = {
    columns: ['Degree', '$H_i(K(\\mathbb Z,3);\\mathbb Z)$'],
    rows: [['$12$', '$\\mathbb Z/2$']]
  };
  const withTable = createHomotopySearch({...catalog, entries: catalog.entries.map(r =>
    r.id === 'em-abelian-mod-p-dual' ? {...r, table} : r)});
  const lastRow = withTable.search('H_{12}(K(\\mathbb Z,3))').results[0];
  assert.equal(lastRow.id, 'em-abelian-mod-p-dual');
  assert.equal(lastRow.cell.value, '$\\mathbb Z/2$');
  assert(!withTable.search('H_{13}(K(\\mathbb Z,3))').results.some(h => h.cell));
  expect(String.raw`H_{13}(K(\mathbb Z,3))`,r => !r.results.some(h => h.cell));
}
// Render every possible excerpt through the same math-span and markup projection as the browser, not just test queries.
const destinations = [...engine.destinations.values(), ...(engine.tables?.allCells() || [])];
// A context display can precede the computation. A heading hit stays local.
const marked = {
  result: 'Context\n$$a$$\n$$b$$ {.primary}\n$$c$$ {.computation}',
  blocks: [{heading:'Example',text:'Example\n$$d$$ {.computation}'}]
};
assert.equal(SearchExcerpts.describe({}, {}, marked).formula, '$$b$$');
assert.equal(SearchExcerpts.describe({heading:'Example'}, {}, marked).formula, '$$d$$');
assert.equal(SearchExcerpts.describe({}, {}, {result:'$$a$$\n$$b$$'}).formula, '$$a$$');
assert.equal(markdownText(marked.result), 'Context $$a$$ $$b$$ $$c$$');

let renderedMath = 0, textOnly = 0;
const boldBank = Object.values(catalog.math).filter(m => m.bold);
for (const family of ['KaTeX_Main','KaTeX_Math']) {
  assert(new RegExp(`@font-face\\{[^}]*font-family:${family};[^}]*font-weight:700;src:url\\(data:font/woff2`).test(html), 'Missing bold face: '+family);
}
for (const hit of destinations) {
  const page = pages.get(hit.page), r = records.get(hit.id || (!page.rowNotes && page.sections[0]?.members[0]));
  const e = SearchExcerpts.describe(hit,page,r);
  assert(e.summary, `Empty excerpt: ${hit.href}`);
  if (!e.formula && !e.headers) textOnly++;
  for (const t of [page.title,hit.title,hit.heading,r?.sectionTitle,e.summary].filter(Boolean)) {
    for (const part of SearchExcerpts.render(t,catalog)) {
      if (part.formula && !part.block) assert(catalog.math[part.formula].bold, `Missing inline bold: ${part.formula}`);
    }
  }
  const cellLabels = hit.cell ? [hit.cell.column, hit.cell.axis, hit.cell.coordinate] : [];
  for (const text of [page.title,hit.title,e.formula,e.summary,...cellLabels,...(e.headers || []),...(e.sample || [])].filter(Boolean)) {
    for (const part of SearchExcerpts.render(text,catalog)) {
      assert(!part.missing, `Unknown excerpt math in ${hit.href}: ${part.text}`);
      if (part.markup) {
        const html = part.markup.replace(/[\uE800-\uF7FF]/g,c => catalog.mathTags[c] ?? c);
        assert(html.includes('<math'), `Invalid excerpt markup for ${part.formula}`); renderedMath++;
      }
    }
  }
}
const fallback = SearchExcerpts.render('$\\\\unregistered$',{ math:{} });
assert.deepEqual(fallback,[{text:'$\\\\unregistered$',missing:true}]);
console.log(`Rendered ${destinations.length} excerpts: ${renderedMath} math spans, ${textOnly} with prose only; ${boldBank.length} bold inline alternatives.`);
const withoutTables = createHomotopySearch(catalog,{tables:false});
assert.equal(withoutTables.search('Lubin-Tate spectrum').results[0].page,'morava-e-theory');
const smoke = readFileSync(new URL('smoke-v1.tsv', import.meta.url),'utf8');
assert.equal(createHash('sha256').update(smoke).digest('hex'), 'e7692f2d5b436cd03bf46b457d6d36f78c78ac582e17c58c813cd2052a9b22fd');
let positives=0, firsts=0, three=0, negatives=0, safe=0;
for (const line of smoke.trimEnd().split('\n').slice(1)) {
  const [q,, targets] = line.split('\t'), direct = search(q).results;
  if (targets === '-') { negatives++; safe += Number(!direct.length); continue; }
  positives++;
  const rank = direct.findIndex(h => {
    const id = h.id || pages.get(h.page).sections[0]?.members[0];
    return targets.split('|').some(t => t === `${h.page}:${id}` || t === `${h.page}:*`);
  });
  firsts += Number(rank === 0); three += Number(rank >= 0 && rank < 3);
  if (process.argv.includes('--misses') && rank !== 0) console.log(`Smoke miss: ${q} → ${direct[0]?.href || 'none'} (expected ${targets})`);
}
console.log(`Locked smoke: ${firsts}/${positives} positives first, ${three}/${positives} top three; `
  + `${safe}/${negatives} negative queries returned an empty list (other vocabulary overlaps are shown by design).`);
assert.equal(failures.length, 0, failures.slice(0,10).join('\n'));
