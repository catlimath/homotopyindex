---
title: 'KU^*(BA) for a finite abelian group A · Power series presentation'
display: '$\mathrm{KU}^0(B(C_{m_1}\times\cdots\times C_{m_r}))$'
kind: Cohomology
objects: [finite-abelian, ba-finite, bcp, ku-periodic]
aliases:
  - '$K^0(B(C_{m_1}\times\cdots\times C_{m_r}))$'
  - '$K^0\bigl(B(C_{m_1}\times\cdots\times C_{m_r})\bigr)$ as power series in the line characters'
  - 'K-theory of B(Z/m1 x ... x Z/mr)'
  - 'KU^0(B(C_p x C_p))'
  - 'K(B(Z/p x Z/p))'
  - 'K-theory of elementary abelian p-group classifying space'
  - 'completed representation ring of finite abelian group'
  - 'K^0(BC_m)'
related:
  - ku-bg-finite-completion
  - ku-bg-finite-homology
  - bcp-ku-cohomology
  - hkr-finite-abelian
names:
  - K-theory of finite abelian group classifying spaces
  - Power series presentation of KU^0(BA)
  - name: completed tensor product in KU^0 of products of finite abelian groups
    heading: Products of groups
  - name: completed K theory ring of the cyclic group of order six
    heading: Example. Two primes in $C_6$
  - name: cyclic group character presentation of KU^0(BC_m)
    heading: Example. The cyclic case
index:
  - term: completed representation ring
    principal: true
  - Atiyah–Segal completion theorem
  - augmentation ideal
  - character group
  - p-power conjugacy classes
---

# $\mathrm{KU}^*(BA)$ for finite abelian groups

## Result

Let $A=\prod_{i=1}^r C_{m_i}$. Let $L_i$ be the line bundle on $BA$ associated to a faithful character of the $i$th factor via the projection $A\to C_{m_i}$. For $z_i=[L_i]-1$ in degree zero,
$$\mathrm{KU}^*(BA)\cong\mathrm{KU}_*[[z_1,\ldots,z_r]]/\bigl((1+z_i)^{m_i}-1\bigr)_{i=1}^r.$$ {.primary}
For $A_p$ the $p$-primary subgroup of $A$, the additive group is
$$\mathrm{KU}^0(BA)\cong\mathbb Z\oplus\bigoplus_{p\mid |A|}\mathbb Z_p^{|A_p|-1}.$$ {.computation}

## Details

### Completion of the representation ring {.explanation}

The characters $x_i$ defining $L_i$ give
$$R(A)\cong\mathbb Z[x_1,\ldots,x_r]/(x_i^{m_i}-1)_{i=1}^r.$$
Completion at $(x_1-1,\ldots,x_r-1)$ gives the power series presentation. In the cyclic case the initial term of $(1+z)^m-1$ is $mz$, so the associated graded ring is $\mathbb Z[z]/(mz)$.

Restriction to $A_p$ is onto on representation rings: a character of $A_p$ extends trivially on every other primary factor. Its image on the augmentation ideal has rank $|A_p|-1$, as required by the [general finite-group calculation](#reference/k-theory-finite-abelian-groups?at=ku-bg-finite-completion).

### Products of groups {.aside}

For finite abelian groups $A$ and $B$, the tensor product in
$\mathrm{KU}^0(B(A\times B))\cong\mathrm{KU}^0(BA)\widehat\otimes_{\mathbb Z}\mathrm{KU}^0(BB)$
is completed at the sum of the augmentation ideals.

### Example. The cyclic case

For a faithful line character $x$ of $C_m$ and $z=x-1$,
$$\mathrm{KU}^0(BC_m)\cong\mathbb Z[[z]]/((1+z)^m-1),\qquad
(z^k)/(z^{k+1})\cong\mathbb Z/m\quad\text{for }k\ge1.$$
See also [cyclic groups of prime-power order](#reference/cohomology-bcp?at=bcp-ku-cohomology).

### Example. Two primes in $C_6$

Write $x$ for the faithful line character. Then $\mathrm{KU}^0(BC_6)\cong\mathbb Z\oplus\mathbb Z_2\oplus\mathbb Z_3^2$ additively. The reduced product $(x^3-1)(x^2-1)$ is zero in the completed ring: restriction to $C_2$ kills its second factor and restriction to $C_3$ kills its first. The same product is nonzero in $R(C_6)=\mathbb Z[x]/(x^6-1)$.

## Sources

- [Lück · Rational computations of the topological $K$-theory of classifying spaces of discrete groups (2007)](https://arxiv.org/abs/math/0507237v2) — Theorem 0.3, p. 3, and the proof on p. 13 (integral groups for finite $G$ and the multiplicative Sylow restriction description). The abelian ranks specialize to $|A_p|-1$.
- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — J. Differential Geom. 3 (1969); Proposition 4.2, p. 10 (completion theorem for $X=\mathrm{pt}$); p. 11 for the $p$-adic topology on $I(H)$ when $H$ is a $p$-group.
- [Atiyah · Characters and cohomology of finite groups](http://www.numdam.org/item?id=PMIHES_1961__9__23_0) — Publ. Math. IHÉS 9 (1961); §8, p. 48, $R(C_n)=\mathbb Z[\sigma]$ with $(1+\sigma)^n=1$; Proposition 3.16, p. 34, exactness of completion for finitely generated modules over a Noetherian ring; §13, pp. 60–61, the case $(\mathbb Z/2)^n$ with generators $\rho_i$, $\rho_i^2=1$.
