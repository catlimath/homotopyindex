---
kind: Power operations
objects:
  - mu
  - bcp
index:
  - transfer ideal
names:
  - Sum formula for the cyclic power operation on MU
  - Additivity modulo the transfer in complex cobordism
title: Addition at prime order
---

# Addition at prime order

## Result

For $p$ prime and $a,b\in\mathrm{MU}^{2q}(X)$,
$$
P_{C_p}(a+b)=P_{C_p}(a)+P_{C_p}(b)
+\langle p\rangle_F(z)\sum_{i=1}^{p-1}\frac{\binom pi}{p}a^i b^{p-i}.
$$ {.primary}

In particular, $P_{C_p}$ is additive modulo the transfer
$$
\operatorname{tr}_1^{C_p}(1)=\langle p\rangle_F(z),
\qquad \langle p\rangle_F(t)=\frac{[p]_F(t)}{t},
$$
where $z=c_1^{\mathrm{MU}}(\eta)$ for the standard character $\eta$ of $C_p$.

## Details

### Explanation {.explanation}

The $\binom pi$ mixed terms with $i$ copies of $a$ form free $C_p$-orbits. Each orbit contributes the transfer of $a^i b^{p-i}$, which is $a^i b^{p-i}\operatorname{tr}_1^{C_p}(1)$ by the projection formula.

### Example. Direct sum and tensor product

Write $x=c_1^{\mathrm{MU}}(L)$ and $y=c_1^{\mathrm{MU}}(M)$ for line bundles $L$ and $M$. Since $c_1^{\mathrm{MU}}(L\oplus M)=x+y$,
$$
P_{C_2}(x+y)=x(x+_{\mathrm{MU}}z)+y(y+_{\mathrm{MU}}z)
+\langle 2\rangle_F(z)xy.
$$
For $L\otimes M$ we substitute $x+_{\mathrm{MU}}y$ for $x$ in the [coordinate formula](#reference/mu-power-operations?at=mu-cyclic-power).

## Sources

- [Bruner, May, McClure, and Steinberger · $H_\infty$ ring spectra and their applications (1986)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BMMS.pdf#page=261) — McClure, Chapter VIII, Proposition 1.4(iv), p. 253, for addition in equal degrees.
- [Peterson · Formal Geometry and Bordism Operations (2018)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf#page=109) — Lemmas 2.4.8–2.4.9 and Corollary 2.4.10. The displayed correction follows by counting cyclic orbits in the transfer formula.
- [Quillen · Elementary proofs of some results of cobordism theory using Steenrod operations (1971)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenElem.pdf#page=15) — Proposition 4.2 for the transfer.
