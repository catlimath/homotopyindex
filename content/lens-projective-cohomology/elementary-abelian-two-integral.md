---
kind: Cohomology
objects:
  - real-projective
  - finite-abelian
  - hz
  - hf
aliases:
  - integral cohomology of elementary abelian 2-groups
  - integral cohomology of the Klein four group
  - H^*(B(C_2 x C_2);Z)
  - H^*(RP^infty x RP^infty;Z)
  - Integral cup products on $B(C_2)^r$, including the Klein four-group
related:
  - lens-ordinary-cohomology
  - finite-abelian-mod-p-cohomology
  - ku-b-finite-abelian
  - bcp-hz-cohomology
  - elementary-two-integral-homology
names:
  - Integral cohomology of elementary abelian 2-groups
  - Integral cohomology ring of the Klein four group
index:
  - Bockstein homomorphism
  - Künneth theorem
  - 2-torsion
title: Steenrod squares and integral cohomology of $(\mathbb{RP}^\infty)^r$
---

# Steenrod squares and integral cohomology of $(\mathbb{RP}^\infty)^r$

## Result

For $V=(C_2)^r$ identify $BV$ with $(\mathbb{RP}^\infty)^r$ and let $x_i\in H^1(BV;\mathbb F_2)$ be the $i$th coordinate linear form on $V$. In these coordinates the total Steenrod square acts by substitution.

$$
\begin{aligned}
H^*(BV;\mathbb F_2)&=\mathbb F_2[x_1,\ldots,x_r],\\
\mathrm{Sq}(f)&=f(x_1+x_1^2,\ldots,x_r+x_r^2).
\end{aligned}
$$ {.primary}

For homogeneous $f$, $\mathrm{Sq}^k f$ is the term of degree $|f|+k$. A homomorphism of elementary abelian groups acts by substitution as well, replacing each $x_i$ by its pullback. For a real line bundle $\ell$ with $w_1(\ell)=x$ we have $c_1(\ell\otimes\mathbb C)\bmod 2=x^2$.

## Details

### Integral ring {.paragraph}

In degree zero we have $\mathbb Z$. In positive degrees reduction modulo two embeds integral cohomology in the polynomial ring, with

$$
H^k(BV;\mathbb Z)\ \cong\
\operatorname{im}\!\left(\mathrm{Sq}^1\colon H^{k-1}(BV;\mathbb F_2)\to H^k(BV;\mathbb F_2)\right).
$$

Thus we can compute positive-degree products in the polynomial ring and find the integral classes there using the derivation $\mathrm{Sq}^1=\sum_i x_i^2\,\partial/\partial x_i$.

### Explanation {.explanation}

The polynomial ring follows from the Künneth formula over $\mathbb F_2$. Since $\mathrm{Sq}(x_i)=x_i+x_i^2$ by instability, the Cartan formula gives the substitution above. The underlying real bundle of $\ell\otimes\mathbb C$ is $\ell\oplus\ell$, whose second Stiefel–Whitney class is $x^2$.

For a single factor, multiplication by two kills the positive integral cohomology. The same holds for any number of factors by induction, since the integral Künneth sequence splits additively and both the tensor and torsion terms in positive degrees are sums of $\mathbb Z/2$. Thus in positive degrees reduction is injective and the integral Bockstein is surjective. Their composite, first the Bockstein and then reduction, is $\mathrm{Sq}^1$.

### Example. Two factors

Although neither factor has odd integral cohomology, their product has a class in degree three. It is the integral Bockstein of $x_1x_2$, with reduction $\mathrm{Sq}^1(x_1x_2)=x_1^2x_2+x_1x_2^2$.

## Sources

- [Phúc · A note on the non-trivial elements in the cohomology groups of the Steenrod algebra (2021)](https://arxiv.org/pdf/2105.05738) — preprint, §1, pp. 1–3, for the polynomial algebra and dual Steenrod action. The integral description follows from Künneth and the Bockstein.
