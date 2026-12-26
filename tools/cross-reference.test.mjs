import test from 'node:test';
import assert from 'node:assert/strict';
import { parseResult, formatResult } from './result-format.mjs';

const parse = (metadata = '') => parseResult(
  "---\ndisplay: Units\n" + metadata + "---\n\n# The units\n\n## Result\n\nA formula.\n\n## Sources\n\n- [Source](https://example.org) — §1.\n",
  { id: 'units', file: 'units.md' }
).record;

test('the optional cross-reference title round-trips separately from the section heading', () => {
  const label = 'Unit maps of $\\mathrm{MU}$';
  const record = parse("crossReferenceTitle: '" + label + "'\n");
  assert.deepEqual(record, { ...parse(), crossReferenceTitle: label });
  const { markdown } = formatResult(record);
  assert.deepEqual(parseResult(markdown, { id: 'units', file: 'units.md' }).record, record);
});

test('empty or non-text cross-reference titles are rejected', () => {
  for (const value of ["'  '", '[units]']) {
    assert.throws(() => parse('crossReferenceTitle: ' + value + '\n'), /crossReferenceTitle.*non-empty string/);
  }
});
