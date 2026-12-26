---
title: '\mathrm{KU}^*(BC_{p^r})'
display: '$\mathrm{KU}^*(BC_{p^r})$'
kind: Cohomology
objects: [bcp, cochains-bcp, ku-periodic]
aliases:
  - 'Periodic complex $K$-theory'
  - 'KU^*(BCp)'
  - 'K cohomology of BCp'
related: [lens-oriented-cohomology, ku-b-finite-abelian]
family: {space: bcp, theory: ku-periodic, variance: Cohomology, primes: all, degrees: all}
names:
  - '\mathrm{KU}^*(BC_p)'
  - '$\mathrm{KU}$-cohomology of $BC_p$'
  - 'periodic complex K theory of BC_{p^r}'
  - 'KU cohomology of BC_p'
  - 'KU cohomology of BC_{p^r}'
  - KU cohomology of a cyclic group of prime order
  - periodic complex K theory of BC_p
index:
  - multiplicative formal group
  - augmentation ideal
  - p-adic completion
---

# $\mathrm{KU}$-cohomology of $BC_{p^r}$

## Answer

The class $z=[L]-1$ comes from the line bundle $L$ of a faithful character.

## Result

For the line bundle $L$ of a faithful character, put $z=[L]-1$. Then
$$\mathrm{KU}^0(BC_{p^r})\cong\mathbb Z[[z]]/\bigl((1+z)^{p^r}-1\bigr),\qquad \mathrm{KU}^1(BC_{p^r})=0.$$
Additively, $\mathrm{KU}^0(BC_{p^r})\cong\mathbb Z\oplus\mathbb Z_p^{\,p^r-1}$, with $(z)\cong\mathbb Z_p^{\,p^r-1}$.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
- [Lurie · Complex-oriented cohomology theories, Lecture 4](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Proposition 7 and Example 8: projective space, dual classes, and passage to the infinite projective space.
- [Lück · Rational computations of the topological K-theory of classifying spaces of discrete groups](https://arxiv.org/abs/math/0507237) — arXiv v2, Theorem 0.3, p. 3, proved in §3, p. 13: $\mathrm{KU}^0(BG)\cong\mathbb Z\times\prod_p\mathbb Z_p^{r(p)}$ and $\mathrm{KU}^1(BG)=0$ for finite $G$, with $r(p)=p^r-1$ for $C_{p^r}$.
