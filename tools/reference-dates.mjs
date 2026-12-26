// Date the *cited work*, not the website hosting it. Match the entire URL: two
// tables in the same PDF can have different authors and dates. Never infer a
// date from a filename, a DOI, a page's copyright footer, or the build clock.
const inlineDate = / \((?:[12]\d{3}|preprint, [12]\d{3}|[12]\d{3} edition|c\. [12]\d{3}|n\.d\.)\)$/;
const year = n => Number.isInteger(n) && n >= 1000 && n <= 2999;

export function formatReferenceDate(value) {
  if (value === null) return 'n.d.';
  if (year(value)) return String(value);
  if (value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).length === 1) {
    const [[kind, n]] = Object.entries(value);
    if (year(n) && kind === 'circa') return `c. ${n}`;
    if (year(n) && kind === 'edition') return `${n} edition`;
    if (year(n) && kind === 'preprint') return `preprint, ${n}`;
  }
  throw Error('expected a four-digit year, {"edition": YEAR}, {"preprint": YEAR}, {"circa": YEAR}, or null for a source with no established date');
}

// The records themselves are left unchanged (including their search fields,
// Markdown serialization and source locators). Only this small lookup is shipped.
export function buildReferenceDates(registry, uses) {
  const file = 'content/_data/reference-dates.json';
  if (!registry || typeof registry !== 'object' || Array.isArray(registry)) throw Error(`${file}: expected a URL-to-date object`);
  const dates = Object.create(null);
  for (const [url, value] of Object.entries(registry)) {
    if (!/^https?:\/\/\S+$/.test(url)) throw Error(`${file}: expected a source URL, got ${url}`);
    try { dates[url] = formatReferenceDate(value); } catch (error) { throw Error(`${file}: ${url}: ${error.message}`); }
  }
  for (const {source, path} of uses) {
    if (!Object.hasOwn(dates, source.url) && !inlineDate.test(source.label)) {
      throw Error(`${path}: missing citation year for ${source.url}; end the title with (YYYY), (preprint, YYYY), (YYYY edition), (c. YYYY), or (n.d.), or register the date in ${file}`);
    }
  }
  return dates;
}
