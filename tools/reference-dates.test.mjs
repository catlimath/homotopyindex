import assert from 'node:assert/strict';
import test from 'node:test';
import { buildReferenceDates, formatReferenceDate } from './reference-dates.mjs';

const source = (url, label = 'Author · Title') => ({ path: 'record.md', source: { url, label } });
const link = 'https://example.org/book';

test('publication years, editions, preprints and undated resources', () => {
  assert.equal(formatReferenceDate(1958), '1958');
  assert.equal(formatReferenceDate({edition: 2026}), '2026 edition');
  assert.equal(formatReferenceDate({preprint: 2013}), 'preprint, 2013');
  assert.equal(formatReferenceDate({circa: 2005}), 'c. 2005');
  assert.equal(formatReferenceDate(null), 'n.d.');
  for (const bad of [0, 98, '1958', 2001.5, {}, {year: 1997}, {edition: 1997, preprint: 1995}]) {
    assert.throws(() => formatReferenceDate(bad), /expected/);
  }
});

test('a cited work can differ from the hosting work; an undated decision is not a missing entry', () => {
  const table = link + '#page=410';
  const dates = buildReferenceDates({[link]: {edition: 2026}, [table]: 1962}, [source(link), source(table)]);
  assert.equal(dates[link], '2026 edition');
  assert.equal(dates[table], '1962');
  assert.equal(buildReferenceDates({[link]: null}, [source(link)])[link], 'n.d.');
  assert.throws(() => buildReferenceDates({}, [source(link)]), /record\.md: missing citation year/);
});

test('contributors can date a new source in the citation itself', () => {
  for (const suffix of ['(1958)', '(preprint, 2013)', '(2026 edition)', '(c. 2005)', '(n.d.)']) {
    assert.doesNotThrow(() => buildReferenceDates({}, [source(link, 'Author · Title ' + suffix)]));
  }
  assert.throws(() => buildReferenceDates({}, [source(link, 'Volume 2 (98)')]), /missing citation year/);
});
