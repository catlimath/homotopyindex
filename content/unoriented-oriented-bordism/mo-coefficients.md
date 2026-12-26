---
kind: Coefficients
objects:
  - mo
aliases:
  - MO_*
  - π_* MO
  - unoriented bordism ring
  - unoriented cobordism ring
  - Thom unoriented bordism
  - Dold manifolds generators
  - real projective spaces bordism
  - The unoriented bordism ring $\pi_*\mathrm{MO}$
  - MO · Unoriented bordism ring
names:
  - Ω_n^{O}
  - Ω^{O}_n
  - unoriented cobordism
  - MO coefficient ring
  - polynomial generators for unoriented cobordism
  - unoriented bordism
  - Dold manifolds representing polynomial generators of unoriented bordism
  - generating function for ranks of unoriented bordism groups
index:
  - Stiefel–Whitney numbers
  - Dold manifold
  - indecomposables
  - Newton polynomials
crossReferenceTitle: Unoriented and oriented bordism · $\mathrm{MO}_*$ and $\mathrm{MSO}_*$ · Unoriented bordism
degreeTable:
  object: mo
  first: 0
  column: 1
title: Unoriented bordism
---

# Unoriented bordism

## Result

Thom’s calculation of unoriented bordism gives

$$
MO_*=\Omega_*^O\cong
\mathbb F_2[X_2,X_4,X_5,X_6,X_8,\ldots],
$$ {.primary}

with one polynomial generator $X_i$ in each positive real dimension $i$ for which $i+1$ is not a power of two.

The Stiefel–Whitney numbers determine the bordism class of a closed $i$-manifold $M$. In the dimensions above, $M$ represents a polynomial generator precisely when

$$
s_i(w)[M]=1\in\mathbb F_2.
$$

Here $s_i(w)$ is the $i$th power sum in the formal degree-one roots of $w(TM)$.

## Table

Unoriented bordism through dimension twelve.

Data: [mo-coefficients.csv](mo-coefficients.csv)

## Details

### Manifold generators {.paragraph}

In every positive even dimension we can take $X_{2k}=[\mathbb{RP}^{2k}]$. In odd dimension $i$ with $i+1=2^r(2s+1)$ and $r,s\ge 1$, we can take the class of a Dold manifold,

$$
\begin{aligned}
X_i&=[P(2^r-1,2^rs)],\\
P(m,n)&=(S^m\times\mathbb{CP}^n)/C_2,
\end{aligned}
$$

where the involution acts by the antipodal map on the sphere and by complex conjugation on projective space.

### Explanation {.explanation}

Since power sums are additive under direct sum of bundles, the top power sum of a product of positive-dimensional manifolds vanishes. On $\mathbb{RP}^{2k}$ the tangent bundle plus a trivial line is a sum of $2k+1$ copies of the tautological line, so $s_{2k}(w)[\mathbb{RP}^{2k}]=1$.

### Example. Degree seven

Since $7+1=2^3$, there is no polynomial generator in degree seven. The only partition of seven into degrees of generators is $5+2$, so

$$
MO_7=\mathbb F_2\{[P(1,2)\times\mathbb{RP}^2]\}.
$$

### The universal $2$-torsion formal group law {.paragraph}

For real line bundles $L$ and $L'$, the canonical $MO$-Euler class in degree one satisfies

$$
\begin{gathered}
e(L\otimes L')=e(L)+_F e(L'),\\
t+_F t=0.
\end{gathered}
$$

By Quillen’s theorem, $MO_*$ is the universal coefficient ring for one-dimensional commutative formal group laws with $t+_F t=0$. The coefficient of $x^iy^j$ in $x+_F y$ lies in $MO_{i+j-1}$.

### Explanation {.explanation}

The identity $t+_F t=0$ holds because every real line bundle has trivial tensor square. Its linear term forces the coefficient ring to have characteristic two, but in characteristic two the higher terms need not vanish. For instance, the multiplicative law $x+_F y=x+y+xy$ over $\mathbb F_2$ has $t+_F t=t^2$.

## Sources

- [Thom · Quelques propriétés globales des variétés différentiables (1954)](https://people.math.harvard.edu/~dafr/M392C-2012/Readings/Thom.pdf) — Theorem IV.10, Corollary IV.11, Theorem IV.12, and the examples following it.
- [Wall · Determination of the Cobordism Ring (1960)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/cobord.pdf#page=1) — p. 293 and §§3–4, including the Dold generators preceding Lemma 6.
- [Quillen · On the formal group laws of unoriented and complex cobordism theory (1969)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf) — equation (6) and Theorem 3.
