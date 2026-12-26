---
title: 'Faithful character BC_{p^r} to CP infinity'
display: '$BC_{p^r}\longrightarrow\mathbb{CP}^\infty$ · A faithful line character'
kind: Cohomology
objects: [bcp, cp, hz, cochains-bcp, cochains-cp]
aliases:
  - 'standard character of C_p'
  - 'cyclic group line bundle'
  - 'maps BCp -> CP infinity'
related: [bcp-character-homology, finite-groups-mapping-cp, bcp-general-cohomology, cp-bu-line, bu-det]
arrows:
  - {from: bcp, to: cp, role: named}
  - {from: cochains-cp, to: cochains-bcp, role: named}
names:
  - 'Faithful character BC_p to CP infinity'
  - 'The faithful character $BC_p\to\mathbb{CP}^\infty$: pullback of the first Chern class'
  - 'faithful line character BC_{p^r} to CP infinity on cohomology'
  - faithful line character BC_p to CP infinity on cohomology
  - first Chern class of a faithful cyclic character
  - name: Integral first Chern class of a faithful character of C_{p^r}
    heading: Pullback $\chi^*\colon H^*(\mathbb{CP}^\infty;\mathbb Z)\to H^*(BC_{p^r};\mathbb Z)$
  - name: Surjectivity of the BC_{p^r} character pullback in complex oriented cohomology
    heading: Pullback $\chi^*\colon E^*(\mathbb{CP}^\infty)\to E^*(BC_{p^r})$
  - name: Integral first Chern class of a faithful character of C_p
    heading: Pullback $\chi^*\colon H^*(\mathbb{CP}^\infty;\mathbb Z)\to H^*(BC_{p^r};\mathbb Z)$
  - name: Surjectivity of the BC_p character pullback in complex oriented cohomology
    heading: Pullback $\chi^*\colon E^*(\mathbb{CP}^\infty)\to E^*(BC_{p^r})$
index:
  - Euler class
  - p-series
---

# The faithful character $BC_{p^r}\to\mathbb{CP}^\infty$: pullback of the first Chern class

## Answer

The kernel of the character pullback is $([p^r]_F(t))$ for every complex orientation.

## Scope

Let $\chi\colon BC_{p^r}\to\mathbb{CP}^\infty$ classify a faithful character. Write $L$ for the tautological line bundle on $\mathbb{CP}^\infty$.

## Details

### Pullback $\chi^*\colon E^*(\mathbb{CP}^\infty)\to E^*(BC_{p^r})$

Let $E$ have complex orientation $t=c_1^E(L)$ and formal group law $F$. If $[p^r]_F(t)$ is a nonzerodivisor, the pullback is the quotient map
$$\begin{aligned}
\chi^*\colon E^*[[t]]&\longrightarrow E^*[[z]]/([p^r]_F(z)),\\
t&\longmapsto z=c_1^E(\chi^*L).
\end{aligned}$$ {.primary}

In general $\ker\chi^*=([p^r]_F(t))$, and $\chi^*$ is surjective exactly when multiplication by $[p^r]_F(t)$ is injective. In mod-$p$ cohomology, $\chi^*$ is injective with image $\mathbb F_p[c_1(\chi^*L)\bmod p]$.

### Pullback $\chi^*\colon H^*(\mathbb{CP}^\infty;\mathbb Z)\to H^*(BC_{p^r};\mathbb Z)$

For $t=c_1(L)$ and $z=c_1(\chi^*L)$, the [integral calculation](#reference/cohomology-bcp?at=bcp-hz-cohomology) gives
$$\begin{aligned}
\chi^*\colon\mathbb Z[t]&\longrightarrow\mathbb Z[z]/(p^r z),\\
t&\longmapsto z.
\end{aligned}$$ {.computation}

### Pushforward $\chi_*\colon E_*(BC_{p^r})\to E_*(\mathbb{CP}^\infty)$

For the image of $\chi_*$ and its values on integral and mod-$p$ classes, see [the faithful character on homology](#reference/homology-bcp?at=bcp-character-homology).

### Explanation {.explanation}

The [Gysin sequence](#reference/cohomology-bcp?at=bcp-general-cohomology) identifies the kernel of $\chi^*$ with the image of multiplication by $[p^r]_F(t)$ and its cokernel with the shifted kernel of that multiplication. Naturality of the first Chern class gives the formula on the generator of [projective-space cohomology](#reference/cohomology-cp?at=cp-general-cohomology). The [mapping space](#reference/classifying-mapping-spaces?at=finite-groups-mapping-cp) has one component for each character.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — Lemma 5.7 and its Gysin sequence: the map induced by the cyclic subgroup of the circle.
- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the following discussion (p. 5): the integral cohomology ring of a cyclic group.
