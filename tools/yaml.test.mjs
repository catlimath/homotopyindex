// Tests for tools/yaml.mjs (the project's restrictions on top of js-yaml).
// Run: node --test tools/yaml.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { parseYaml, YamlError } from './yaml.mjs';

const bad = (text, pattern) =>
  assert.throws(() => parseYaml(text, 'f.md'), (e) => {
    assert.ok(e instanceof YamlError, `not a YamlError: ${e}`);
    assert.match(e.message, /^f\.md:\d+:\d+: /);
    assert.match(e.reason, pattern);
    return true;
  });

test('front matter in the project style', () => {
  const text = String.raw`title: 'MU_* coefficients'
display: '$\mathrm{MU}_*$'
kind: Power operations
objects: [mu, bp]
aliases:
  - 'MU_*'
  - 'π_* MU'
family: {space: bsu, theory: general, variance: Homology}
arrows:
  - {from: e-bsu, to: '*', role: space, targets: [e-bsu, e-bu]}
degreeTable: {object: mspin, first: 0, column: 1}
basedOnly: true
note: |
  line one
  line two
`;
  assert.deepStrictEqual(parseYaml(text, 't.md'), {
    title: 'MU_* coefficients',
    display: '$\\mathrm{MU}_*$',
    kind: 'Power operations',
    objects: ['mu', 'bp'],
    aliases: ['MU_*', 'π_* MU'],
    family: { space: 'bsu', theory: 'general', variance: 'Homology' },
    arrows: [{ from: 'e-bsu', to: '*', role: 'space', targets: ['e-bsu', 'e-bu'] }],
    degreeTable: { object: 'mspin', first: 0, column: 1 },
    basedOnly: true,
    note: 'line one\nline two\n',
  });
});

test('core schema scalars', () => {
  assert.deepStrictEqual(
    parseYaml('a: ~\nb: True\nc: 0x1F\nd: 1.5\ne: yes\nf: 2024-01-01\ng: 0\nh: -3\ni: "07"'),
    { a: null, b: true, c: 31, d: 1.5, e: 'yes', f: '2024-01-01', g: 0, h: -3, i: '07' });
  assert.equal(parseYaml(''), null);
  assert.equal(parseYaml('# comment only\n'), null);
});

test('rejections', () => {
  bad('a: 1\na: 2', /duplicated mapping key/);
  bad('a: &x 1\nb: *x', /anchors/);
  bad('a: &x [1]', /anchors/);
  bad('a: *x', /unidentified alias/);
  bad('a: !!binary aGk=', /unknown tag/);
  bad('a: !foo 1', /unknown tag|undeclared tag/);
  bad('<<: {a: 1}', /merge keys/);
  bad('[a, b]: 1', /collections cannot be used as mapping keys/);
  bad('? {x: 1}\n: 2', /collections cannot be used as mapping keys/);
  bad('a: 007', /leading zero/);
  bad('a: !!int 010', /leading zero/);
  bad('a: .nan', /non-finite/);
  bad('a: -.inf', /non-finite/);
  bad('a: 1\n---\nb: 2', /single document/);
  bad('a: b: c', /bad indentation/);
});

test('errors carry label, line, and column', () => {
  try {
    parseYaml('a: 1\nb:\n  c: 2\n  c: 3\n', 'content/p/r.md');
    assert.fail('should throw');
  } catch (e) {
    assert.ok(e instanceof YamlError);
    assert.equal(e.label, 'content/p/r.md');
    assert.equal(e.line, 4);
    assert.match(e.message, /^content\/p\/r\.md:4:\d+: duplicated mapping key\n/);
  }
  assert.throws(() => parseYaml(42, 'x'), TypeError);
  assert.throws(() => parseYaml('x'.repeat(1_000_001), 'big'), YamlError);
});
