// These functions share the catalog and rendering helpers in template.html.
function sphereHref(intent) {
  if (intent.type === 'both') return '#reference/spheres';
  const params = new URLSearchParams({ table: intent.type });
  for (const key of intent.type === 'stable' ? ['stem'] : ['degree', 'dimension']) {
    if (intent[key] != null) params.set(key, intent[key]);
  }
  return '#reference/spheres?' + params;
}

function sphereIndex(value, signed = false) {
  if (value == null || !/^-?\d+$/.test(value)) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) && (signed || number >= 0) ? number : undefined;
}

function sphereNotation(degree, dimension) {
  const tex = dimension == null ? `\\pi_{${degree}}(\\mathbb S)` : `\\pi_{${degree}}(S^{${dimension}})`;
  if (catalog.math[tex]?.inline) return rich('span', 'sphere-notation', '$' + tex + '$');
  const notation = tag('span', 'sphere-notation sphere-notation-fallback');
  notation.append('π', tag('sub', '', String(degree).replace('-', '−')), dimension == null ? '(𝕊' : '(S');
  if (dimension != null) notation.append(tag('sup', '', String(dimension)));
  notation.append(')');
  return notation;
}

function sphereQueryLabel(intent) {
  if (intent.type === 'stable') {
    return intent.stem == null ? 'Stable stems' : sphereNotation(intent.stem);
  }
  if (intent.degree != null && intent.dimension != null) {
    return sphereNotation(intent.degree, intent.dimension);
  }
  if (intent.dimension != null) {
    const label = tag('span');
    const sphere = tag('span', 'sphere-notation sphere-notation-fallback', 'S');
    sphere.append(tag('sup', '', String(intent.dimension)));
    label.append('Homotopy groups of ', sphere);
    return label;
  }
  return intent.degree == null ? 'Unstable homotopy groups of spheres' : 'Unstable groups in degree ' + intent.degree;
}

function sphereRows(type) {
  if (type === 'stable') return catalog.spheres.stableStems.toSorted((a, b) => a.stem - b.stem);
  return catalog.spheres.unstableGroups.toSorted((a, b) => a.dimension - b.dimension || a.degree - b.degree);
}

function sphereMatches(rows, intent) {
  if (intent.type === 'stable') return rows.filter(row => intent.stem == null || row.stem === intent.stem);
  return rows.filter(row => (intent.dimension == null || row.dimension === intent.dimension)
    && (intent.degree == null || row.degree === intent.degree));
}

function sphereExactQuery(intent) {
  return intent.type === 'stable' ? intent.stem != null : intent.degree != null && intent.dimension != null;
}

// Consult theorems only after finding no exact row in the table.
function sphereDerivedGroup(intent) {
  if (intent.type === 'stable' && intent.stem < 0) return { group: '0', reason: 'connectivity of the sphere spectrum' };
  if (intent.type !== 'unstable' || !(intent.degree > 0) || intent.dimension == null) return null;
  if (intent.dimension === 0) return { group: '0', reason: 'connectedness of the domain' };
  if (intent.degree < intent.dimension) return { group: '0', reason: 'cellular approximation' };
  if (intent.dimension >= 2 && intent.degree - intent.dimension <= intent.dimension - 2) {
    const stem = intent.degree - intent.dimension;
    const row = catalog.spheres.stableStems.find(record => record.stem === stem);
    if (row) return { group: row.group, reason: 'Freudenthal suspension', stem };
  }
  return null;
}

function sphereDerivation(derived) {
  const explanation = tag('p', 'sphere-derivation');
  const { sphereSources } = catalog.spheres;
  if (derived.reason === 'Freudenthal suspension') {
    explanation.append('In the stable range, ', sphereExternalLink(sphereSources.freudenthal, 'Freudenthal suspension'),
      ' identifies this group with ');
    const stem = link(sphereHref({ type: 'stable', stem: derived.stem }));
    stem.append('stable stem ', String(derived.stem), ' ', sphereNotation(derived.stem));
    explanation.append(stem, '.');
  } else if (derived.reason === 'connectedness of the domain') {
    explanation.append('Every based map from a positive-dimensional sphere to the two-point space is constant at the basepoint, since its domain is connected.');
  } else if (derived.reason === 'cellular approximation') {
    explanation.append('For 1 ≤ k < n, cellular approximation relative to the basepoint homotopes any based map from the k-sphere into the k-skeleton of the n-sphere, which consists of the basepoint. ',
      sphereExternalLink(sphereSources['connectivity-and-degree'], 'Ravenel, Theorem 1.1.2'), '.');
  } else {
    explanation.append('In a negative stable stem, after sufficiently many suspensions the degree is positive and below the sphere dimension. The groups in the defining colimit are then zero by ',
      sphereExternalLink(sphereSources['connectivity-and-degree'], 'connectivity'), '.');
  }
  return explanation;
}

