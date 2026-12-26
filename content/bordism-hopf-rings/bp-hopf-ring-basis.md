---
kind: Hopf rings
objects:
  - bp-spaces
  - bp
  - hz
aliases:
  - BP spaces Hopf ring
  - basis for QH_*(BP_*)
  - allowable monomials
  - v^I b^J
  - polynomial generators of the homology of BP spaces
  - H_*(BP_{2k}; F_p)
  - primitives of H_*(BP_{2k})
  - 'Polynomial generators of H_*(BP_{2n}): allowable v^I h^J'
  - $H_*(\underline{\mathrm{BP}}'_{2n};\mathbb F_p)$ is polynomial on the allowable $v^Ih^J$ with $J\ne0$
  - Polynomial generators for the components of $\underline{\mathrm{BP}}_{2n}$
  - 'Polynomial generators of H_*(BP_{2n}): allowable v^I b^J'
related:
  - bp-hopf-ring
  - mu-hopf-ring
names:
  - allowable monomials for the Brown Peterson Hopf ring
  - homology generators of the even BP spaces
  - Ranks of indecomposables in mod 2 homology of the second Brown Peterson space
index:
  - term: allowable monomials
    principal: true
  - primitive elements
  - Hopf ring indecomposables
  - circle product
title: Polynomial generators and primitives for $\mathrm{BP}$ modulo $p$
---

# Polynomial generators and primitives for $\mathrm{BP}$ modulo $p$

## Result

For even $q$ let $X_q$ be the zero component of $\underline{\mathrm{BP}}_q=\Omega^\infty\Sigma^q\mathrm{BP}$. For the mod-$p$ homology classes $b_n$ coming from the orientation, write $b_{(k)}=b_{p^k}\in H_{2p^k}(X_2;\mathbb F_p)$, so $b_{(0)}=b_1$.

In terms of the allowable pairs $(I,J)$ defined below, the polynomial generators for $*$ and a basis of primitives are given by

$$
\begin{aligned}
H_*(X_q;\mathbb F_p)
 &=\mathbb F_p[m(I,J)\mid q(I,J)=q,\ J\ne0],\\
PH_*(X_q;\mathbb F_p)
 &=\mathbb F_p\{m(I,J)\circ b_1\mid q(I,J)=q-2\}.
\end{aligned}
$$ {.primary}

The polynomial generators give a basis of the $*$-indecomposables. For the mod-$p$ primitives we allow $J=0$ and impose the allowability condition on $m(I,J)$ **before** taking its circle product with $b_1$. To obtain the $*$-algebra of the whole space $\underline{\mathrm{BP}}_q$, we tensor $H_*(X_q;\mathbb F_p)$ with the group algebra $\mathbb F_p[\pi_{-q}\mathrm{BP}]$.

The same allowable monomials with $J\ne0$, formed using the orientation and component classes in $\mathbb Z_{(p)}$-homology, freely generate $H_*(X_q;\mathbb Z_{(p)})$ as a polynomial algebra under $*$.

## Details

### Allowable monomials {.paragraph}

Let $I=(i_1,i_2,\ldots)$ and $J=(j_0,j_1,\ldots)$ be sequences of nonnegative integers with finite support. For the Hazewinkel generators $v_n$, define a monomial $m(I,J)$ with space index $q(I,J)$ and homology degree $|m(I,J)|$ by

$$
\begin{aligned}
m(I,J)&=[v_1^{i_1}v_2^{i_2}\cdots]\circ
 b_{(0)}^{\circ j_0}\circ b_{(1)}^{\circ j_1}\circ\cdots,\\
q(I,J)&=2\sum_{k\ge0}j_k-2\sum_{n\ge1}i_n(p^n-1),\\
|m(I,J)|&=2\sum_{k\ge0}j_kp^k.
\end{aligned}
$$

Write $\Delta_k$ for the sequence with a single $1$ at $k$ and zeros elsewhere. The pair $(I,J)$ is **allowable** if, for every $n$ with $i_n>0$, no indices $0\le k_1\le\cdots\le k_n$ satisfy the coordinatewise inequality

$$
J\ge p\Delta_{k_1}+p^2\Delta_{k_2}+\cdots+p^n\Delta_{k_n}.
$$

### Example. Degree four at $p=2$

In $H_*(X_2;\mathbb F_2)$ the class $b_{(1)}=b_2$ is a polynomial generator. The monomial $[v_1]\circ b_{(0)}^{\circ2}$ is not allowable, since $J=2\Delta_0$ violates the condition for $n=1$. Removing one copy of $b_{(0)}$ leaves the allowable monomial $[v_1]\circ b_{(0)}$, so $[v_1]\circ b_{(0)}^{\circ2}$ belongs to the basis of primitives. By the [$2$-series](#reference/bordism-hopf-rings?at=bp-hopf-ring) it is $b_1*b_1$.

## Sources

- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hopfring.pdf#page=31) — Remark 4.9, Proposition 5.1, Definition 5.2, Theorem 5.3, and Remarks 5.4–5.8. Their space $\mathrm{BP}_r$ in §5 is $\underline{\mathrm{BP}}_{2r}$ here.
