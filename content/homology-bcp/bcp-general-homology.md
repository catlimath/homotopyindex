---
title: 'E_*(BC_{p^r})'
display: '$E_*(BC_{p^r})$'
kind: Homology
objects: [bcp, e-bcp]
aliases:
  - 'E_*(BC_p)'
  - 'E[BC_p]'
  - 'homology of BCp'
related: [en-cyclic-powers]
family: {space: bcp, theory: general, variance: Homology, primes: all, degrees: all}
names:
  - 'Gysin sequence for homology of BC_{p^r}'
  - Gysin sequence for homology of BC_p
  - p series cap product for complex oriented homology of cyclic groups of prime order
index:
  - term: Gysin sequence
    principal: true
  - cap product
  - Euler class
  - p-series
  - circle bundle
---

# Complex-oriented homology: the Gysin sequence

## Answer

For even $E$, the even and odd groups are the kernel and cokernel of cap product with $[p^r]_F(t)$, respectively.

## Scope

Let $C_{p^r}=\mathbb Z/p^r$ for $p$ prime and $r\ge1$. Let $E$ be a homotopy-commutative ring spectrum with complex orientation $t=c_1^E(L)\in E^2(\mathbb{CP}^\infty)$ and formal group law $F$, where $L$ is the tautological line bundle.

## Result

Let $\beta_i\in E_{2i}(\mathbb{CP}^\infty)$ be dual to $t^i$. Cap product with $[p^r]_F(t)$ is given by
$$[p^r]_F(t)=\sum_{j\ge1}a_j t^j,\qquad [p^r]_F(t)\frown\beta_i=\sum_{j=1}^i a_j\beta_{i-j}.$$

If $E_*$ is concentrated in even degrees, then for every $k\in\mathbb Z$ we have
$$\begin{aligned}
E_{2k}(BC_{p^r})&\cong\ker\Bigl(E_{2k}(\mathbb{CP}^\infty)\xrightarrow{[p^r]_F(t)\frown-}E_{2k-2}(\mathbb{CP}^\infty)\Bigr),\\
E_{2k+1}(BC_{p^r})&\cong\operatorname{coker}\Bigl(E_{2k+2}(\mathbb{CP}^\infty)\xrightarrow{[p^r]_F(t)\frown-}E_{2k}(\mathbb{CP}^\infty)\Bigr).
\end{aligned}$$ {.primary}

For arbitrary $E$ there is a short exact sequence
$$\small 0\!\to\!\operatorname{coker}\bigl(E_{q+1}(\mathbb{CP}^\infty)\!\xrightarrow{[p^r]_F(t)\frown-}\!E_{q-1}(\mathbb{CP}^\infty)\bigr)\!\to\! E_q(BC_{p^r})\!\to\!\ker\bigl(E_q(\mathbb{CP}^\infty)\!\xrightarrow{[p^r]_F(t)\frown-}\!E_{q-2}(\mathbb{CP}^\infty)\bigr)\!\to\!0.$$ {.computation}

This leaves an extension problem when both ends are nonzero. If cap product with $[p^r]_F(t)$ is onto in every degree, the kernel also determines the [Pontryagin product](#reference/homology-bcp?at=bcp-oriented-pontryagin).

## Details

### Explanation {.explanation}

The circle bundle of $L^{\otimes p^r}$ over $\mathbb{CP}^\infty$ has total space homotopy equivalent to $BC_{p^r}$. The first Chern class of $L^{\otimes p^r}$ is $[p^r]_F(t)$. The Thom isomorphism gives the Gysin sequence
$$\small \cdots\to E_{q+1}(\mathbb{CP}^\infty)\xrightarrow{[p^r]_F(t)\frown-}E_{q-1}(\mathbb{CP}^\infty)\to E_q(BC_{p^r})\to E_q(\mathbb{CP}^\infty)\xrightarrow{[p^r]_F(t)\frown-}E_{q-2}(\mathbb{CP}^\infty)\to\cdots .$$
Capping $\beta_i$ with $t^j$ gives $\beta_{i-j}$ for $j\le i$ and zero otherwise. If $E_*$ is even, then $E_*(\mathbb{CP}^\infty)$ is even, so one end of the short exact sequence vanishes in each degree.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
- [Lurie · Complex-oriented cohomology theories, Lecture 4](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Proposition 7 and Example 8: projective space, dual classes, and passage to the infinite projective space.
- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — §6.2, Calculation 6.2.1 and Theorem 6.2.2: the periodic resolution of a cyclic group.
