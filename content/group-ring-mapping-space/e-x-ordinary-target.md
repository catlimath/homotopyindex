---
title: 'Maps from E[X] to an ordinary ring spectrum R'
kind: Mapping spaces
browse: maps
objects: [e-bsu, bsu, e-cp, e-bcp, hz, spherical-laurent]
aliases:
  - 'maps from group rings to Eilenberg Mac Lane rings'
  - 'maps E[BSU] into HZ'
  - 'discrete targets for the group ring adjunction'
related: [e-x-algebra-mapping, ku-units-cp-bcp-mapping, spherical-group-ring-maps]
arrows:
  - {from: e-cp, to: hz, role: space}
  - {from: e-bcp, to: hz, role: space}
  - {from: e-bsu, to: hz, role: space}
  - {from: spherical-laurent, to: hz, role: space}
names:
  - algebra maps from E[X] to a discrete ring spectrum
  - maps from a spectral group ring to HR
index:
  - spectrum of units
  - strict units
  - grouplike E-infinity space
---

# Maps to ordinary rings

## Result

Let $R$ be an ordinary commutative ring, regarded as an Eilenberg–MacLane spectrum, and fix $E\to R$. For any $\mathbb E_\infty$-space $X$, the space of algebra maps is discrete. Its points correspond to monoid homomorphisms from $\pi_0 X$ to $R$ under multiplication.

If $X$ is grouplike, we have
$$\operatorname{Map}_{\mathrm{CAlg}_E}(E[X],R)
\simeq\operatorname{Hom}(\pi_0 X,R^\times)_{\mathrm{disc}}.$$ {.primary}

In particular this space is contractible whenever $X$ is connected, as for $BSU$ under Whitney sum or $\mathbb{CP}^\infty$ under tensor product of lines.

## Details

### Explanation {.explanation}

The multiplicative space $\Omega^\infty R$ is discrete, so every $\mathbb E_\infty$-map $X\to\Omega^\infty R$ factors uniquely through $\pi_0 X$. A homomorphism from a group to the multiplicative monoid of $R$ lands in $R^\times$.

### Example. $C_m$ and $BC_m$

A generator of $C_m$ must map to an $m$th root of unity. In contrast, $BC_m$ is connected, so
$$\begin{aligned}
\operatorname{Map}_{\mathrm{CAlg}_E}(E[C_m],R)&\simeq\{a\in R^\times\mid a^m=1\},\\
\operatorname{Map}_{\mathrm{CAlg}_E}(E[BC_m],R)&\simeq *.
\end{aligned}$$
For $m=2$ and $R=\mathbb Z$, the first space consists of the two points $1$ and $-1$.

## Sources

- [Ando–Blumberg–Gepner–Hopkins–Rezk · Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory](https://arxiv.org/html/1403.4320) — Propositions 5.26 and 5.39 and Theorem 5.43: the suspension-spectrum adjunction, restriction to units, and recognition of connective spectra.
- [Lurie · Higher Algebra (2017)](https://www.math.ias.edu/~lurie/papers/HA.pdf) — Propositions 7.1.3.15 and 7.1.3.18: maps from a connective commutative ring spectrum to a discrete one factor through degree zero (apply to $\Sigma^\infty_+X$ over $\mathbb S$).
