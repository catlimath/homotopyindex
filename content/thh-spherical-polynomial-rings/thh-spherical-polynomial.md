---
title: THH(𝕊[N]) = THH(𝕊[t]) and THH(𝕊[N^d]) · Spherical polynomial rings · Weight decomposition, circle action and homotopy ring
kind: Group actions
objects:
  - sphere
  - spherical-polynomial
related:
  - thh-spherical-laurent
  - thh-fp-polynomial
aliases:
  - THH(S[N])
  - THH(S[ℕ])
  - THH(𝕊[ℕ])
  - THH(S[t])
  - THH(𝕊[t])
  - THH(S[x])
  - THH of S[N]
  - THH of the spherical polynomial ring
  - THH of the spherical monoid ring S[N]
  - homotopy ring of THH(S[t])
  - THH of the flat affine line
  - cyclic bar construction of N
  - THH of free E1 algebra on S
  - THH(S[N^d])
  - THH(S[N^2])
  - THH(S[x,y])
  - THH of spherical polynomial rings in several variables
  - $\pi_*\mathrm{THH}(\mathbb S[\mathbb N^d])\cong\pi_*\mathbb S[t_i,z_i]/(z_i^2-\eta t_iz_i)$, $|z_i|=1$
  - The homotopy ring and circle action for $\mathbb S[t_1,\ldots,t_d]$
names:
  - THH(S[N^d])
  - THH(S[t])
  - circle weights in THH of the spherical affine line
  - name: circle action on the winding-number summands of THH of the spherical Laurent ring
    heading: Inverting one variable
index:
  - term: cyclic bar construction
    principal: true
  - term: circle action
    principal: true
  - stable Hopf map
  - Hochschild homology
browse: trace
crossReferenceTitle: THH(𝕊[N]) = THH(𝕊[t]) and THH(𝕊[N^d]) · Spherical polynomial rings · Weight decomposition, circle action and homotopy ring
---

# Weights and circle actions

## Result

Write $\mathbb S[M]=\Sigma^\infty_+M$ for the spherical monoid algebra of $M$. We take $M=\mathbb N^d$ for $\mathbb S[t_1,\ldots,t_d]$ and $M=\mathbb Z$ for $\mathbb S[t^{\pm1}]$, with $0\in\mathbb N$. Set $\mathbb T=S^1$. In $\operatorname{Fun}(B\mathbb T,\mathrm{Sp})$ we have the splitting by monomial weight

$$
\begin{aligned}
\mathrm{THH}(\mathbb S[M])
 &\simeq\bigoplus_{a\in M}\Sigma^\infty_+X_a,\\
X_a&=
\begin{cases}
\displaystyle\prod_{i:\,a_i>0} S^1(a_i) & M=\mathbb N^d,\\
S^1(a) & M=\mathbb Z.
\end{cases}
\end{aligned}
$$ {.primary}

Here $\mathbb T$ acts on $S^1(j)$ by $z\cdot u=z^ju$ and diagonally on the product, with the empty product understood to be a point. For $a\ne 0$ the stabilizer of any point of $X_a$ is $C_g$, where $g$ is the gcd of the absolute values of the nonzero exponents.

## Details

### Inverting one variable {.paragraph}

For $j>0$ the map $[z]\mapsto z^j$ identifies $\mathbb T/C_j$ with $S^1(j)$, so in one variable we have

$$
\mathrm{THH}(\mathbb S[t])\simeq
\mathbb S\oplus\bigoplus_{j>0}\Sigma^\infty_+(\mathbb T/C_j).
$$

Inverting $t$ preserves the positive weights and introduces all negative weights. It also changes weight zero, where the map $\mathbb S\to\Sigma^\infty_+S^1(0)$ includes the point $1$ in a circle with trivial action.

### Changing the coefficient ring {.paragraph}

For an $E_1$-ring $R$, write $R[M]=R\otimes\mathbb S[M]$. By symmetric monoidality,

$$
\mathrm{THH}(R[M])\simeq\mathrm{THH}(R)\otimes\mathrm{THH}(\mathbb S[M]).
$$

Thus weight $a$ contributes $\mathrm{THH}(R)\otimes\Sigma^\infty_+X_a$ with diagonal circle action.

### Explanation {.explanation}

In the cyclic bar model $\mathrm{THH}(\mathbb S[M])\simeq\Sigma^\infty_+ B^{\mathrm{cy}}M$, the weight of a simplex $(m_0,\ldots,m_q)$ is $\sum_i m_i$. Since the cyclic bar construction preserves finite products, it suffices to consider $\mathbb N$ and $\mathbb Z$.

For $\mathbb N$ the only simplices of weight zero are the all-zero tuples, which realize to a point. In weight $j>0$ the realization is $\mathbb T\times_{C_j}\Delta^{j-1}$, which retracts equivariantly onto the orbit over the barycenter.

For $\mathbb Z$ the cyclic bar is equivalent to the free loop space of $S^1$, and weight is winding number. In weight $j$ we can model the component equivariantly by the loops $s\mapsto us^j$. Precomposing with $s\mapsto zs$ replaces $u$ by $z^ju$. In particular, at $j=0$ we get the circle of constant loops.

### Example. A zero exponent

For $t_1^2t_3^4$ in three variables the exponent of $t_2$ is zero, so only the first and third variables contribute circles. On $S^1(2)\times S^1(4)$ the action is $z\cdot(u,v)=(z^2u,z^4v)$, with stabilizer $C_2$.

## Sources

- [Nikolaus and Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799) — Lemma IV.3.1 and Proposition IV.3.2 for the cyclic bar, and p. 113 of the linked version for symmetric monoidality.
- [Hesselholt · On the p-typical curves in Quillen’s K-theory (1996)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hesselholt96.pdf) — §2.2, Lemma 2.2.3 and the product calculation preceding (2.2.4).
- [Rognes · Topological logarithmic structures (2009)](https://msp.org/gtm/2009/16/gtm-2009-16-013s.pdf) — Propositions 3.20–3.21, including the map on weight zero.
