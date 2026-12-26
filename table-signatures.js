// Optional: index literal cells of authored tables. Substitute a *listed row label* into a column heading; never extrapolate a group.
globalThis.SearchTables = function SearchTables(catalog, owners) {
  const { surface, tokens } = SearchNotation;
  const cells = new Map(), periodic = new Map();
  const key = name => tokens(name).join(' ');
  const integer = raw => /^\$?(-?\d+)\$?$/.exec(raw.trim())?.[1];
  const clean = s => surface(s).replace(/\s+/g, '');
  function degreeSlot(k) {
    const slots = [...k.matchAll(/([_^])(\d+)/g)];
    if (slots.length !== 1) return null;
    const m = slots[0];
    return { template:k.slice(0,m.index)+m[1]+'?'+k.slice(m.index+m[0].length), degree:Number(m[2]) };
  }
  function put(name, hit) {
    const k = key(name);
    if (!cells.has(k)) cells.set(k, new Map());
    cells.get(k).set(hit.href, hit);
  }
  function rowHit(page, r, i, j, title) {
    const params = new URLSearchParams({ at: r.id, row: i, column: j });
    return { page, id: r.id, href: '#reference/' + page + '?' + params, title: r.sectionTitle,
      cell: { label: title, column: r.table.columns[j], axis: r.table.columns[0], coordinate: r.table.rows[i][0],
        value: r.table.rows[i][j], caption: r.table.caption } };
  }
  function columnHead(s, variable, value) {
    // A column may use an affine index such as 2n+1. Only evaluate it inside a sub/superscript and only at an existing row.
    const affine = new RegExp(`([_^])\\{?(\\d*)${variable}([+-]\\d+)?\\}?`, 'g');
    const atom = new RegExp(`(?<![a-zA-Z])${variable}(?![a-zA-Z])`, 'g');
    return s.replace(affine, (_, mark, coef, shift) => mark + ((coef ? Number(coef) : 1) * value + Number(shift || 0)))
      .replace(atom, String(value));
  }
  for (const r of [...catalog.entries, ...catalog.proposals]) {
    // The generators table supplements the stable-stem lookup, which also owns the row notes.
    if (!r.table || r.id === 'sphere-stable-generators') continue;
    const page = owners.get(r.id), { columns, rows } = r.table;
    const degrees = r.degreeTable ? [r.degreeTable] : [];
    if (r.id === 'mspin-low-coefficients') degrees.push({object:'mstring', first:0, column:2});
    for (const {object:id, first, column:j} of degrees) {
      const object = catalog.objects.find(o => o.id === id);
      const sym = object?.symbol;
      const titles = object ? [sym,object.name.replace(/ spectrum$/i,''),...(object.aliases || [])] : [];
      for (const [i, values] of rows.entries()) {
        if (sym) {
          const d = i + first, title = `π_${d}(${sym})`;
          const hit = rowHit(page, r, i, j, title);
          put(title,hit); put(`${sym}_${d}`,hit);
          for (const subject of titles) for (const unit of ['degree','dimension']) {
            put(`${subject} in ${unit} ${d}`,hit);
            if (/^integral /i.test(r.sectionTitle)) put(`integral ${subject} in ${unit} ${d}`,hit);
          }
        }
      }
    }
    for (const [i, values] of rows.entries()) {
      const value = integer(values[0]);
      if (value == null) continue;
      for (const [j, column] of columns.entries()) {
        if (!j || !/^\$[^$]+\$$/.test(column)) continue;
        const aliases = (r.names || []).filter(n => n.column === column).map(n => n.name);
        for (const label of [column, ...aliases]) {
          const head = clean(label), rowHead = clean(columns[0]);
          const axis = /^([a-z])(?:(?:bmod|mod)(\d+))?$/.exec(rowHead);
          const v = axis?.[1] ?? (/^degree$/i.test(rowHead) ? /[_^]\{?([a-z])\}?/.exec(head)?.[1] : null);
          if (!v) continue;
          const name = columnHead(head, v, Number(value));
          if (name === head) continue;
          const hit = rowHit(page, r, i, j, name);
          put(name, hit);
          const slot = axis?.[2] && degreeSlot(key(name));
          if (slot) {
            if (!periodic.has(slot.template)) periodic.set(slot.template,{ id:r.id, column:j, period:Number(axis[2]), residues:new Map() });
            const rule = periodic.get(slot.template);
            if (rule && rule.id === r.id && rule.column === j) rule.residues.set(Number(value),hit);
            else periodic.set(slot.template,null); // Two source tables use this pattern: don't infer a unique periodic lookup.
          }
          // Unqualified ordinary H denotes integral (co)homology. Never drop a finite coefficient field or a dimension operator.
          if (/^H[_^]/.test(name) && name.endsWith(';Z)')) put(name.slice(0,-3) + ')', hit);
        }
      }
    }
  }
  const sphere = catalog.spherePage;
  function sphereCell(label, table, coords, data) {
    const params = new URLSearchParams({ table, ...coords });
    const id = Object.keys(sphere.rowNotes || {}).find(k => Object.entries(coords).every(([p,v]) => sphere.rowNotes[k][p] === v));
    const cell = { label, value: '$' + data.group + '$', caption: data.note || sphere.description };
    return { page: sphere.id, id, title: sphere.title, href: '#reference/' + sphere.id + '?' + params, cell };
  }
  for (const r of catalog.spheres.stableStems) {
    const n = r.stem, name = `π_${n}(𝕊)`, hit = sphereCell(name, 'stable', { stem: n }, r);
    for (const label of [name, `π_${n}(S)`, `π_${n}^S`, `π_${n}(S^0)`, `stable stem ${n}`, `integral stable stem ${n}`]) put(label,hit);
    for (const subject of ['sphere','sphere spectrum']) put(`π_${n} of the ${subject}`,hit);
  }
  for (const r of catalog.spheres.unstableGroups) {
    const { degree, dimension } = r, name = `π_${degree}(S^${dimension})`;
    put(name, sphereCell(name, 'unstable', { degree, dimension }, r));
  }
  // Formula keys are intentionally strict: all tokens, their order and every numeral must agree.
  function lookup(raw) {
    const brackets = [];
    for (const c of surface(raw)) {
      if ('([{'.includes(c)) brackets.push(c);
      if (')]}'.includes(c) && brackets.pop() !== ({ ')':'(', ']':'[', '}':'{' })[c]) return [];
    }
    if (brackets.length) return [];
    const k = key(raw), exact = cells.get(k);
    if (exact) return [...exact.values()];
    const slot = degreeSlot(k), period = slot && periodic.get(slot.template);
    const hit = period && Number.isSafeInteger(slot.degree) && period.residues.get(slot.degree % period.period);
    if (hit) return [hit];
    // Unlisted sphere coordinates can open the existing sphere widget, which knows its ranges. They are NOT a cell citation.
    const sphereGroup = /^π_(\d+) s\^(\d+)$/.exec(k), stem = /^(?:integral )?stable stem (\d+)$|^π_(-?\d+) s$/.exec(k);
    const params = sphereGroup ? {table:'unstable',degree:sphereGroup[1],dimension:sphereGroup[2]} : stem ? {table:'stable',stem:stem[1] || stem[2]} : null;
    if (!params || !Object.values(params).slice(1).every(x => Number.isSafeInteger(Number(x)))) return [];
    return [{page:sphere.id,title:sphere.title,href:'#reference/'+sphere.id+'?'+new URLSearchParams(params)}];
  }
  return { lookup, allCells: () => [...new Map([...cells.values()].flatMap(entries => [...entries])).values()] };
};
