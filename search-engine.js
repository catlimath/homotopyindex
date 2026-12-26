// Use MiniSearch to find the words of each authored name or index entry. Rank destinations by their best matching phrase and context.
globalThis.createHomotopySearch = function createHomotopySearch(catalog, options = {}) {
  const { spelling, surface, mathematical } = SearchNotation;
  const { phrases, destinations, owners, records } = searchDocuments(catalog);
  const { tokens, choices } = SearchNotation.analyzer(phrases.map(p => p.text));
  const tables = options.tables === false ? null : globalThis.SearchTables?.(catalog, owners);
  const LIMIT = 12, FIELD = { name:3, principal:2, term:1 }, COMMON_SHARE = .12;
  const index = new MiniSearch({ fields: Object.keys(FIELD), tokenize: key => key.split(' '), processTerm: t => t });
  // A literal prefix still works halfway through a TeX control word, before it has a mathematical interpretation.
  const literals = new MiniSearch({ fields: ['text'], tokenize: text => [text], processTerm: t => t });
  const symbols = new Set(), vocabulary = new Map();
  const rows = phrases.map((p, id) => {
    const words = tokens(p.text), key = words.join(' '), literal = spelling(p.text);
    const acronyms = surface(p.text).match(/\b[A-Za-z]*[A-Z][A-Z][A-Za-z]*\b/g) || [];
    for (const acronym of acronyms) symbols.add(tokens(acronym)[0]);
    // Retain attested surface inflections too: a misspelling can be one edit from the plural but not the singular.
    const native = SearchNotation.tokens(p.text), indexed = [...new Set([...words,...native])];
    for (const w of indexed) {
      if (!vocabulary.has(w)) vocabulary.set(w, new Set());
      vocabulary.get(w).add(p.target);
    }
    index.add({ id, [p.field]: indexed.join(' ') });
    if (p.field === 'name') literals.add({ id, text: literal });
    return { ...p, words, key, literal, heads:[words[0], native[0]] };
  });
  const idf = n => Math.log1p((destinations.size + 1) / (n + 1));
  for (const r of rows) r.mass = [...new Set(r.words)].reduce((s,w) => s + idf(vocabulary.get(w).size), 0);
  // Browse's object identifiers can identify a subject on their own. They add no fuzzy vocabulary or body text.
  const objects = new Map();
  for (const o of catalog.objects || []) for (const text of [o.symbol, o.display, o.name, ...(o.aliases || [])].filter(Boolean)) {
    const key = tokens(text).join(' ');
    if (!objects.has(key)) objects.set(key, new Set());
    objects.get(key).add(o.id);
  }
  const protectedTerm = t => mathematical(t) || symbols.has(t) || objects.has(t);
  const canFuzz = t => t.length > 3 && !protectedTerm(t);
  function prefix(t,v) {
    if (!v.startsWith(t)) return false;
    const tail = v.slice(t.length);
    // A complete object can acquire a script or argument, not the rest of an unrelated word: BO is not Bott, BSp is not BSpin.
    return !(t.length > 1 && protectedTerm(t) && !t.includes(' ') && /^\p{L}/u.test(tail) || /\d$/.test(t) && /^\d/.test(tail) || tail.startsWith('′'));
  }
  function arrows(words) {
    return words.flatMap((w,i) => w==='to' && i>0 && i+1<words.length && protectedTerm(words[i-1]) && protectedTerm(words[i+1])
      ? [words[i-1]+' '+words[i+1]] : []);
  }
  for (const r of rows) r.arrows = arrows(r.words);
  // MiniSearch's Levenshtein search admits a transposition at distance two. Don't accept two unrelated typos on a short word.
  function oneEdit(a,b) {
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length !== b.length) {
      const [long,short] = a.length > b.length ? [a,b] : [b,a];
      return long.slice(i+1) === short.slice(i);
    }
    return a.slice(i+1)===b.slice(i+1) || a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2);
  }
  const objectLabels = new Map((catalog.objects || []).map(o => [o.id,o.name]));
  const recordsWithObjects = [...records.values()].filter(r => r.objects?.length);
  const cache = new Map();
  function matches(t,last) {
    const key = last + ':' + t;
    if (cache.has(key)) return cache.get(key);
    const targets = new Map(), byId = new Map(), readings = new Set();
    const query = (word, distance) => index.search(word, { prefix:last, fuzzy:distance, boost:FIELD, weights:{ prefix:.82, fuzzy:.45 },
      boostDocument: (_,v) => Number(v===word || last && prefix(word,v) || distance && canFuzz(v) && (oneEdit(word,v) || Math.min(word.length,v.length)>=9)) });
    const missing = !vocabulary.has(t) && canFuzz(t);
    for (const word of [t,...choices(t)]) {
      const budget = word === t && missing ? 2 : 0;
      const found = query(word,budget), literal = v => v===word || last && prefix(word,v);
      const hasNearer = budget && found.some(h => h.terms.some(v => !literal(v) && oneEdit(word,v)));
      for (const hit of found) {
        const matched = hasNearer ? hit.terms.filter(v => literal(v) || oneEdit(word,v)) : hit.terms;
        if (!matched.length) continue;
        for (const v of matched) readings.add(SearchNotation.variance(v));
        const r = rows[hit.id], typed = matched.some(literal);
        const family = word.endsWith('*') && !t.endsWith('*');
        const strength = family ? .35 : word !== t ? .82 : typed ? 1 : .70;
        const weighted = (FIELD[r.field]+5)/8 * strength;
        targets.set(r.target, Math.max(weighted,targets.get(r.target) || 0));
        if ((byId.get(hit.id)?.strength || 0) < strength) {
          byId.set(hit.id, {id:hit.id,bm25:hit.score,strength,leading:matched.some(v => r.heads.includes(v))});
        }
      }
    }
    const hits = [...byId.values()];
    const common = /^[a-z]{1,3}$/.test(t) && !protectedTerm(t) && vocabulary.get(t)?.size >= COMMON_SHARE*destinations.size;
    const variance = SearchNotation.variance(t) || (!vocabulary.has(t) && readings.size === 1 && [...readings][0]);
    const term = { t, hits, targets, common, variance, weight:idf(targets.size), protected:protectedTerm(t) };
    if (cache.size >= 384) cache.delete(cache.keys().next().value);
    cache.set(key,term);
    return term;
  }
  function search(raw, { kind } = {}) {
    const results = new Map(), empty = { mode:'empty', results:[] };
    if (typeof raw !== 'string' || !raw.trim()) return empty;
    const words = tokens(raw), key = words.join(' '), literal = spelling(raw);
    const terms = [...new Set(words)].map(t => matches(t, t===words.at(-1)));
    const single = terms.length === 1 && !terms[0].protected, directed = arrows(words);
    const directions = new Set(terms.map(t => t.variance).filter(Boolean));
    const wanted = directions.size === 1 && [...directions][0];
    const identifying = t => !t.common || directed.length > 0 && t.t === 'to';
    const contentCount = terms.filter(identifying).length;
    const qMass = terms.reduce((s,t) => s + (t.hits.length ? t.weight : 0), 0) || 1;
    const evidence = new Map();
    function phrase(id) {
      if (!evidence.has(id)) evidence.set(id, { mass:0, bm25:0, count:0, content:0, weakest:1, specific:false, literal:false });
      return evidence.get(id);
    }
    for (const t of terms) for (const h of t.hits) {
      if (single && !h.leading) continue;
      const e = phrase(h.id); e.mass += t.weight*h.strength; e.bm25 += h.bm25;
      e.count++; e.content += Number(identifying(t)); e.weakest = Math.min(e.weakest,h.strength);
      e.specific ||= h.strength > .35;
    }
    for (const h of literals.search(literal,{prefix:true})) {
      const r = rows[h.id], end = words.at(-1);
      const symbol = end && /^\p{L}{2,}$/u.test(end) && protectedTerm(end);
      // In a multiword name, its exact preceding words can disambiguate a lowercase word fragment from a stand-alone object acronym.
      const prose = words.length > 1 && !mathematical(end) && /[a-z]{2,}$/.test(raw.trim());
      if (prefix(literal,r.literal) && (!symbol || prose || r.words.some(v => prefix(end,v)))) phrase(h.id).literal = true;
    }
    function offer(dest, score, matched, field, complete=false, literalName=false) {
      if (kind && records.get(dest.id)?.kind !== kind) return;
      // An explicitly opposite calculation follows compatible ones. An actual full name or certified table address is authoritative.
      const opposite = wanted && dest.variance && dest.variance !== 'both' && dest.variance !== wanted;
      if (opposite && !literalName && field !== 'cell' && field !== 'table') score -= 40;
      score += .012 * (dest.importance || 0); // bounded Browse and incoming-link tie-break
      if (!results.has(dest.href) || score > results.get(dest.href).score) {
        results.set(dest.href, { ...dest, score, matched, field, complete });
      }
    }
    for (const [id,e] of evidence) {
      // A general π_* or H^* alone is not evidence for another query operand (a particular spectrum or space).
      if (terms.length > 1 && !e.specific && !e.literal) continue;
      const r = rows[id], d = r.target, exact = r.literal===literal || !!key && r.key===key;
      const starts = e.literal || e.count === terms.length && !!key && prefix(key,r.key), coverage = e.mass/qMass;
      const dice = 2*e.mass / (qMass + Math.max(e.mass,r.mass)); // coverage of the name *and* the query
      const ordered = !!key && (' '+r.key+' ').includes(' '+key+' ');
      const titleHead = starts && r.text === d.title && !d.id;
      const backwards = directed.some(a => !r.arrows.includes(a) && r.arrows.includes(a.split(' ').reverse().join(' ')));
      // One initial does not identify a particular word. Do not choose among its completions by the length or rarity of the untyped suffix.
      const initial = single && key.length === 1 && starts && r.words[0] !== key;
      const affinity = initial ? 1 : dice + .40*coverage + .39*starts + .10*ordered + .19*titleHead + .16*e.bm25/(qMass+e.bm25)
        + .35*directed.some(a => r.arrows.includes(a));
      // A single short, very common word (e.g. an article) need not erase an otherwise complete phrase match.
      const content = contentCount >= 2 && e.content === contentCount && e.count+1 >= terms.length;
      const complete = exact || !backwards && e.weakest > .35 && (e.literal || e.count === terms.length || content);
      const quality = r.literal===literal ? 4 : exact ? 3 : e.weakest === 1 ? 2.7 : e.weakest > .70 ? 2 : 1;
      // Field tiers are disjoint for full-query evidence. A stray shared word is a partial match, not a name for the whole request.
      const score = complete ? 10*FIELD[r.field] + quality + affinity/4 + .02*r.authored + .01*(raw.trim()===r.text)
        : (backwards ? .25 : 1) * (5+FIELD[r.field])/8 * affinity;
      offer(d,score,r.text,r.field,complete,exact && r.field === 'name');
    }
    // An exact object name can also open records explicitly attached to that object, even if their headings use a different notation.
    const ids = new Set([...(objects.get(key) || []), ...words.flatMap(w => [...(objects.get(w) || [])])]);
    if (ids.size) for (const r of recordsWithObjects) {
      const id = r.objects.find(id => ids.has(id));
      if (id) offer(destinations.get(owners.get(r.id)+'/'+r.id), .07, objectLabels.get(id), 'object');
    }
    // Reward support from other fields of this record and its parent; an unrelated extra word is not a reason to suppress the list.
    if (terms.length > 1) for (const hit of results.values()) {
      const d = destinations.get(hit.page+'/'+(hit.id || '')+(hit.heading ? '/'+hit.heading : ''));
      const parent = destinations.get(hit.page+'/'+(hit.heading ? hit.id : ''));
      const support = terms.reduce((s,t) => s + t.weight*Math.max(t.targets.get(d) || 0, .55*(t.targets.get(parent) || 0)), 0);
      if (!hit.complete) hit.score += .60*support/qMass;
    }
    for (const row of tables?.lookup(raw) || []) offer(row,50,row.cell?.label || raw,row.cell ? 'cell' : 'table',true);
    // Show a page once, at its best-matching section or cell. Count distinct pages, not rows, toward the limit.
    const seen = new Set(), ranked = [];
    for (const hit of [...results.values()].sort((a,b) => b.score-a.score || a.href.localeCompare(b.href,'en'))) {
      if (seen.has(hit.page)) continue;
      seen.add(hit.page); ranked.push(hit);
      if (ranked.length === LIMIT) break;
    }
    // A numbered cover or finite rank may have no dedicated entry. Only fall
    // back to a family when it matches the full query, including the variance.
    if (!ranked[0]?.complete && /\bBS?U/.test(raw)) {
      const input = surface(raw);
      const family = input.replace(/\bBU<\s*([1-9]\d*)\s*>/g, (all, degree) => {
        if (degree === '2') return 'BU';
        if (degree === '4') return 'BSU';
        return degree === '6' || !/[02468]$/.test(degree) ? all : 'BU<2k>';
      }).replace(/\b(BS?U)\(\s*[1-9]\d*\s*\)/g, '$1(n)');
      if (family !== input) {
        const fallback = search(family, { kind });
        if (fallback.results[0]?.complete) return fallback;
      }
    }
    return ranked.length ? { mode:'list', results:ranked } : empty;
  }
  return { search, phrases, destinations, tables, tokens, choices };
};
