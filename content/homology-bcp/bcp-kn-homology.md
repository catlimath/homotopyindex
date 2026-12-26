---
title: 'K(n)_*(BC_{p^r})'
display: '$K(n)_*(BC_{p^r})$'
kind: Homology
objects: [bcp, e-bcp, kn]
aliases:
  - 'Morava $K$-homology $K(n)_*(BC_p)$'
  - 'K(n)_*(BC_p)'
  - 'Morava K homology of BCp'
related: [bcp-kn-cohomology]
family: {space: bcp, theory: kn, variance: Homology, primes: all, degrees: all, heights: positive-finite}
names:
  - 'K(n)_*(BC_p)'
  - '$K(n)$-homology of $BC_p$'
  - 'K(n) homology of BC_{p^r}'
  - 'dual Euler class basis in Morava K homology of BC_{p^r}'
  - K(n) homology of BC_p
  - Morava K homology of a cyclic group of prime order
  - dual Euler class basis in Morava K homology of BC_p
index:
  - Gysin sequence
  - Euler class
  - Kronecker pairing
---

# $K(n)$-homology of $BC_{p^r}$

## Answer

The graded $K(n)_*$-module is free of rank $p^{rn}$.

## Scope

Let $n\ge1$ and take $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$.

## Result

Let $z=\chi^*t$ for a faithful character $\chi$ in the coordinate with $[p]_F(t)=v_n t^{p^n}$. The basis dual to $1,z,\ldots,z^{p^{rn}-1}$ gives
$$\begin{gathered}
K(n)_*(BC_{p^r})\cong K(n)_*\{\beta_0,\ldots,\beta_{p^{rn}-1}\},\\
|\beta_j|=2j,\qquad \langle z^i,\beta_j\rangle=\delta_{ij}.
\end{gathered}$$ {.primary}

At odd primes the [Pontryagin product](#reference/homology-bcp?at=bcp-oriented-pontryagin) on this basis is determined by the formal group law.

## Details

### Explanation {.explanation}

Iterating $[p]_F(t)=v_n t^{p^n}$ gives
$$[p^r]_F(t)=v_n^{(p^{rn}-1)/(p^n-1)}t^{p^{rn}}.$$
In the [Gysin sequence](#reference/homology-bcp?at=bcp-general-homology), capping with this class shifts the projective-space basis down $p^{rn}$ places up to a unit. The map is onto and the first $p^{rn}$ basis elements span its kernel.

## Sources

- [Cheng · Poincaré duality in Morava K-theory for classifying spaces of orbifolds](https://arxiv.org/pdf/1305.2731) — §6.2, cyclic groups: Euler class, Gysin sequence, and the cohomology and homology bases.
- [Lurie · Complex-oriented cohomology theories, Lecture 4](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Proposition 7 and Example 8: projective space, dual classes, and passage to the infinite projective space.
