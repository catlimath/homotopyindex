---
title: H^*(BSpin; Z[1/2]) · Pontryagin classes
kind: Cohomology
browse: homology
objects:
  - bspin
aliases:
  - H^*(BSpin; Z[1/2])
  - H^*(BSpin; Q)
  - rational cohomology of BSpin
  - cohomology of BSpin away from 2
  - H^*(BSpin; F_p) for odd p
  - cohomology of BSpin(n) away from 2
  - Pontryagin classes of spin bundles
  - $H^*(B\mathrm{Spin};\Lambda)$ with $\tfrac12\in\Lambda$ · Pontryagin classes
  - Pontryagin and Euler classes of BSpin restricted to the maximal torus away from 2
  - Pontryagin power sum primitives in rational cohomology of BSpin
related:
  - bspin-rational-homology
  - bspin-mod-two-cohomology
  - bspin-integral-cohomology
  - bspin-oriented-away-two
  - bsp-general-cohomology
  - bspin-finite-homology
names:
  - odd prime cohomology of BSpin(n)
  - ordinary cohomology of BSpin away from 2
  - rational cohomology of BSpin
  - odd and even rank BSpin cohomology rings with 2 inverted
  - spin covering pullback from BSO to BSpin in ordinary cohomology away from 2
index:
  - term: Pontryagin class
    principal: true
  - term: Whitney sum
    principal: true
  - Euler class
---

# Ordinary cohomology with $2$ invertible

## Result

Let $R$ be a commutative $\mathbb Z[1/2]$-algebra. Forgetting the spin structure induces an isomorphism on $R$-cohomology. For $m\ge1$ we therefore have the usual presentations for oriented bundles.

$$
\begin{aligned}
H^*(B\mathrm{Spin};R)&=R[p_1,p_2,\ldots],\\
H^*(B\mathrm{Spin}(2m+1);R)&=R[p_1,\ldots,p_m],\\
H^*(B\mathrm{Spin}(2m);R)&=R[p_1,\ldots,p_{m-1},e].
\end{aligned}
$$ {.primary}

Here $p_i=(-1)^ic_{2i}(V\otimes\mathbb C)$ is the Pontryagin class of the universal vector bundle $V$ in degree $4i$. In ranks $2m$ and $2m+1$ all $p_i$ with $i>m$ vanish, and in rank $2m$ we have $p_m=e^2$ for the Euler class $e=e(V)$ of degree $2m$. In rank one the ring is just $R$ in degree zero.

## Details

### Explanation {.explanation}

The map to the corresponding oriented classifying space has fibre $BC_2$, whose positive-degree cohomology vanishes over $R$. Thus pullback is a ring isomorphism and preserves the relation $p_m=e^2$ in even rank.

### Example. Stabilization in even rank

Since $p_m$ restricts to $e^2$, the image of stable cohomology in rank $2m$ is $R[p_1,\ldots,p_{m-1},e^2]$. Multiplication by $e$ shifts this image up by $2m$ degrees and gives exactly the terms with odd Euler exponent.

## Sources

- [H. Miller · Lectures on Algebraic Topology (2021)](https://math.mit.edu/~hrm/papers/lectures-905-906.pdf) — Definition 74.3, Lemma 74.4, and Theorem 74.5 for oriented bundles. The spin formulas follow by the fibre argument.
