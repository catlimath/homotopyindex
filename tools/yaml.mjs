// tools/yaml.mjs: safe YAML reading for project content files.
//
//   import { parseYaml, YamlError } from './tools/yaml.mjs';
//   const data = parseYaml(text, 'content/complex-bordism/mu-coefficients.md');
//
// A thin wrapper around the vendored js-yaml 4.1.1 (tools/vendor/js-yaml/;
// provenance in tools/vendor/js-yaml/PROVENANCE, MIT licence in LICENSE).
// Nothing is fetched or evaluated at build or run time.
//
// Behaviour:
//   - One document, YAML 1.2 core schema: plain scalars resolve to null, booleans
//     (true/True/TRUE...), integers (incl. 0x/0o), floats, else strings. yes/no/
//     on/off and dates stay strings. No JS-specific or binary types exist in this
//     schema; unknown tags (!foo, !!binary, ...) are errors. Explicit core tags
//     such as !!str are allowed and harmless.
//   - Rejected: anchors and aliases (so no shared references or cycles), merge
//     keys (<<), duplicate keys, collection keys ([a]: x, ? {a: 1}), integers
//     with a leading zero (007 is octal in YAML 1.1 but 7 in 1.2), .inf/.nan,
//     and inputs over MAX_LENGTH characters.
//   - An empty document gives null.
//   - Errors are YamlError: message `<label>:<line>:<column>: <reason>` followed
//     by js-yaml's source snippet; fields label, line, column (1-based), reason.

import yaml from './vendor/js-yaml/js-yaml.mjs';

export const MAX_LENGTH = 1_000_000;

export class YamlError extends Error {
  constructor(label, line, column, reason, snippet = '') {
    super(`${label}:${line}:${column}: ${reason}${snippet ? `\n${snippet}` : ''}`);
    this.name = 'YamlError';
    Object.assign(this, { label, line, column, reason });
  }
}

export function parseYaml(text, label = '<yaml>') {
  if (typeof text !== 'string') throw new TypeError(`parseYaml(${label}): expected a string`);
  if (text.length > MAX_LENGTH) {
    throw new YamlError(label, 1, 1, `input longer than ${MAX_LENGTH} characters`);
  }
  // js-yaml reports each node to `listener` when it opens and closes; use that
  // to see the node's source text, which the loaded value no longer carries.
  const opens = [];
  const reject = (state, reason) => {
    throw new YamlError(label, state.line + 1, state.position - state.lineStart + 1, reason);
  };
  const listener = (event, state) => {
    if (event === 'open') return void opens.push(state.position);
    const source = text.slice(opens.pop(), state.position).trim();
    for (const _ in state.anchorMap) reject(state, 'anchors and aliases (&, *) are not supported');
    const token = source.split(/\s+/).pop(); // drops any tag or comment before it
    if (state.kind === 'scalar' && typeof state.result === 'number') {
      if (!Number.isFinite(state.result)) reject(state, `non-finite number ${token}`);
      if (/^[-+]?0[0-9]/.test(token)) {
        reject(state, `number with a leading zero (${token}) is ambiguous; quote it or drop the zero`);
      }
    }
    // A node directly followed by ':' is a mapping key.
    if (/^\s*:(\s|$|[,\]}])/.test(text.slice(state.position))) {
      if (state.kind === 'mapping' || state.kind === 'sequence') {
        reject(state, 'collections cannot be used as mapping keys');
      }
      if (state.result === '<<' && token === '<<') reject(state, 'merge keys (<<) are not supported');
    }
  };
  let value;
  try {
    value = yaml.load(text, { schema: yaml.CORE_SCHEMA, filename: label, listener });
  } catch (e) {
    if (!(e instanceof yaml.YAMLException)) throw e;
    const m = e.mark || { line: 0, column: 0, snippet: '' };
    throw new YamlError(label, m.line + 1, m.column + 1, e.reason, m.snippet);
  }
  return value === undefined ? null : value; // empty document
}
