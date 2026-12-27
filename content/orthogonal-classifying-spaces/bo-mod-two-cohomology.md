---
title: H^*(BO(n); F_2) · Stiefel–Whitney classes
kind: Cohomology
browse: homology
objects:
  - bo
  - hf
  - bso
aliases:
  - H^*(BO(n); F_2)
  - H^*(BO(n); Z/2)
  - H^*(BO; F_2)
  - mod 2 cohomology of BO(n)
  - Stiefel-Whitney classes
  - Wu formula
  - $H^*(BO(n);\mathbb F_2)$ · Stiefel–Whitney classes
  - H^*(BSO(n); F_2)
  - H^*(BSO(n); Z/2)
  - H^*(BSO; F_2)
  - mod 2 cohomology of BSO(n)
  - Stiefel-Whitney classes of oriented bundles
  - $H^*(BSO(n);\mathbb F_2)$ · Oriented Stiefel–Whitney classes
  - H^*(BSO(n); F_2) · Oriented Stiefel–Whitney classes
related:
  - bo-mod-two-homology
  - bo-away-two-cohomology
  - bspin-mod-two-cohomology
  - boq-kn-cohomology
  - bso-mod-two-homology
  - so-group-mod-two-cohomology
family:
  space: bo
  theory: hf
  variance: Cohomology
  primes:
    - 2
  degrees: all
names:
  - SW classes on BO
  - SW classes on BSO
  - H^*(BO;F_2)
  - Stiefel–Whitney classes on BO
  - mod 2 cohomology of BO(n)
  - restriction of mod 2 Stiefel–Whitney classes to diagonal sign matrices
  - Whitney sum coproduct on mod 2 cohomology of BO
  - H^*(BSO;F_2)
  - Stiefel–Whitney classes on BSO
  - mod 2 cohomology of BSO(n)
  - kernel of restriction H^*(BO(n);F_2) to H^*(BSO(n);F_2)
index:
  - term: Whitney sum
    principal: true
  - splitting principle
  - first Stiefel–Whitney class
  - Whitney sum
---

# Mod $2$ cohomology rings

## Result

Write $w_i$ for the universal Stiefel–Whitney class in degree $i$. For $n\geq1$ we have

$$
\begin{aligned}
H^*(BO;\mathbb F_2)&=\mathbb F_2[w_1,w_2,\ldots],\\
H^*(BSO;\mathbb F_2)&=\mathbb F_2[w_2,w_3,\ldots],\\
H^*(BO(n);\mathbb F_2)&=\mathbb F_2[w_1,\ldots,w_n],\\
H^*(BSO(n);\mathbb F_2)&=\mathbb F_2[w_2,\ldots,w_n].
\end{aligned}
$$ {.primary}

Pullback along the orientation cover sets $w_1=0$, while restriction to rank $n$ sets $w_i=0$ for $i>n$. Neither map changes the remaining generators. In particular $H^*(BSO(1);\mathbb F_2)=\mathbb F_2$.

## Details

### Whitney sum {.paragraph}

With $w_0=1$, the Whitney sum formula in finite ranks reads

$$
\begin{aligned}
BO(a+b)&\xleftarrow{\ \oplus\ }BO(a)\times BO(b),\\
H^*(BO(a+b))&\xrightarrow{\ \oplus^*\ }H^*(BO(a))\otimes H^*(BO(b)),\\
w_k &\longmapsto \sum_{i+j=k} w_i\otimes w_j .
\end{aligned}
$$

The same formula holds for oriented bundles. Stably it gives the coproduct on $H^*(BO)$ and $H^*(BSO)$.

### Splitting into lines {.paragraph}

Let $\ell$ classify the sum of the $n$ tautological lines on $(\mathbb{RP}^\infty)^n$, and write $x_j$ for $w_1$ of the $j$th line. By the Whitney sum formula,

$$
\begin{aligned}
BO(n)&\xleftarrow{\ \ell\ }(\mathbb{RP}^{\infty})^n,\\
\mathbb F_2[w_1,\ldots,w_n]&\xrightarrow{\ \ell^*\ }\mathbb F_2[x_1,\ldots,x_n],\\
\sum_{i=0}^n w_i t^i&\longmapsto \prod_{j=1}^n(1+x_j t).
\end{aligned}
$$

Thus $\ell^*$ identifies $H^*(BO(n);\mathbb F_2)$ with the symmetric polynomials in $x_1,\ldots,x_n$ by sending $w_i$ to the $i$th elementary symmetric polynomial. The coefficients of individual monomials in these variables give the [pairing with products of line classes](#reference/homology-bo?at=bo-mod-two-homology).

### Underlying real bundles {.paragraph}

For the real bundle underlying a complex vector bundle $\eta$, the odd Stiefel–Whitney classes vanish and $w_{2i}(\eta_{\mathbb R})$ is the reduction of $c_i(\eta)$ mod $2$.

### Explanation {.explanation}

Since the elementary symmetric polynomials are algebraically independent, so are $w_1,\ldots,w_n$. Their monomials of degree $d$ correspond to partitions of $d$ with parts at most $n$, or equivalently, by transposition, to partitions of $d$ with at most $n$ parts. These last partitions index the $d$-dimensional Schubert cells of $BO(n)$, so there are already enough independent monomials to span $H^d(BO(n);\mathbb F_2)$.

The orientation cover $BSO(n)\to BO(n)$ is the sphere bundle of the determinant line. Since multiplication by $w_1$ is injective, the Gysin sequence identifies $H^*(BSO(n);\mathbb F_2)$ with the quotient by $(w_1)$. In each degree both rings stabilize as $n$ increases.

## Sources

- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — §7, Theorem 7.1 and Lemma 7.2, including the restriction to lines.
- [Miller · Algebraic Topology II (2020)](https://ocw.mit.edu/courses/18-906-algebraic-topology-ii-spring-2020/e8a061a73ca1a451df8809c7a7fbc846_MIT18_906S20_notes.pdf) — Lecture 36, Proposition 36.1 and the orientation cover argument on pp. 134–135.
- [Brown · The cohomology of $BSO_n$ and $BO_n$ with integer coefficients (1982)](https://doi.org/10.1090/S0002-9939-1982-0652459-1) — Theorems 1.2–1.4, including Whitney sum and realification.
