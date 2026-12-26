---
title: 'Elementary abelian p-groups: the GL_r(F_p) action on H^*(BV;F_p)'
display: '$GL(V)$ acting on $H^*(BV;\mathbb F_p)$, $V\cong(C_p)^r$'
kind: Cohomology
objects: [finite-abelian, hf]
related: [finite-abelian-mod-p-cohomology]
aliases:
  - 'GL_n(F_p) action on cohomology of elementary abelian group'
  - 'H^*(BV) = S(V^*)'
  - 'H^*(BV) = E(V^*) tensor S(beta V^*)'
  - 'Dickson invariants'
  - 'Dickson algebra'
  - 'Weyl group action on H^*(BV)'
names:
  - GL_r action on H^*(BV;F_p)
  - automorphism action on elementary abelian group cohomology
  - mod p cohomology of B(C_p)^r and its GL(V) action
  - mod p cohomology of elementary abelian p groups
  - name: matrix action on mod p cohomology generators of an elementary abelian group
    heading: The action of $\mathrm{GL}(V)$
index:
  - dual representation
  - Dickson invariants
  - Bockstein homomorphism
---

# Elementary abelian groups

## Result

Let $V=\mathbb F_p^r$, and let $x_1,\ldots,x_r$ be the standard basis of $V^*\cong H^1(BV;\mathbb F_p)$. Write $z_i=\beta x_i$ for the mod-$p$ Bockstein of $x_i$. Then
$$H^*(BV;\mathbb F_p)\cong
\begin{cases}
\operatorname{Sym}(V^*)=\mathbb F_2[x_1,\ldots,x_r]&p=2,\\
\Lambda(V^*)\otimes\operatorname{Sym}(\beta V^*)=
\Lambda(x_1,\ldots,x_r)\otimes\mathbb F_p[z_1,\ldots,z_r]&p\text{ odd}.
\end{cases}$$ {.primary}

## Details

### The action of $\mathrm{GL}(V)$

Let $g\in\mathrm{GL}_r(\mathbb F_p)$ act on column vectors. Then
$$\begin{aligned}
(Bg)^*\colon H^*(BV;\mathbb F_p)&\longrightarrow H^*(BV;\mathbb F_p)\\
x_i&\longmapsto\sum_jg_{ij}x_j,\\
z_i&\longmapsto\sum_jg_{ij}z_j.
\end{aligned}$$ {.computation}
At $p=2$, $z_i=x_i^2$. The left action $g\cdot u=(Bg^{-1})^*u$ is the dual representation on $H^1$.

### Dickson invariants at $p=2$

For $V=\mathbb F_2^r$ define $c_{r,i}$ by
$$\prod_{v\in V^*}(T+v)=T^{2^r}+\sum_{i=0}^{r-1}c_{r,i}T^{2^i}.$$
Then
$$H^*(BV;\mathbb F_2)^{\mathrm{GL}(V)}
=\mathbb F_2[c_{r,0},\ldots,c_{r,r-1}],\qquad |c_{r,i}|=2^r-2^i.$$ {.computation}

### Example. Rank two

Let $q\colon Q_8\twoheadrightarrow Q_8/Z(Q_8)\cong V=\mathbb F_2^2$ be the quotient map. The [cohomology of the quaternion group](#reference/cohomology-finite-groups?at=quaternion-mod-two-cohomology) gives
$$\begin{aligned}
\ker\bigl((Bq)^*\colon H^*(BV;\mathbb F_2)\longrightarrow H^*(BQ_8;\mathbb F_2)\bigr)&=(c_{2,1},c_{2,0}),\\
c_{2,1}&=x_1^2+x_1x_2+x_2^2,\\
c_{2,0}&=x_1^2x_2+x_1x_2^2.
\end{aligned}$$

### Integral coefficients {.aside}

For $V=(C_2)^r$ and $d>0$, [reduction modulo $2$](#reference/lens-projective-cohomology?at=elementary-abelian-two-integral) induces an isomorphism
$$H^d(BV;\mathbb Z)\xrightarrow{\sim}
\ker\bigl(\mathrm{Sq}^1\colon H^d(BV;\mathbb F_2)\longrightarrow H^{d+1}(BV;\mathbb F_2)\bigr).$$

## Sources

- [Hưng · The homomorphisms between the Dickson–Mùi algebras as modules over the Steenrod algebra](https://www.numdam.org/item/10.1016/j.crma.2010.07.032.pdf) — C. R. Acad. Sci. Paris Sér. I 348 (2010), §1, first two paragraphs (p. 1001): $H^1(V)=\operatorname{Hom}(V,\mathbb F_p)$, $x_i=\beta(e_i)$, and the action of $GL(V)$; §2, opening display (p. 1004): $H^*(U)\cong S(U^*)$ or $E(U^*)\otimes S(\beta U^*)$.
- [Hưng–Powell · The A-decomposability of the Singer construction](https://arxiv.org/abs/1606.09443) — v3, §2, second paragraph (beginning “Let $P_s$”): the Dickson algebra $\mathbb F_2[x_1,\ldots,x_s]^{GL_s}\cong\mathbb F_2[c_{s,0},\ldots,c_{s,s-1}]$ with $|c_{s,i}|=2^s-2^i$.
- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, Example 2.4(3), p. 4: the ring presentation; Theorem 4.2 (Quillen–Venkov) and §4.3, Step 2, p. 10: the $F$-isomorphism to the limit over elementary abelian subgroups, and normalizer invariants $H^*(E)^N$.
