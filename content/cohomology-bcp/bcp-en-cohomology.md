---
title: 'E_n^*(BC_{p^r})'
display: '$E_n^*(BC_{p^r})$'
kind: Cohomology
objects: [bcp, cochains-bcp, en]
aliases:
  - 'Morava $E$-theory'
  - 'Morava E cohomology of BCp'
  - 'E_n^0(BC_p)'
  - 'E_n^0(BC_{p^r})'
related: [bcp-completed-morava-e-homology, en-cyclic-powers, en-abelian-ring]
family: {space: bcp, theory: en, variance: Cohomology, primes: all, degrees: all, heights: positive-finite}
names:
  - E_n^0(BC_p)
  - 'E_n^*(BC_p)'
  - '$E_n$-cohomology of $BC_p$'
  - 'E_n cohomology of BC_{p^r}'
  - E_n cohomology of BC_p
  - E_n^0(BC_{p^r})
  - Morava E theory of a cyclic p group
index:
  - p-series
  - Weierstrass preparation theorem
  - Euler class
  - p-power torsion of a formal group
---

# $E_n$-cohomology of $BC_{p^r}$

## Answer

For $E=E_n$ at height $n\ge1$, $E^*(BC_{p^r})$ is free of rank $p^{rn}$ over $E_*$.

## Result

Let $E=E_n$ and choose a degree-zero coordinate $t$ with formal group law $F$. Let $z$ be the pullback of $t$ along the map $BC_{p^r}\to\mathbb{CP}^\infty$ classifying a faithful character. Then
$$E^*(BC_{p^r})\cong E_*[[z]]/([p^r]_F(z)),\qquad |z|=0.$$
The powers $1,z,\ldots,z^{p^{rn}-1}$ form an $E_*$-basis.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — Corollary 5.8: rank in the case of a cyclic p-group.
