// Copy the selected passage as plain text. Each KaTeX expression has both a
// visual tree and a MathML tree. Use its single source annotation instead.
function selectedMathText(range, root) {
  let output = '', separator = '', hasMath = false;
  function line(blank = false) {
    if (blank || separator !== '\n\n') separator = blank ? '\n\n' : '\n';
  }
  function emit(text) {
    if (!text) return;
    if (separator) {
      text = text.trimStart();
      if (!text) return;
      if (output) output = output.trimEnd() + separator;
      separator = '';
    }
    output += text;
  }
  function visit(node) {
    if (!range.intersectsNode(node)) return;
    if (node.nodeType === Node.TEXT_NODE) {
      const from = node === range.startContainer ? range.startOffset : 0;
      const to = node === range.endContainer ? range.endOffset : node.length;
      emit(node.data.slice(from, to).replace(/\s+/g, ' '));
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    if (node.matches('button,input,textarea,select,script,style,.only-sr,[hidden]')) return;
    if (node !== root && node.matches('.record-meta,.mobile-subject,.contents-bar,.contents-nav,.query-hint')) return;
    if (node.matches('details:not([open])') && node !== root && !node.matches('.phone-section')) return;
    const style = getComputedStyle(node);
    if (style.display === 'none' || style.visibility === 'hidden') return;
    if (node.matches('.katex')) {
      const tex = node.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
      if (!tex) throw new Error('Missing TeX source');
      hasMath = true;
      const display = !!node.closest('.katex-display');
      const fence = display ? '$$' : '$';
      if (display) separator = '\n';
      emit(fence + tex + fence);
      if (display) line();
      return;
    }
    if (node.matches('br')) { line(); return; }
    const block = node.matches('h1,h2,h3,h4,h5,h6,section,article,details,ul,ol,table,blockquote,.result-statement,.section');
    const row = node.matches('tr,caption,li,summary,.row,.excerpt-summary,.result-title');
    const para = node.matches('p');
    if (block || (para && separator !== '\n')) line(true);
    else if (row) line();
    if (node.matches('td,th') && node.previousElementSibling && !separator && output) separator = '\t';
    if (node.matches('details:not([open])')) {
      const summary = node.querySelector(':scope > summary');
      if (summary) visit(summary);
    } else {
      for (const child of node.childNodes) visit(child);
    }
    if (block || para) line(true);
    else if (row) line();
  }
  visit(root);
  return hasMath ? output.trim() : '';
}
document.addEventListener('copy', event => {
  const selection = window.getSelection();
  if (event.defaultPrevented || !event.clipboardData || selection?.rangeCount !== 1 || selection.isCollapsed) return;
  if (event.target?.isContentEditable || event.target?.closest?.('input,textarea,select')) return;
  const range = selection.getRangeAt(0);
  const common = range.commonAncestorContainer;
  const el = common.nodeType === Node.TEXT_NODE ? common.parentElement : common;
  if (!el?.closest?.('main') || el.isContentEditable || !selection.toString()) return;
  // A selection starting or ending among rendered glyphs includes the whole formula.
  const root = el.closest('.katex') || el;
  let text;
  try { text = selectedMathText(range, root); }
  catch { return; } // Fall back to native copy for unfamiliar markup.
  if (!text) return;
  event.clipboardData.setData('text/plain', text);
  event.preventDefault();
});
