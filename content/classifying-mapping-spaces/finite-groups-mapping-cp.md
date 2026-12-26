---
title: Mapping spaces from finite groups to the line-bundle classifying space
kind: Mapping spaces
browse: maps
objects: [ba-finite, bcp, cp, hz]
aliases:
  - 'Map(BA,CP infinity)'
  - 'maps BA to BU(1)'
  - 'characters of finite abelian groups'
  - 'H^2 BA integral'
  - 'line bundles on BA'
  - 'Map(BC_p,CP infinity)'
  - 'components of the mapping space BCp to BU(1)'
  - 'based mapping space BCp CP∞'
related: [bcp-line-map, bcp-hz-cohomology, bu-det]
arrows:
  - {from: ba-finite, to: cp, role: space}
  - {from: bcp, to: cp, role: space}
names:
  - Map(BG,CP∞) for finite G
  - line bundle mapping space of a finite group
  - name: First Chern class isomorphism from finite group line characters to H^2(BG;Z)
    heading: Components labeled by characters
index:
  - line characters
  - first Chern class
  - exponential sequence
  - evaluation fibration
---

# $BG\to BU(1)$

## Result

For a finite group $G$, every complex line bundle on $BG$ comes from a character of $G$. Let $L_\chi$ be the line bundle associated to $\chi\colon G\to U(1)$. Under the identification $BU(1)\simeq\mathbb{CP}^\infty$, the map $B\chi$ classifies $L_\chi$. Give $\operatorname{Hom}(G,U(1))$ the discrete topology.

$$\begin{aligned}
\operatorname{Map}_*(BG,BU(1))&\simeq\operatorname{Hom}(G,U(1)),\\
\operatorname{Map}(BG,BU(1))&\simeq\operatorname{Hom}(G,U(1))\times BU(1).
\end{aligned}$$ {.primary}

## Details

### Components labeled by characters {.paragraph}

The first Chern class gives the isomorphism
$$\begin{aligned}
\operatorname{Hom}(G,U(1))&\xrightarrow{\ \sim\ }H^2(BG;\mathbb Z)\\
\chi&\longmapsto c_1(L_\chi).
\end{aligned}$$

### Explanation {.explanation}

This is the connecting map for $\mathbb Z\to\mathbb R\xrightarrow{\exp(2\pi i\,{-})}U(1)$ in group cohomology. It is an isomorphism since $H^i(G;\mathbb R)=0$ for $i>0$.

Since $BU(1)\simeq K(\mathbb Z,2)$, the based mapping space has homotopy groups $\widetilde H^{2-i}(BG;\mathbb Z)$ in degrees $i>0$. These vanish by connectedness and $H^1(BG;\mathbb Z)=\operatorname{Hom}(G,\mathbb Z)=0$. Tensoring a line bundle with the dual of its value at the basepoint splits off the $BU(1)$ factor.

### Example. $BC_m$

Let $\chi$ send a generator of $C_m$ to $e^{2\pi i/m}$ and put $L=L_\chi$. The $m$ components are indexed by
$$\chi^j\longmapsto L^{\otimes j}\longmapsto j\,c_1(L)\in H^2(BC_m;\mathbb Z)\cong\mathbb Z/m.$$
These same line bundles give the [maps of commutative $\mathrm{KU}$-algebras $\mathrm{KU}[BC_m]\to\mathrm{KU}$](#reference/group-ring-mapping-space?at=ku-units-cp-bcp-mapping).

## Sources

- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — Proposition 6.1.10, Exercise 6.1.6, and Corollary 6.4.6: real cohomology vanishes in positive degree and integral degree two classifies characters; §6.2: cyclic groups and their periodic resolutions.
- [Smrekar · CW towers and mapping spaces](https://users.fmf.uni-lj.si/smrekar/research/CW_Tow_Map_Revised_2.pdf) — the paragraph before Proposition 7.1 and the proof of Proposition 7.4, evaluation and homotopy groups of maps into Eilenberg–Mac Lane spaces; Proposition 7.4(ii): CW type of these mapping spaces.
