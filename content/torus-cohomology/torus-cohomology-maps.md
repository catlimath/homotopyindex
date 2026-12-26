---
kind: Cohomology
objects:
  - torus
  - sphere
names:
  - Cohomology of a torus homomorphism
  - Characters of a torus in generalized cohomology
  - power maps on cohomology of tori
  - pullback by an integer matrix on torus cohomology
title: Pullback along a homomorphism of tori
---

# Pullback along a homomorphism of tori

## Result

Let $A=(a_{ji})$ be an integer $m\times r$ matrix and $f_A\colon T^r\to T^m$ the homomorphism with $j$th coordinate $\prod_i z_i^{a_{ji}}$. For a homotopy commutative ring spectrum $E$, write $x_i$ and $x'_j$ for the [coordinate classes](#reference/torus-cohomology?at=torus-cup-ring-and-power-maps) of the source and target.

If $E$ is complex-oriented, or more generally if the image $\eta_E\in E^{-1}$ of the stable Hopf map vanishes, then $f_A^*x'_j=\sum_i a_{ji}x_i$. On products we have

$$
f_A^*(x'_J)=\sum_{|I|=|J|}\det(A_{J,I})\,x_I,
$$

where $A_{J,I}$ has rows $J$ and columns $I$. Under the identification of $H^1(T^r;\mathbb Z)$ with the character lattice, the $x_i$ are the coordinate projections and pullback has matrix $A^{\mathsf T}$.

For general $E$, put $u+_\eta v=u+v+\eta_Euv$. The map of $E^*$-algebras is

$$
\begin{aligned}
f_A\colon T^r&\longrightarrow T^m\\
f_A^*\colon E^*(T^m)&\longrightarrow E^*(T^r)\\
x'_j&\longmapsto a_{j1}x_1+_\eta\cdots+_\eta a_{jr}x_r.
\end{aligned}
$$ {.primary}

## Details

### Explanation {.explanation}

A power map $z\mapsto z^a$ on the circle has degree $a$, so it pulls the suspended unit $x$ back to $ax$. By the coproduct formula, if two characters pull $x$ back to $u$ and $v$, their product pulls $x$ back to $u+_\eta v$. Applying this to the characters in the $j$th row gives the formula for $x'_j$. When $\eta_E=0$, expanding the product of the linear forms indexed by $J$ and reordering the $x_i$ gives the signs in the determinant.

### Example. A character of the two-torus

For $\chi(z,w)=z^a w^b$ and $x$ the suspended unit on $S^1$,

$$
\chi^*x=ax_1+bx_2+ab\,\eta_E x_1x_2.
$$

In stable cohomotopy the last term is nonzero precisely when both exponents are odd.

## Sources

- [Carlsson, Douglas, and Dundas · Higher topological cyclic homology and the Segal conjecture for tori (2011)](https://arxiv.org/pdf/0803.2745#page=12) — §3.2. The pullback formula follows from Lemma 3.1 and the circle power maps. Compare Remark 3.2 for matrices over $\mathbb Z_p$ acting on $p$-adic tori.
