---
kind: Homology
objects:
  - torus
  - sphere
names:
  - Pushforward along a homomorphism of tori
  - Homology of a torus homomorphism
  - pushforward by an integer matrix on torus homology
title: Maps induced by homomorphisms
---

# Maps induced by homomorphisms

## Result

Let $A=(a_{ji})$ be an integer $m\times r$ matrix and $f_A\colon T^r\to T^m$ the homomorphism with $j$th coordinate $\prod_i z_i^{a_{ji}}$. For any homotopy commutative ring spectrum $E$, the induced map of Pontryagin algebras is given on the [coordinate circle generators](#reference/torus-homology-cohomology?at=torus-pontryagin-ring) by

$$
\begin{aligned}
f_A\colon T^r&\longrightarrow T^m\\
(f_A)_*\colon E_*(T^r)&\longrightarrow E_*(T^m)\\
s_i&\longmapsto\sum_{j=1}^m a_{ji}s'_j.
\end{aligned}
$$ {.primary}

For complex-oriented $E$, or more generally when the image $\eta_E\in E_1$ of the stable Hopf map vanishes, we have

$$
(f_A)_*(s_I)=\sum_{|J|=|I|}\det(A_{J,I})\,s'_J,
$$

where $A_{J,I}$ has rows $J$ and columns $I$. When $\eta_E\ne 0$, multiply the images of the $s_i$ in order, using $(s'_j)^2=\eta_Es'_j$ for repeated factors.

In integral homology $H_1(T^r;\mathbb Z)$ is the cocharacter lattice, with basis the coordinate inclusions.

## Details

### Explanation {.explanation}

On the $i$th circle, $f_A$ is the diagonal $S^1\to (S^1)^m$ followed by the power maps of degrees $a_{1i},\ldots,a_{mi}$. Since the circle class is primitive, its image under the diagonal is the sum of the coordinate classes. Applying the power maps gives the $i$th column of $A$. When $\eta_E=0$, only products of distinct generators survive, and reordering them gives the signs in the determinant.

### Example. An endomorphism of the two-torus

For $f_A(z,w)=(z^aw^b,z^cw^d)$ we have

$$
\begin{aligned}
(f_A)_*(s_1s_2)&=(as_1+cs_2)(bs_1+ds_2)\\
&=(ad-bc)s_1s_2+\eta_E(ab\,s_1+cd\,s_2).
\end{aligned}
$$

In particular, $(z,w)\mapsto(zw,1)$ sends $s_1s_2$ to $\eta_Es_1$ even though the determinant vanishes.

## Sources

- [Carlsson, Douglas, and Dundas · Higher topological cyclic homology and the Segal conjecture for tori (2011)](https://arxiv.org/pdf/0803.2745#page=12) — §3.2. The formula follows from the primitive diagonal, the circle power maps, and the multiplication in Lemma 3.1. Compare the matrix for a two-dimensional $p$-adic torus in Remark 3.2.
