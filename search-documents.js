// Turn authored names and index terms into destinations. Links contribute only a small prior; no body words enter the search index.
globalThis.searchDocuments = function searchDocuments(catalog) {
  const pages = [...catalog.references, catalog.spherePage];
  const records = new Map([...catalog.entries, ...catalog.proposals].map(r => [r.id, r]));
  const owners = new Map(pages.flatMap(p => p.sections.flatMap(s => s.members.map(id => [id, p.id]))));
  const incoming = new Map(), browse = new Map();
  function cite(source, page, id) {
    if (!page || source === page) return;
    for (const key of [page + '/', ...(id ? [page + '/' + id] : [])]) {
      if (!incoming.has(key)) incoming.set(key, new Set());
      incoming.get(key).add(source);
    }
  }
  for (const group of catalog.browseGroups) {
    const previews = group.previews ?? group.pages.slice(0, 3);
    group.pages.forEach((id, i) => browse.set(id, Number(previews.includes(id)) + 1 / (1 + i)));
  }
  for (const r of records.values()) {
    const source = owners.get(r.id);
    for (const id of r.related || []) cite(source, owners.get(id), id);
    for (const text of [r.result, ...(r.blocks || []).map(b => b.text)]) {
      for (const [, page, params] of (text || '').matchAll(/\]\(#reference\/([\w-]+)(?:\?([^\s)]*))?\)/g)) {
        cite(source, page, new URLSearchParams(params).get('at'));
      }
    }
  }
  const destinations = new Map(), phrases = [];
  function statedVariance(text) {
    const directions = new Set(text ? SearchNotation.tokens(text).map(SearchNotation.variance).filter(Boolean) : []);
    return directions.size > 1 ? 'both' : [...directions][0];
  }
  function addOwner(page, r) {
    const key = page.id + '/' + (r?.id || ''), item = r || page;
    const lead = page.sections[0]?.members[0], isOverview = !r;
    const importance = (browse.get(page.id) + Number(isOverview || r.id === lead) + Math.min(5, incoming.get(key)?.size || 0) / 5) / 4;
    // One record can cover both directions (e.g. two columns of a table). An authored name, but not an index term, can broaden its scope.
    const declared = [r?.family?.variance,r?.kind,r?.sectionTitle,page.title].find(text => statedVariance(text));
    const named = (item.names || []).filter(n => !n.heading).map(n => n.name ?? n);
    const variance = statedVariance([declared,...named].filter(Boolean).join(' '));
    function destination(heading) {
      const params = new URLSearchParams();
      const note = r && page.rowNotes?.[r.id];
      if (note) {
        params.set('table', note.stem == null ? 'unstable' : 'stable');
        for (const [k,v] of Object.entries(note)) params.set(k, v);
      } else if (r || catalog.pageDefaults[page.id]) params.set('at', r?.id || lead);
      if (heading) params.set('heading', heading);
      const href = '#reference/' + page.id + (params.size ? '?' + params : '');
      const id = key + (heading ? '/' + heading : '');
      if (!destinations.has(id)) {
        destinations.set(id, { page: page.id, id: r?.id, heading, href, importance,
          title: heading || r?.sectionTitle || page.title, variance: statedVariance(heading) || variance });
      }
      return destinations.get(id);
    }
    const target = destination(), seen = new Set();
    function add(text, field, dest = target, authored = false) {
      const key = JSON.stringify([text, field, dest.heading]);
      if (!text || seen.has(key)) return;
      seen.add(key); phrases.push({ text, field, target: dest, authored });
    }
    for (const n of item.names || []) add(n.name ?? n, 'name', n.heading ? destination(n.heading) : target, true);
    for (const title of [item.sectionTitle, item.title]) add(title, 'name');
    for (const t of item.index || []) add(t.term ?? t, t.principal ? 'principal' : 'term');
  }
  for (const p of pages) {
    addOwner(p);
    for (const s of p.sections) for (const id of s.members) addOwner(p, records.get(id));
  }
  return { phrases, destinations, owners, records };
};
