// Quote the selected heading, primary or first display and one sentence. Work only with complete math spans, never guessed dollar boundaries.
globalThis.SearchExcerpts = (() => {
  function firstSentence(source) {
    if (!source) return '';
    const { body, math } = ExcerptMarkdown.protect(source);
    const lines = body.replace(/[\uE000-\uF8FF]/g, c => math[c.charCodeAt(0)-ExcerptMarkdown.first]?.display ? '\n' : c).split(/\n/);
    const line = lines.map(t => t.trim()).find(t => /[\p{L}\uE000-\uF8FF]/u.test(t)) || '';
    const read = nodes => nodes.map(n => n.t === 'math' ? math[n.i].source : n.v ?? read(n.c || [])).join('');
    return read(ExcerptMarkdown.inline(line.match(/^.*?[.!?](?=\s|$)/u)?.[0] || line));
  }
  function describe(hit, page, r) {
    if (hit.cell) return { formula: hit.cell.value, label: hit.cell.label, summary: firstSentence(hit.cell.caption || r?.summary || page.description) };
    const block = r?.blocks?.find(b => b.heading === hit.heading);
    const body = block ? [block.text] : [r?.result, ...(r?.blocks || []).filter(b => !b.aside && !b.explanation).map(b => b.text)];
    const primary = block ? body : [r?.summary, r?.answer, ...body];
    const summary = primary.map(firstSentence).find(Boolean) || firstSentence(page.description);
    const math = texts => texts.filter(Boolean).flatMap(text => ExcerptMarkdown.protect(text).math);
    const displays = math(body).filter(m => m.display);
    const displayed = displays.find(m => m.role === 'primary') || displays[0];
    if (displayed) return { summary, formula: displayed.source };
    if (r?.table && !block) return { summary, headers: r.table.columns, sample: r.table.rows[0] };
    const inline = math([...primary, hit.title]);
    const formula = inline.find(m => /[=→]|\\(?:cong|simeq|equiv|to)\b/.test(m.source)) || inline[0];
    return { summary, formula: formula?.source };
  }
  function render(text, catalog) {
    // The same projection supplies the browser and the Node rendering census. If a preview refers to absent math, show its source as text.
    return text.split(/(\$\$[\s\S]*?\$\$|\$[^$]+?\$)/g).filter(Boolean).map(part => {
      if (!part.startsWith('$') || part.length < 3) return { text: part };
      const block = part.startsWith('$$'), pad = block ? 2 : 1, formula = part.slice(pad,-pad).trim();
      const markup = catalog.math[formula]?.[block ? 'display' : 'inline'];
      return markup ? { block, formula, markup } : { text: part, missing: true };
    });
  }
  return { describe, render, firstSentence };
})();
