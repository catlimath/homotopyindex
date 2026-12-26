---
kind: Homology
objects: [sp-group, hz]
aliases:
  - 'H_*(Omega Sp)'
  - 'homology of Omega Sp'
  - 'homology of Omega Sp(n)'
  - 'H_*(Omega Sp(n);Z)'
  - 'loop space of the symplectic group'
  - 'Pontryagin ring of the based loop space of Sp(n)'
  - 'Kono-Kozima'
related: [loop-su-homology, loop-sp-unitary-maps]
names:
  - Homology of the loop space of Sp(n)
  - Integral homology of ΩSp
index:
  - Schur P-functions
  - coproduct
  - term: Pontryagin product
    principal: true
---

# Integral homology of $\Omega Sp(n)$ and $\Omega Sp$

## Answer

$H_*(\Omega Sp(n);\mathbb Z)$ is polynomial on $n$ classes in degrees $2,6,\ldots,4n-2$. Stabilization includes these generators among those of $H_*(\Omega Sp;\mathbb Z)$.

## Scope

Let $Sp(n)$ be the compact symplectic group for $n\ge1$ and $Sp=\operatorname{colim}_n Sp(n)$. With the Pontryagin product, the integral homology rings are

## Result

$$\begin{aligned}
H_*(\Omega Sp(n);\mathbb Z)&\cong\mathbb Z[z_1,z_3,\ldots,z_{2n-1}],\\
H_*(\Omega Sp;\mathbb Z)&\cong\mathbb Z[z_1,z_3,z_5,\ldots],\qquad |z_j|=2j.
\end{aligned}$$ {.primary}

Under the symmetric-function presentation, $z_j$ is the one-row Schur $P$-function $P_j$. The inclusion $Sp(n)\to Sp(n+1)$ preserves each generator. The coproduct is

$$\Delta z_j=z_j\otimes1+1\otimes z_j+2\sum_{a=1}^{j-1}z_a\otimes z_{j-a}.$$

The even-indexed classes in this formula are polynomials in the odd ones:

$$z_{2k}=-\sum_{a=1}^{2k-1}(-1)^a z_a z_{2k-a}.$$

In particular $z_2=z_1^2$ and $z_4=2z_1z_3-z_1^4$. For finite $Sp(n)$ the formulas apply for indices up to $2n$; for stable $Sp$ there is no upper bound. Equivalently, the stable relation is $Z(T)Z(-T)=1$ for $Z(T)=1+2\sum_{j\ge 1}z_jT^j$.

For the maps on generators, see [quaternionification and complexification on loop-space homology](#reference/loop-space-homology?at=loop-sp-unitary-maps).

## Sources

- [Lam, Schilling and Shimozono · Schubert polynomials for the affine Grassmannian of the symplectic group (2010)](https://arxiv.org/abs/0710.2720v2) — §1, Theorem 1.3 and the next paragraph; (2.7)–(2.8) for the coproduct and the even-index relations. The maximal compact subgroup of $Sp_{2n}(\mathbb C)$ is $Sp(n)$; its based loop space is homotopy equivalent to the affine Grassmannian (§1, p. 1).
- [Lam · Affine Schubert classes, Schur positivity, and combinatorial Hopf algebras (2011)](https://arxiv.org/abs/0906.0385v1) — §2, Proposition 1 and §2.2, display immediately before Corollary 2, for stabilization and the doubling of symmetric-function degrees in homology (§2.1).
- [Nakagawa–Naruse · Generalized (co)homology of the loop spaces of classical groups and the universal factorial Schur P- and Q-functions](https://arxiv.org/abs/1310.8008v2) — Example 2.9, p. 10, for the stable integral Hopf algebra.
