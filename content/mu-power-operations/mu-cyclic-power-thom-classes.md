---
kind: Power operations
objects:
  - mu
  - bu
  - bcp
aliases:
  - power operation on u_m
  - P(u_m) MU
  - cyclic power of the Thom class MU(m)
  - Quillen power operation Landweber-Novikov
  - tom Dieck power operation Landweber-Novikov
  - total power operation MU Thom class
  - Peterson Formal Geometry and Bordism Operations power operation
  - Quillen Proposition 3.17
  - The cyclic power of the universal Thom class
  - MU · Cyclic power of the universal Thom classes
related:
  - mu-cyclic-power
  - mu-dyer-lashof
  - mu-landweber-novikov-operations
names:
  - $P_{C_n}(\bar u_m)$ in Landweber–Novikov operations
  - Landweber–Novikov expansion of the Thom class power operation
  - cyclic powers of MU Thom classes
index:
  - term: Thom class
    principal: true
  - H-infinity structure on complex bordism
  - Euler class
  - monomial symmetric functions
  - Landweber–Novikov operations
  - Cartan formula
title: Thom classes and suspension
---

# Thom classes and suspension

## Result

Write the [cyclic power of the universal coordinate](#reference/mu-power-operations?at=mu-cyclic-power) as $P_{C_n}(x)=xQ(x)$, where
$$
Q(x)=\prod_{j=1}^{n-1}\bigl(x+_{\mathrm{MU}}[j]_F(z)\bigr)
=w+\sum_{k\ge1}a_k x^k.
$$
For a complex vector bundle $V$ with Chern roots $x_1,\ldots,x_r$, the Thom class $u_V$ satisfies
$$
P_{C_n}(u_V)=u_V\prod_{i=1}^r Q(x_i)
\in\widetilde{\mathrm{MU}}^{2nr}((BC_n)_+\wedge\operatorname{Th}(V)).
$$ {.primary}

## Details

### Explanation {.explanation}

The diagonal includes $V$ as the summand for the trivial character. Pulling back the Thom class along this inclusion gives $u_V$ times the top Chern class of the complementary summand $\bigoplus_{j=1}^{n-1} V\otimes\eta^{\otimes j}$.

### Suspension {.paragraph}

For the trivial bundle of rank $m$ all the roots vanish. Thus for $m\ge 0$ and $f\in\mathrm{MU}^{2q}(X)$,
$$
P_{C_n}(\sigma^{2m}f)=w^m\sigma^{2m}P_{C_n}(f),
\qquad w=\prod_{j=1}^{n-1}[j]_F(z).
$$

### Landweber–Novikov operations {.paragraph}

If the partition $\lambda$ has $\lambda_k$ parts of size $k$, write $\ell(\lambda)=\sum_k\lambda_k$ and $a^\lambda=\prod_k a_k^{\lambda_k}$. The Landweber–Novikov operation $s_\lambda$ takes $u_V$ to $u_V$ times the monomial symmetric function of type $\lambda$ in the Chern roots. Thus
$$
P_{C_n}(u_V)=\sum_{\ell(\lambda)\le r}
w^{r-\ell(\lambda)}a^\lambda s_\lambda(u_V).
$$ {.computation}

For the universal bundle on $BU(r)$ the sum converges in the skeletal topology.

### Explanation {.explanation}

Choosing $a_k x_i^k$ for $\lambda_k$ of the roots leaves $r-\ell(\lambda)$ factors of $w$. Summing over the distinct assignments of exponents gives the monomial symmetric function. Only finitely many weights $\sum_k k\lambda_k$ contribute on each skeleton.

## Sources

- [Peterson · Formal Geometry and Bordism Operations (2018)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf#page=121) — Definitions 2.5.1–2.5.4, Corollary 2.5.7, and Lemma 2.5.8.
- [Lawson · Secondary power operations and the Brown–Peterson spectrum at the prime 2 (2018)](https://annals.math.princeton.edu/wp-content/uploads/annals-v188-n2-p03-p.pdf#page=39) — Proposition 4.1.2 and Theorem 4.1.3.
