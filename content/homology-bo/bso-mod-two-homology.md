---
kind: Homology
objects:
  - bso
  - bo
  - hf
aliases:
  - H_*(BSO; F_2)
  - H_*(BSO(n); Z/2)
  - mod 2 homology of BSO(n)
  - BSO to BO on mod 2 homology
  - $H_*(BSO;\mathbb F_2)$ and $H_*(BSO(n);\mathbb F_2)$
related:
  - bo-mod-two-cohomology
  - bo-mod-two-homology
  - bspin-mod-two-homology
family:
  space: bso
  theory: hf
  variance: Homology
  primes:
    - 2
  degrees: all
arrows:
  - from: bso
    to: bo
    role: named
names:
  - mod 2 homology coalgebra of BSO(n)
  - mod 2 homology of BSO
  - mod two homology pushforward from BSO(n) to BO(n)
  - H_*(BSO;F_2)
  - H_*(BSO(n);F_2)
index:
  - term: Whitney sum
    principal: true
  - Stiefel–Whitney class
  - coproduct
title: Mod $2$ homology of $BSO$ and $BSO(n)$
---

# Mod $2$ homology of $BSO$ and $BSO(n)$

## Result

In mod $2$ homology, forgetting orientation embeds $H_*(BSO)$ in $H_*(BO)$. A polynomial in the [line basis](#reference/homology-bo?at=bo-mod-two-homology) lies in the image precisely when it is annihilated by $D=w_1\cap(-)$, the derivation given by $Db_i=b_{i-1}$ for $i\geq1$ and $b_0=1$. For $n\geq1$ we have

$$
\begin{aligned}
H_*(BSO)&=\ker D=\mathbb F_2[z_2,z_3,\ldots],\qquad |z_d|=d,\\
H_*(BSO(n))&=(\ker D)\cap H_*(BO(n)).
\end{aligned}
$$ {.primary}

A class in $\ker D$ comes from $BSO(n)$ if and only if each monomial in its expansion in the $b_i$ has at most $n$ factors. A basis of $H_*(BSO(n))$ is dual to the monomials in $w_2,\ldots,w_n$. The diagonal and Whitney products are the restrictions of those on $BO$, with ranks adding under block sum.

## Details

### Polynomial generators inside $H_*(BO)$ {.paragraph}

In terms of the series $B(t)=\sum_{i\geq0}b_i t^i$, Rodrigues’s generators in degrees $d\geq2$ are

$$
z_d=\begin{cases}
b_{d/2}^2 & d\text{ a power of }2,\\
[x^j y^{d-j}]\,B(x)B(y)B(x+y) & \text{otherwise},
\end{cases}
$$

where $j$ is the largest power of $2$ dividing $d$. In the second case $z_d$ agrees with $b_d$ modulo decomposables in $H_*(BO)$.

### Explanation {.explanation}

In cohomology, restriction to oriented bundles is the quotient by $(w_1)$. Dually, a homology class comes from $BSO$ or $BSO(n)$ if and only if it pairs trivially with every multiple of $w_1$, or equivalently if $w_1\cap(-)$ kills it. On a line this cap product lowers the index by one, and since $w_1$ is additive under Whitney sum it acts as a derivation on products.

To obtain $z_d$, take the two tautological lines $L,M$ on $\mathbb{RP}^j\times\mathbb{RP}^{d-j}$ and form the oriented bundle $L\oplus M\oplus(L\otimes M)$. If the first two lines have first Stiefel–Whitney classes $x,y$, the third has class $x+y$, which accounts for the factor $B(x+y)$. When $j=d$, the coefficient reduces to $[x^d]B(x)^2=b_{d/2}^2$.

When $j<d$, only $B(x+y)$ can contribute a linear term $b_d$ to this coefficient. Its multiplicity is $\binom dj=1$ mod $2$, since $(1+t)^d=(1+t^j)^{d/j}$ in characteristic $2$ and $d/j$ is odd. All other terms are products of classes of lower degree. Thus replacing $b_d$ by $z_d$ whenever $d$ is not a power of $2$ is a triangular change of variables. The other generators are the squares of the remaining variables $b_1,b_2,b_4,\ldots$, so the $z_d$ are algebraically independent. They generate all of $\ker D$ since the resulting polynomial algebra has the same dimension in each degree as the dual of $\mathbb F_2[w_2,w_3,\ldots]$.

### Example. First occurrences of oriented classes

$$
z_2=b_1^2,\qquad z_3=b_3+b_1 b_2+b_1^3,\qquad z_4=b_2^2.
$$

Both $z_2$ and $z_4$ come from $BSO(2)$, while the term $b_1^3$ in $z_3$ requires rank $3$. Although $z_2^2$ has the same degree as $z_4$, its expansion $b_1^4$ requires rank $4$.

## Sources

- [Rodrigues · The mod 2 homology of $BSO$ (1999)](https://doi.org/10.1090/S0002-9939-99-05216-8) — §§1–2, pp. 1209–1210, for the oriented triple and polynomial generators. Coefficient extraction expresses the same classes in the line basis.
- [Brown · The cohomology of $BSO_n$ and $BO_n$ with integer coefficients (1982)](https://doi.org/10.1090/S0002-9939-1982-0652459-1) — Theorems 1.2–1.3, whose dual gives the finite-rank kernel description.
