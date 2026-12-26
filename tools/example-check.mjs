import '../markdown-view.js';

export function checkExamples(record, wholeExample, path) {
  const blocks = record.blocks ?? [];
  const texts = wholeExample
    ? [record.result, record.scope, ...blocks.map(b => b.text)]
    : blocks.filter(b => ExcerptMarkdown.exampleTitle(b.heading)).map(b => b.text);
  for (const text of texts) {
    if (text && ExcerptMarkdown.protect(text).math.some(m => m.role))
      throw Error(path + ': examples cannot use {.primary} or {.computation}');
  }
}
