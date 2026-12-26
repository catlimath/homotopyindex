// Verify the authored mod-2 BP<n> homology rank table using the operations side:
// count admissible Sq words in A and divide its Hilbert series by that of E(n).
// This does not enumerate monomials in the homology generators used to make the table.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCsv } from './csv.mjs';

const url = new URL('../content/bp-truncated-homology/bp-truncated-homology-ring.csv', import.meta.url);
const [header, ...rows] = readCsv(readFileSync(url, 'utf8'), url.pathname);
assert.equal(header.length, 5);
assert.match(header[1], /n=0/);
assert.match(header[2], /n=1/);
assert.match(header[3], /langle2/);
assert.equal(header[4], '$\\mathrm{BP}$');
assert(rows.length > 0);
const last = rows.length - 1;
const words = Array(last + 1).fill(0n);
function prepend(degree, minimum) {
  words[degree]++;
  for (let i = minimum; degree + i <= last; i++) prepend(degree + i, 2 * i);
}
prepend(0, 1); // Include the empty word.

let checks = 0;
for (const [col, n] of [0, 1, 2, Infinity].entries()) {
  const quotient = words.slice();
  for (let i = 0; i <= n; i++) {
    const degree = 2 ** (i + 1) - 1; // |Q_i|
    if (degree > last) break;
    // Coefficients after dividing by (1 + t^degree), in increasing order.
    for (let d = degree; d <= last; d++) quotient[d] -= quotient[d - degree];
  }
  rows.forEach((row, d) => {
    assert.equal(row[0], `$${d}$`, `table row ${d}`);
    assert.equal(row[col + 1], `$${quotient[d]}$`, `H_${d}(BP<${n}>)`);
    checks++;
  });
}
console.log(`Checked all ${checks} BP homology dimensions against admissible Steenrod words and A//E(n).`);