function sphereGroup(group) {
  return rich('span', 'sphere-group', '$' + group + '$');
}

function sphereExternalLink(source, text = source.label) {
  const anchor = link(source.url, '', text);
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function spherePublishedTable(type) {
  const { sphereSources } = catalog.spheres;
  return type === 'stable'
    ? sphereExternalLink(sphereSources['isaksen-wang-xu'], 'Isaksen–Wang–Xu, Table 1')
    : sphereExternalLink(sphereSources.toda, 'Toda’s table in Ravenel, Table A3.4');
}

function spherePublishedTables(types) {
  const line = tag('p', 'sphere-published');
  line.append(types.length === 1 ? 'Published table: ' : 'Published tables: ');
  const { sphereSources } = catalog.spheres;
  types.forEach((type, index) => {
    if (index) line.append(' · ');
    line.append(spherePublishedTable(type));
    if (type === 'stable' && sphereSources['burklund-isaksen-xu']) {
      line.append(' (', sphereExternalLink(sphereSources['burklund-isaksen-xu'], 'later corrections'), ')');
    }
  });
  if (sphereSources.fenu) line.append(' · ', sphereExternalLink(sphereSources.fenu, 'Fenu’s larger online tables'));
  return line;
}

function sphereConvention() {
  const text = tag('p', 'scope');
  text.append('All groups are integral. Stable stems are the homotopy groups of the sphere spectrum; the unstable group ', sphereNotation('m','n'), ' lies in stem m − n. An unlisted group is not necessarily zero.');
  return text;
}

function sphereStableRange() {
  const text = tag('p', 'sphere-range');
  text.append(sphereExternalLink(catalog.spheres.sphereSources.freudenthal, 'Freudenthal suspension theorem'),
    ': for n ≥ 2, stabilization from ', sphereNotation('k', 'n'), ' to ', sphereNotation('k − n'),
    ' is an isomorphism for 1 ≤ k ≤ 2n − 2 and is surjective for k = 2n − 1.');
  return text;
}

function sphereListing(intent) {
  const ambiguous = intent.type === 'sphere-zero';
  const choices = ambiguous
    ? [{ type: 'stable', stem: intent.degree }, { type: 'unstable', degree: intent.degree, dimension: 0 }]
    : intent.type === 'both' ? [{ type: 'stable' }, { type: 'unstable' }] : [intent];
  main.append(rich('h2', 'results-heading', sphereSubject.title));
  if (ambiguous) {
    main.append(tag('p', 'scope', 'Here 𝕊 denotes the sphere spectrum and S⁰ denotes the two-point space.'));
  } else {
    main.append(sphereConvention());
    if (choices.length > 1) main.append(sphereStableRange());
  }
  for (const choice of choices) {
    const matches = sphereMatches(sphereRows(choice.type), choice);
    const destination = link(sphereHref(choice), 'row');
    const title = tag('strong');
    const answer = tag('div', 'answer');
    if (ambiguous) title.append(choice.type === 'stable' ? 'Sphere spectrum · ' : 'Two-point space · ');
    title.append(sphereQueryLabel(choice));
    const derived = matches.length ? null : sphereDerivedGroup(choice);
    if (derived) {
      answer.append(sphereGroup(derived.group), ' · By ' + derived.reason + ' (not tabulated)');
    } else if (!matches.length) {
      answer.append('Not documented here.');
    } else if (sphereExactQuery(choice)) {
      answer.append(sphereGroup(matches[0].group));
    } else {
      answer.append(`${matches.length} documented ${choice.type === 'stable' ? 'stems' : 'groups'}.`);
    }
    destination.append(tag('span', 'kind', choice.type === 'stable' ? 'Stable table' : 'Unstable table'), title, answer);
    main.append(destination);
    if (derived) main.append(sphereDerivation(derived));
  }
  main.append(spherePublishedTables(choices.map(choice => choice.type)));
}

function sphereJump(intent) {
  const form = tag('form', 'sphere-jump');
  form.setAttribute('aria-label', 'Look up a group');
  const fields = intent.type === 'stable' ? [['stem', 'Stem']] : [['degree', 'Degree'], ['dimension', 'Sphere dimension']];
  for (const [name, text] of fields) {
    const label = tag('label', '', text);
    const field = tag('input');
    field.name = name;
    field.type = 'number';
    field.step = '1';
    field.min = name === 'stem' ? String(Number.MIN_SAFE_INTEGER) : '0';
    field.max = String(Number.MAX_SAFE_INTEGER);
    field.value = intent[name] ?? '';
    label.append(field);
    form.append(label);
  }
  const submit = tag('button', '', 'Look up');
  submit.type = 'submit';
  form.append(submit);
  if (fields.some(([name]) => intent[name] != null)) {
    form.append(link(sphereHref({ type: intent.type }), '', 'Show all rows'));
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const target = { type: intent.type };
    for (const [name] of fields) {
      const field = form.elements.namedItem(name);
      if (Number.isSafeInteger(field.valueAsNumber)) target[name] = field.valueAsNumber;
    }
    location.hash = sphereHref(target);
  });
  return form;
}

