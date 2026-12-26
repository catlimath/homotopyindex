---
title: '\mathrm{KU}_*(BC_{p^r})'
display: '$\mathrm{KU}_*(BC_{p^r})$'
kind: Homology
objects: [bcp, e-bcp, ku-periodic]
aliases:
  - 'Periodic complex $K$-homology $\mathrm{KU}_*(BC_p)$'
  - 'KU_*(BCp)'
  - 'K-homology of BCp'
related: [ko-bg-odd-order]
family: {space: bcp, theory: ku-periodic, variance: Homology, primes: all, degrees: all}
names:
  - '\mathrm{KU}_*(BC_p)'
  - '$\mathrm{KU}$-homology of $BC_p$'
  - 'complex K homology of BC_{p^r}'
  - 'KU homology of BC_p'
  - 'KU homology of BC_{p^r}'
  - KU homology of a cyclic group of prime order
  - complex K homology of BC_p
index:
  - Prüfer group
  - cap product
  - Gysin sequence
---

# $\mathrm{KU}$-homology of $BC_{p^r}$

## Answer

The even groups come from the basepoint, and each odd group is a sum of $p^r-1$ Prüfer $p$-groups.

## Result

For integral periodic complex $K$-theory and every $k\in\mathbb Z$, we have
$$\begin{aligned}
\mathrm{KU}_{2k}(BC_{p^r})&\cong\mathbb Z,\\
\mathrm{KU}_{2k+1}(BC_{p^r})&\cong(\mathbb Z/p^\infty)^{p^r-1}.
\end{aligned}$$ {.primary}

Here $\mathbb Z/p^\infty=\mathbb Z[1/p]/\mathbb Z$ is the Prüfer $p$-group. The basepoint generates the even groups. For real $K$-theory at odd $p$, see [$\mathrm{KO}$-homology of finite groups of odd order](#reference/ku-homology-finite-groups?at=ko-bg-odd-order).

## Details

### Verification {.explanation}

Let $L$ denote the tautological line bundle on $\mathbb{CP}^\infty$. In the coordinate $t=[L]-1$, write $b_j\in\mathrm{KU}_0(\mathbb{CP}^\infty)$ for the class dual to $t^j$, with $b_j=0$ for $j<0$. By Bott periodicity and the [Gysin sequence](#reference/homology-bcp?at=bcp-general-homology), the even and odd groups are the kernel and cokernel of
$$\mathrm{KU}_0(\mathbb{CP}^\infty)\xrightarrow{((1+t)^{p^r}-1)\frown-}\mathrm{KU}_0(\mathbb{CP}^\infty),\qquad b_j\longmapsto\sum_{i=1}^{p^r}\binom{p^r}{i}b_{j-i}.$$

For $j\ge1$ the leading term is $p^r b_{j-1}$. Thus the kernel is $\mathbb Z b_0$, and restricting the source to the span of $b_1,b_2,\ldots$ gives an injection that becomes an isomorphism after inverting $p$.

Modulo $p$ this injection becomes the surjection $b_j\mapsto b_{j-p^r}$ with kernel spanned by $b_1,\ldots,b_{p^r-1}$. Consequently the original cokernel is $p$-primary and divisible, and its subgroup killed by $p$ has dimension $p^r-1$ over $\mathbb F_p$. This gives the stated Prüfer groups.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
- [Lurie · Complex-oriented cohomology theories, Lecture 4](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Proposition 7 and Example 8: projective space, dual classes, and passage to the infinite projective space.
- [Lück · Rational computations of the topological K-theory of classifying spaces of discrete groups](https://arxiv.org/abs/math/0507237) — arXiv v2, Theorem 0.3, p. 3, proved in §3, p. 13: $\mathrm{KU}^0(BG)\cong\mathbb Z\times\prod_p\mathbb Z_p^{r(p)}$ and $\mathrm{KU}^1(BG)=0$ for finite $G$, with $r(p)=p^r-1$ for $C_{p^r}$.
