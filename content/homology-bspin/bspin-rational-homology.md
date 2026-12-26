---
title: H_*(BSpin; Z[1/2])
kind: Homology
browse: homology
objects:
  - bspin
aliases:
  - H_*(BSpin; Z[1/2])
  - H_*(BSpin; Q)
  - rational homology of BSpin
  - homology of BSpin away from 2
  - H_*(BSpin; F_p) for odd p
  - BSpin Pontryagin ring away from 2
  - primitives in rational homology of BSpin
  - $H_*(B\mathrm{Spin};\Lambda)$ with $\tfrac12\in\Lambda$
  - primitive generators of the rational homology Hopf algebra of BSpin
related:
  - bspin-rational-cohomology
  - bspin-oriented-away-two
  - bspin-mod-two-homology
  - bspin-low-height-morava-k-homology
  - bsp-general-homology
  - bspin-integral-ring
names:
  - Ordinary BSpin homology away from 2
  - Rational homology of BSpin
  - map BSpin to BSO on homology after inverting two
  - name: homology coalgebra of finite rank BSpin with two inverted
    heading: Finite rank
index:
  - term: Whitney sum
    principal: true
  - Kronecker pairing
  - Pontryagin class
---

# Ordinary homology with $2$ invertible

## Result

Let $R$ be a commutative $\mathbb Z[1/2]$-algebra. In the basis dual to the Pontryagin monomials, write $\beta_i=(p_1^i)^\vee$, so $\beta_0=1$. With product induced by Whitney sum, the stable Hopf algebra is

$$
\begin{aligned}
H_*(B\mathrm{Spin};R)&=R[\beta_1,\beta_2,\ldots],\qquad |\beta_i|=4i,\\
\Delta \beta_i&=\sum_{a+b=i} \beta_a\otimes \beta_b .
\end{aligned}
$$ {.primary}

## Details

### Finite rank {.paragraph}

For $m\ge1$, the coalgebras for the diagonal are the graded $R$-duals

$$
\begin{aligned}
H_*(B\mathrm{Spin}(2m+1);R)&\cong R[p_1,\ldots,p_m]^\vee,\\
H_*(B\mathrm{Spin}(2m);R)&\cong R[p_1,\ldots,p_{m-1},e]^\vee .
\end{aligned}
$$

Here $|p_i|=4i$ and $|e|=2m$. For each monomial $M$ in either ring, the corresponding dual basis element satisfies $\Delta M^\vee=\sum_{UV=M} U^\vee\otimes V^\vee$. In even rank the kernel of stabilization is spanned by the duals of the monomials containing an odd power of $e$. In rank one there is only a copy of $R$ in degree zero.

### Explanation {.explanation}

Over $\mathbb Z[1/2]$ the [cohomology rings](#reference/cohomology-bspin?at=bspin-rational-cohomology) are free in each degree, so we can dualize degree by degree and extend scalars to $R$. In rank $2m$ the image of stable cohomology is $R[p_1,\ldots,p_{m-1},e^2]$ since $p_m=e^2$. Thus a homology class stabilizes to zero precisely when it pairs trivially with all monomials in which the exponent of $e$ is even.

For the stable product, identify the $R$-cohomology of $B\mathrm{Spin}$ with that of $B\mathrm{SO}$. On a single oriented two-plane the only possibly nonzero Pontryagin class of positive degree is $p_1=e^2$. Thus pairing with $\beta_i$ extracts the coefficient of $(e^2)^i$ on this plane. More generally, on a sum of $\ell$ planes with squared Euler classes $u_1,\ldots,u_\ell$, pairing with $\beta_{\lambda_1}\cdots \beta_{\lambda_\ell}$ extracts the coefficient of $u_1^{\lambda_1}\cdots u_\ell^{\lambda_\ell}$. Since the $p_i$ restrict to the elementary symmetric functions in the $u_j$, these products of the $\beta_i$ form the basis dual to the monomial symmetric functions as $\lambda$ varies over partitions.

### Example. Degree eight

On a sum of two planes with squared Euler classes $u,v$, the coefficient of $uv$ is $2$ in $p_1^2=(u+v)^2$ and $1$ in $p_2=uv$. Thus $\beta_1^2=2\beta_2+p_2^\vee$.

## Sources

- [H. Miller · Lectures on Algebraic Topology (2021)](https://math.mit.edu/~hrm/papers/lectures-905-906.pdf) — Lecture 74, Whitney sum formula after Definition 74.3, Lemma 74.4, and Theorem 74.5. The homology formulas follow by duality since the spin cover induces an isomorphism after inverting two.
