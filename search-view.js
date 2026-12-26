// Show each result with its section, formula and one-line summary. Mark matched prose and inline math, never the displayed formula.
const homotopySearch = createHomotopySearch(catalog);
const searchStatus = tag('div', 'only-sr');
searchStatus.setAttribute('role', 'status');
input.closest('.search-box').after(searchStatus);

const richCache = new Map();
function quoted(text) {
  let view = richCache.get(text);
  if (!view) {
    view = document.createDocumentFragment();
    for (const part of SearchExcerpts.render(text, catalog)) {
      if (part.markup) appendMath(view, part.formula, part.block, part.markup);
      else view.append(part.missing ? tag('code', 'math-source', part.text) : part.text);
    }
    if (richCache.size >= 96) richCache.delete(richCache.keys().next().value);
    richCache.set(text, view);
  }
  return view.cloneNode(true);
}
function boldWords(root, words, last) {
  let matches = 0;
  // Don't split KaTeX/MathML into text nodes: the resulting glyph layout would no longer be the author's formula.
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = []; while (walker.nextNode()) if (!walker.currentNode.parentElement?.closest('.katex,math')) nodes.push(walker.currentNode);
  for (const n of nodes) {
    const out = document.createDocumentFragment(); let pos = 0;
    for (const m of n.data.matchAll(/[\p{L}\p{N}]+/gu)) {
      const word = homotopySearch.tokens(m[0])[0];
      if (!words.includes(word) && !(last && /^[a-z]{2,}$/.test(last) && word?.startsWith(last))) continue;
      matches++; out.append(n.data.slice(pos, m.index), tag('b', 'query-match', m[0])); pos = m.index + m[0].length;
    }
    if (pos) { out.append(n.data.slice(pos)); n.replaceWith(out); }
  }
  return matches;
}
function highlight(group, query, hit) {
  const targets = [...group.querySelectorAll('.result-title,.within,.excerpt-summary')];
  const words = homotopySearch.tokens(query), matched = homotopySearch.tokens(hit.matched || '');
  const marks = [...new Set([...words,...matched])];
  function boldInline(node, all) {
    for (const span of node.querySelectorAll('.math-inline')) {
      const tex = span.querySelector('annotation')?.textContent, bold = catalog.math[tex]?.bold;
      if (!bold || !all && !homotopySearch.tokens(tex).some(t => marks.includes(t))) continue;
      const fragment = document.createDocumentFragment(); appendMath(fragment,tex,false,bold);
      // The visible math changes weight, not meaning. Keep original TeX for copying the heading and for assistive text.
      fragment.querySelector('annotation').textContent = tex;
      fragment.firstChild.classList.add('math-match'); span.replaceWith(fragment);
    }
  }
  for (const node of targets) { boldWords(node,marks,words.at(-1)); boldInline(node,false); }
  // A synonym may explain a match without sharing a single word with the displayed heading. Mark its owner's words instead.
  const title = group.querySelector(hit.id ? '.within' : '.result-title');
  if (hit.field === 'name' && title && !title.querySelector('.query-match,.math-match')) {
    boldWords(title,homotopySearch.tokens(hit.title)); boldInline(title,true);
  }
}
function resultRow(hit, query) {
  const page = subjects.get(hit.page) || sphereSubject;
  const record = recordById.get(hit.id || (!page.rowNotes && page.sections[0]?.members[0]));
  const group = tag('div', 'result-group'), a = link(hit.href, 'row');
  a.dataset.hitKind = 'result'; a.dataset.page = page.id;
  if (hit.id) a.dataset.record = hit.id;
  const title = tag('strong','result-title'); title.append(quoted(page.title)); a.append(title); group.append(a);
  const trail = [record?.sectionTitle, hit.heading].filter(t => t && t !== page.title);
  if (trail.length) {
    const section = tag('div', 'within');
    trail.forEach((text,i) => { if (i) section.append(' · '); section.append(quoted(text)); }); a.append(section);
  }
  const excerpt = tag('div', 'record-excerpt search-excerpt');
  const { formula, label, summary, headers, sample } = SearchExcerpts.describe(hit, page, record);
  if (hit.cell?.axis) {
    const citation = tag('div', 'cell-heading');
    citation.append(quoted(hit.cell.column), ' · ', quoted(hit.cell.axis), ': ', quoted(hit.cell.coordinate)); excerpt.append(citation);
  } else if (label) excerpt.append(tag('div', 'cell-heading', label));
  if (formula) { const el = tag('div', 'excerpt-display excerpt-formula'); el.append(quoted(formula)); excerpt.append(el); }
  if (headers) {
    const sampleTable = tag('table', 'excerpt-table'); sampleTable.createCaption().textContent = 'First listed row';
    for (const [tr, cells, kind] of [[sampleTable.createTHead().insertRow(), headers, 'th'], [sampleTable.createTBody().insertRow(), sample, 'td']]) {
      for (const text of cells) { const cell = tag(kind); cell.append(quoted(text)); tr.append(cell); }
    }
    const box = tag('div','excerpt-display'); box.append(sampleTable); excerpt.append(box);
  }
  const line = tag('div', 'excerpt-summary'); line.append(quoted(summary)); excerpt.append(line);
  group.append(excerpt); highlight(group, query, hit);
  return group;
}
function referenceListing(route) {
  const result = homotopySearch.search(route.q, { kind: route.kind });
  const container = tag('section', 'search-results'); container.dataset.mode = result.mode;
  if (!result.results.length) container.append(tag('p','empty','No entry found.'));
  for (const hit of result.results) container.append(resultRow(hit,route.q));
  main.append(container);
  searchStatus.textContent = result.results.length ? `${result.results.length} matching computations.` : 'No entry found.';
}
