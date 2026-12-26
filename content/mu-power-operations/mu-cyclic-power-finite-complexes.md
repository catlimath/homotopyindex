---
kind: Power operations
objects:
  - mu
  - bcp
  - cp
related:
  - mu-cyclic-power-thom-classes
  - mu-landweber-novikov-operations
names:
  - MU power operations on finite complexes
  - Quillen formula for cyclic powers in complex cobordism
  - Cyclic power of the bordism class of CP^1 in the MU Thom class formula
  - P(CP^1) in MU
index:
  - Landweber–Novikov operations
  - total power operation
aliases:
  - Cyclic powers on finite complexes
title: Quillen’s formula on finite complexes
---

# Quillen’s formula on finite complexes

## Result

Let $f\in\mathrm{MU}^{2q}(X)$ for a finite complex $X$ and $q\in\mathbb Z$. In the notation of the [Thom class formula](#reference/mu-power-operations?at=mu-cyclic-power-thom-classes),
$$
w^m P_{C_n}(f)=
\sum_{\ell(\lambda)\le m+q}
w^{m+q-\ell(\lambda)}a^\lambda s_\lambda(f)
$$ {.primary}
for all sufficiently large $m$. In general we cannot cancel $w^m$, since $w$ annihilates the transfer of $1$ from the trivial subgroup.

## Details

### Explanation {.explanation}

Any $m$ for which $\sigma^{2m}f$ is pulled back from the universal Thom class of rank $m+q$ suffices. Pulling back its expansion to $\Sigma^{2m}X_+$ gives the formula, since the $s_\lambda$ commute with suspension and $P_{C_n}$ acquires a factor of $w^m$.

### Example. The projective line

For $b=[\mathbb{CP}^1]$, we can take $m=3$. Since [$s_{(1)}b=-2$](#reference/complex-bordism-cooperations?at=mu-landweber-novikov-operations) and all higher operations vanish,
$$
w^3P_{C_n}(b)=w^2b-2w a_1.
$$

### After inverting $w$ {.paragraph}

Quillen’s formula simplifies to
$$
w^{-q}P_{C_n}(f)=\sum_\lambda
\left(\prod_{k\ge1}(a_k/w)^{\lambda_k}\right)s_\lambda(f).
$$
Here $w=0$ if $n$ has two distinct prime factors, so the localization vanishes in this case.

### Explanation {.explanation}

Factor $n=ab$ with $a,b>1$ coprime. The product $[a]_F(z)[b]_F(z)$ occurs in $w$. It is killed by both $\langle a\rangle_F([b]_F(z))$ and $\langle b\rangle_F([a]_F(z))$, since $[n]_F(z)=0$ and $\langle k\rangle_F(t)=[k]_F(t)/t$. The constant terms are $a$ and $b$, so an integral linear combination of the two series has constant term $1$ and is a unit. Hence the product vanishes.

## Sources

- [Quillen · Elementary proofs of some results of cobordism theory using Steenrod operations (1971)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenElem.pdf#page=15) — Proposition 3.12, (3.13), (3.15)–(3.18), and Proposition 4.2. Quillen takes the input in degree $-2q$. The vanishing of $w$ for orders divisible by two distinct primes is a deduction from (3.15) and (4.1).
- [Peterson · Formal Geometry and Bordism Operations (2018)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf#page=123) — Definitions 2.5.1–2.5.2 and 2.5.4, Corollary 2.5.7 through Theorem 2.5.9, and the discussion following the theorem.
- [Johnson and Noel · For complex orientations preserving power operations, $p$-typicality is atypical (2010)](https://www.nullplug.org/publications/H-infty-BP.pdf#page=13) — (5.18) for the operation on the projective line.