// Prefer neighboring entries for the same sphere; use only rows in the catalog.
function sphereNearby(rows, intent) {
  if (intent.type === 'unstable') {
    const sameDimension = rows.filter(row => row.dimension === intent.dimension);
    if (sameDimension.length) rows = sameDimension;
  }
  const field = intent.type === 'stable' ? 'stem' : 'degree';
  return [...rows]
    .sort((a, b) => Math.abs(a[field] - intent[field]) - Math.abs(b[field] - intent[field]))
    .slice(0, 7)
    .sort((a, b) => a[field] - b[field] || (a.dimension ?? 0) - (b.dimension ?? 0));
}

function sphereSelection(intent, matches, derived) {
  const selected = tag('div', 'sphere-selection');
  const label = tag('strong');
  label.append(sphereQueryLabel(intent));
  selected.append(label);
  if (derived) {
    selected.append(' ≅ ', sphereGroup(derived.group), tag('span', 'sphere-derived-label', 'Not tabulated'), sphereDerivation(derived));
  } else if (!matches.length) {
    selected.append(' · Not documented here. That does not mean the group is zero.');
  } else if (sphereExactQuery(intent)) {
    selected.append(' ≅ ', sphereGroup(matches[0].group));
    if (matches[0].note) selected.append(rich('p', 'sphere-derivation', matches[0].note));
  } else {
    selected.append(` · ${matches.length} documented ${matches.length === 1 ? 'group' : 'groups'}.`);
  }
  return selected;
}

const sphereSourceAuthors = {
  'ravenel-stable': 'Ravenel',
  'connectivity-and-degree': 'Ravenel',
  'isaksen-wang-xu': 'Isaksen–Wang–Xu',
  toda: 'Toda',
};

function sphereTable(intent, rows, selected, caption) {
  const region = tag('div', 'sphere-table-scroll');
  region.setAttribute('role', 'region');
  region.setAttribute('aria-label', 'Homotopy groups of spheres');
  region.tabIndex = 0;
  const table = tag('table', 'sphere-table');
  const header = table.createTHead().insertRow();
  for (const text of [intent.type === 'stable' ? 'Stem' : 'Degree and sphere', 'Group', 'Notes', 'Source']) {
    const cell = tag('th', '', text);
    cell.scope = 'col';
    header.append(cell);
  }
  table.createCaption().textContent = caption;
  const body = table.createTBody();
  for (const record of rows) {
    const row = body.insertRow();
    const rowHeading = tag('th');
    rowHeading.scope = 'row';
    const permalink = link(sphereHref({ type: intent.type, ...record }));
    permalink.append(sphereQueryLabel({ type: intent.type, ...record }));
    if (record === selected) {
      row.dataset.selected = '';
      permalink.setAttribute('aria-current', 'true');
    }
    rowHeading.append(permalink);
    row.append(rowHeading);
    const group = row.insertCell();
    group.append(sphereGroup(record.group));
    const notes = row.insertCell();
    notes.className = 'sphere-notes';
    if (record.note) typeset(notes, record.note);
    const citation = row.insertCell();
    citation.className = 'sphere-citation';
    const source = catalog.spheres.sphereSources[record.source];
    const author = sphereSourceAuthors[record.source] || source.label;
    const locator = sphereExternalLink(source, source.locator ? author + ', ' + source.locator : author);
    locator.title = source.label;
    citation.append(locator);
  }
  region.append(table);
  return region;
}

function sphereReferences(type, rows) {
  const { sphereSources } = catalog.spheres;
  const published = type === 'stable' ? ['isaksen-wang-xu', 'burklund-isaksen-xu'] : ['toda', 'toda-online'];
  const ids = [...new Set([...rows.map(row => row.source), ...published, 'connectivity-and-degree', 'freudenthal', 'fenu'])];
  return sourceList(ids.map(id => sphereSources[id]).filter(Boolean));
}

