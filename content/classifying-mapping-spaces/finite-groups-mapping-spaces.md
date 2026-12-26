---
title: Mapping spaces between classifying spaces of finite groups
kind: Mapping spaces
browse: maps
objects: [ba-finite, bcp, bsigma]
aliases:
  - 'Map(BA,BB)'
  - 'maps between classifying spaces of finite abelian groups'
  - 'based maps between classifying spaces of groups'
  - 'centralizer mapping space'
  - 'conjugacy classes of homomorphisms'
arrows:
  - {from: ba-finite, to: ba-finite, role: space}
names:
  - Mapping spaces between classifying spaces of finite groups
  - name: Free loops on BH
    heading: Example. Free loops on $BH$
  - Map(BG,BH) for finite discrete groups
  - centralizers in mapping spaces of finite groups
  - name: Number of components of Map(BA,BB) for finite abelian groups
    heading: Finite abelian targets
  - name: Based and unbased mapping space from BC2 to BΣ3
    heading: Example. $BC_2\to B\Sigma_3$
  - name: Evaluation for a p-cycle in the symmetric group
    heading: Example. $BC_p\to B\Sigma_p$
related: [transchromatic-symmetric, bp-bun-mapping-spaces]
index:
  - centralizer
  - conjugacy classes of homomorphisms
  - functor groupoid
  - evaluation fibration
---

# $BG\to BH$ for discrete groups

## Result

Let $G$ and $H$ be discrete groups. A based map $BG\to BH$ is determined up to homotopy by the induced homomorphism on fundamental groups. On forgetting the basepoint, two such maps become homotopic precisely when the homomorphisms are conjugate in $H$.

$$\begin{aligned}
\operatorname{Map}_*(BG,BH)&\simeq\operatorname{Hom}(G,H)_{\mathrm{disc}},\\
\operatorname{Map}(BG,BH)&\simeq
\coprod_{[\alpha]\in\operatorname{Hom}(G,H)/H} BC_H(\alpha(G)).
\end{aligned}$$ {.primary}

On the component of $B\alpha$ the evaluation map
$$BG\times BC_H(\alpha(G))\longrightarrow BH$$
is induced by the homomorphism $(g,h)\mapsto\alpha(g)h$. In particular, evaluation at the basepoint of $BG$ is induced by the inclusion $C_H(\alpha(G))\hookrightarrow H$.

## Details

### Explanation {.explanation}

Regard $G$ and $H$ as groupoids with one object. A functor is a homomorphism $\alpha\colon G\to H$, and a natural transformation $\alpha\to\psi$ is an element $h\in H$ such that $\psi(g)=h\alpha(g)h^{-1}$ for every $g$. In particular the automorphism group of $\alpha$ is $C_H(\alpha(G))$.

Taking the nerve gives the unbased mapping space. Evaluation at the basepoint sends this natural transformation to $h$. Since every $h$ lifts to a transformation starting at any given $\alpha$, the fiber computes the based mapping space. Its only arrows have $h=1$.

### Example. $BC_2\to B\Sigma_3$

The generator of $C_2$ can map to $1$ or to any of the three transpositions. The transpositions are conjugate, and the centralizer of $(12)$ is $\langle(12)\rangle$. We obtain
$$\begin{aligned}
\operatorname{Map}_*(BC_2,B\Sigma_3)&\simeq\{1,(12),(13),(23)\},\\
\operatorname{Map}(BC_2,B\Sigma_3)&\simeq B\Sigma_3\amalg BC_2.
\end{aligned}$$

### Example. $BC_p\to B\Sigma_p$

Let $\sigma=(1\,2\,\cdots\,p)$ and $\alpha\colon C_p\to\Sigma_p$ send $1$ to $\sigma$. Since $C_{\Sigma_p}(\sigma)=\langle\sigma\rangle$, the component of $B\alpha$ is a copy of $BC_p$. On this component evaluation is induced by
$$\begin{aligned}
C_p\times C_p&\longrightarrow\Sigma_p\\
(a,b)&\longmapsto\sigma^{a+b}.
\end{aligned}$$
The composite $\mathbb Z_p\to C_p\xrightarrow{\alpha}\Sigma_p$ indexes the component $\Phi_\sigma$ of the [transchromatic character map for $\Sigma_p$](#reference/morava-e-characters?at=transchromatic-symmetric&heading=Example.+%24%5CSigma_p%24+at+%24p%24). Its construction starts with pullback along this evaluation map. The second copy of $BC_p$ accounts for the centralizer in the target of $\Phi_\sigma$.

### Example. Free loops on $BH$

Taking $G=\mathbb Z$ gives
$$\operatorname{Map}(S^1,BH)\simeq\coprod_{[h]}BC_H(h),$$
with one component for each conjugacy class in $H$.

### Finite abelian targets

When $H$ is abelian, conjugation is trivial and every component is a copy of $BH$. For finite $G$ and $H$ write $G^{\mathrm{ab}}\cong\prod_i C_{m_i}$ and $H\cong\prod_j C_{n_j}$. Then
$$\operatorname{Map}(BG,BH)\simeq
\left(\prod_{i,j} C_{\gcd(m_i,n_j)}\right)_{\mathrm{disc}}\times BH.$$
In particular, there are $\prod_{i,j}\gcd(m_i,n_j)$ components.

## Sources

- [Lurie · Kerodon](https://kerodon.net/tag/01YX) — Remark 3.1.6.7: the mapping space of nerves of groupoids is the nerve of their functor groupoid.
- [Stapleton · An introduction to HKR character theory (preprint, 2013)](https://arxiv.org/pdf/1308.1414#page=12) — Example 4.1.7, evaluation on each component for a finite abelian source group.
- [Stapleton · Subgroups of $p$-divisible groups and centralizers in symmetric groups (preprint, 2013)](https://arxiv.org/pdf/1305.6573#page=6) — §§2.1 and 2.3, pp. 6–7, evaluation and the centralizer decomposition in the transchromatic character map.
