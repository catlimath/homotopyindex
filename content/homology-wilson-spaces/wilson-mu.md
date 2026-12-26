---
kind: Homology
objects:
  - wilson-spaces
  - mu
related:
  - mu-hopf-ring
  - mu-coefficients
  - wilson-atomic
names:
  - W_2i
  - W_{2i} of MU
  - Hahn Raksit Wilson spaces
  - even ring homology of MU Wilson spaces
aliases:
  - The even spaces $W_{2i}$ of $\mathrm{MU}$
title: Polynomial generators for the spaces of $\mathrm{MU}$
---

# Polynomial generators for the spaces of $\mathrm{MU}$

## Result

Write $W_{2k}=\Omega^\infty\Sigma^{2k}\mathrm{MU}$. For $k>0$ and $E$ a complex-oriented, homotopy commutative ring spectrum, the Pontryagin algebra of $W_{2k}$ under infinite loop addition is
$$
E_*(W_{2k})\cong E_*[z_\lambda\mid \lambda\text{ a partition}],
\qquad |z_\lambda|=2k+2|\lambda|,
$$ {.primary}
where $|\lambda|$ is the sum of the parts of $\lambda$. We can take $z_\varnothing$ to be the image of the bottom cell $S^{2k}\to W_{2k}$ representing $1\in\pi_0\mathrm{MU}$. In general the partitions tell us how many generators to take in each degree, but the generators need not be spherical.

## Details

### Components of $W_0$ {.paragraph}

For the identity component $W'_0$ we omit the empty partition. To recover the homology of $W_0$, we adjoin the invertible class $t$ of a point in component $1\in\mathbb Z$. Thus
$$
E_*(W'_0)\cong E_*[z_\lambda\mid \lambda\ne\varnothing],
\qquad
E_*(W_0)\cong E_*(W'_0)[t^{\pm1}],
$$
with $|z_\lambda|=2|\lambda|$ and $|t|=0$.

### Explanation {.explanation}

Wilson proved that the integral homology of the identity component is polynomial. To count the generators we can therefore work rationally, where this component splits as a product of Eilenberg–Mac Lane spaces. In degree $2k+2d>0$ we get one generator for each element of a basis of $\pi_{2d}\mathrm{MU}\otimes\mathbb Q$, hence one for each partition of $d$.

Since both the integral homology and $\mathrm{MU}_*$ are concentrated in even degrees, the Atiyah–Hirzebruch spectral sequence for $\mathrm{MU}$-homology collapses. If we lift the integral generators to $\mathrm{MU}$-homology, their Pontryagin monomials form a basis over $\mathrm{MU}_*$ on the associated graded and hence in $\mathrm{MU}$-homology itself. By Ravenel and Wilson we can now extend scalars along the orientation $\mathrm{MU}_*\to E_*$, even when $E_*$ has odd classes.

### Example. The first few degrees of $W_2$

In integral homology there is one generator in each of degrees $2$ and $4$ and two in degree $6$. Together with the Pontryagin products $z_\varnothing^{*3}$ and $z_\varnothing*z_{(1)}$, the two degree-six generators $z_{(2)}$ and $z_{(1,1)}$ form a basis of $H_6(W_2;\mathbb Z)$.

## Sources

- [Wilson · The Ω-spectrum for Brown–Peterson cohomology, Part I (1973)](https://math.jhu.edu/~wsw/papers2/math/02-spectrum-part1-1973.pdf#page=8) — Theorem 3.3, Corollary 3.4, and Remark 2, pp. 52–53.
- [Hahn, Raksit, and Wilson · A motivic filtration on the topological cyclic homology of commutative ring spectra (2025)](https://arxiv.org/pdf/2206.11208v3#page=25) — Definition 3.1.1, Theorem 3.1.2, and Proposition 3.1.3 for even $\mathbb E_\infty$-rings.
- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://math.jhu.edu/~wsw/papers2/math/13-hopfring-R4W-1977.pdf#page=24) — proof of Corollary 4.7 for change of coefficients.