function sphereLinks() {
  const nav = tag('nav', 'sphere-switch');
  nav.setAttribute('aria-label', 'Sphere tables');
  nav.append(link(sphereHref({type:'stable'}), '', 'Stable stems'),
             link(sphereHref({type:'unstable'}), '', 'Unstable groups'));
  return nav;
}

function spherePage(params) {
  const at = params.get('at');
  const lookup = ['table','stem','degree','dimension'].some(key => params.has(key));
  if (at ? !Object.hasOwn(sphereSubject.rowNotes, at) : !lookup) {
    const sections = sphereSubject.sections.filter(s => !Object.hasOwn(sphereSubject.rowNotes, s.id));
    referencePage({...sphereSubject, sections}, params);
    return;
  }
  browseCrumb(main, 'spheres');
  const type = params.get('table') === 'unstable' ? 'unstable' : 'stable';
  const intent = type === 'stable'
    ? { type, stem: sphereIndex(params.get('stem'), true) }
    : { type, degree: sphereIndex(params.get('degree')), dimension: sphereIndex(params.get('dimension')) };
  const rows = sphereRows(type);
  const matches = sphereMatches(rows, intent);
  const hasQuery = intent.stem != null || intent.degree != null || intent.dimension != null;
  const exact = sphereExactQuery(intent);
  main.append(heading(sphereSubject.title), sphereConvention());
  const nav = tag('nav', 'sphere-switch');
  nav.setAttribute('aria-label', 'Sphere tables');
  for (const [target, label] of [['stable', 'Stable stems'], ['unstable', 'Unstable groups']]) {
    const anchor = link(sphereHref({ type: target }), '', label);
    if (type === target) anchor.setAttribute('aria-current', 'page');
    nav.append(anchor);
  }
  nav.prepend(link(subjectURL(sphereSubject), '', 'Generators and suspension'));
  main.append(nav);
  if (hasQuery) main.append(sphereSelection(intent, matches, matches.length ? null : sphereDerivedGroup(intent)));
  main.append(sphereJump(intent), spherePublishedTables([type]));
  if(type==='unstable')main.append(sphereStableRange());

  const isNearby = exact || (!matches.length && intent.degree != null);
  const displayed = isNearby ? sphereNearby(rows, intent) : matches.length ? matches : rows;
  const otherDimensions = type === 'unstable' && intent.dimension != null
    && displayed.length && displayed.every(row => row.dimension !== intent.dimension);
  const caption = hasQuery && isNearby ? 'Nearby entries' + (otherDimensions ? ' on spheres of other dimensions' : '')
    : hasQuery && matches.length ? 'Matching entries' : 'All entries';
  if (displayed.length) {
    main.append(sphereTable(intent, displayed, exact ? matches[0] : null, caption));
  } else {
    main.append(tag('p', 'empty', 'No entries.'));
  }
  // Put the lookup and its answer before the stable-range reminder and edit links.
  if(type==='stable')main.append(sphereStableRange());
  main.append(sphereReferences(type, rows));
  const contributionBar=contributionLinks(main,sphereSubject);
  const context={kind:'correction',page:sphereSubject.id,table:type};
  for(const key of ['stem','degree','dimension'])if(intent[key]!=null)context[key]=intent[key];
  const tableFeedback=link(contributeURL(context),'contribute-table','Suggest a correction or edit to this table');
  contributionBar.append(' · ',tableFeedback);
  const edit=editSource('content/spheres/'+(type==='stable'?'stable-stems':'unstable-groups')+'.csv','Edit this table');if(edit)main.append(edit);
  if (type === 'stable') objectLinks(main, ['sphere']);
  for(const section of sphereSubject.sections){
    const record=recordById.get(section.id),active=params.get('at')===record.id,row=sphereSubject.rowNotes[record.id];
    if(!row)continue;
    if(row&&!active&&(!exact||!Object.keys(row).every(k=>row[k]===intent[k])))continue;
    const part=tag('section','ref-section');part.dataset.section=record.id;
    const title=tag('h2','section-title');
    const dest=new URLSearchParams(params);
    dest.set('at',record.id);
    title.append(headingLink(subjectURL(sphereSubject)+'?'+dest,recordLabel(record),part));
    part.append(title,recordContent(record,false,active,params));
    main.append(part);
    if(active)requestAnimationFrame(()=>{if(part.isConnected)part.scrollIntoView({block:'start'});});
  }
}
