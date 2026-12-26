---
title: CP∞ → HP∞ · Quaternionic span
kind: Homology
browse: maps
objects:
  - cp
  - hp
  - e-cp
  - e-hp
  - cochains-cp
  - cochains-hp
aliases:
  - CP infinity to HP infinity
  - CP∞ → HP∞
  - quaternionification of a line
  - CP to HP map
  - twistor fibration
  - maximal torus BSp(1)
  - $\mathbb{CP}^\infty\to\mathbb{HP}^\infty$ · Quaternionic span
related:
  - cp-hp-span-cohomology
  - hp-general-homology
  - hp-general-cohomology
  - bsp-bu-homology
arrows:
  - from: cp
    to: hp
    role: named
  - from: e-cp
    to: e-hp
    role: named
  - from: cochains-hp
    to: cochains-cp
    role: named
names:
  - Quaternionic span map in homology
  - Quaternionification CP infinity to HP infinity on homology
  - Integral homology map from CP^(2m+1) to HP^m by quaternionic span
index:
  - formal inverse
  - second Chern class
  - Kronecker pairing
---

# The map from complex projective space

## Result

For $m\geq 0$ the twistor map $j_m\colon\mathbb{CP}^{2m+1}\to\mathbb{HP}^m$ sends a complex line in $\mathbb H^{m+1}$ to its quaternionic span. The colimit of the $j_m$ is the map $j_\infty$ induced by the inclusion of the maximal torus $\mathrm U(1)\subset\mathrm{Sp}(1)$.

Let $E$ be a complex-oriented homotopy commutative ring spectrum with formal group law $F$. For the tautological complex line $L$ and quaternionic line $\mathcal H$ write $x=c_1^E(L)$ and $q_E=-c_2^E(\mathcal H)$, regarding $\mathcal H$ as a complex two-plane. Let $\beta_k$ be dual to $x^k$ and $\gamma_i$ dual to $q_E^i$.

The induced maps are split surjections of $E_*$-modules. Writing $[t^k]$ for the coefficient of $t^k$, we have
$$
\begin{aligned}
(j_m)_*\colon E_*(\mathbb{CP}^{2m+1})&\longrightarrow E_*(\mathbb{HP}^m)\\
E_*\{\beta_0,\ldots,\beta_{2m+1}\}&\longrightarrow E_*\{\gamma_0,\ldots,\gamma_m\},\\[4pt]
(j_\infty)_*\colon E_*(\mathbb{CP}^\infty)&\longrightarrow E_*(\mathbb{HP}^\infty)\\
E_*\{\beta_0,\beta_1,\ldots\}&\longrightarrow E_*\{\gamma_0,\gamma_1,\ldots\},\\[4pt]
\beta_k&\longmapsto\sum_{i=0}^{\lfloor k/2\rfloor}
\bigl([t^k](-t[-1]_F(t))^i\bigr)\gamma_i.
\end{aligned}
$$ {.primary}

In ordinary homology, and more generally whenever $[-1]_F(t)=-t$, this reduces to
$$
\begin{aligned}
\beta_{2i}&\longmapsto\gamma_i,\\
\beta_{2i+1}&\longmapsto 0.
\end{aligned}
$$

## Details

### Explanation {.explanation}

For either map $j$ the coefficient of $\gamma_i$ in $j_*\beta_k$ is $\langle j^*(q_E^i),\beta_k\rangle$. Since the [pullback of the quaternionic class](#reference/cohomology-hp?at=cp-hp-span-cohomology) is $-x[-1]_F(x)$, this is the coefficient of $x^k$ in $(-x[-1]_F(x))^i$.

The series begins with $x^{2i}$, so $j_*\beta_{2i}$ is $\gamma_i$ plus a linear combination of the $\gamma_j$ with $j<i$. In particular, $j_*$ restricts to an isomorphism from the span of the even-indexed $\beta_{2i}$ onto the target.

### Example. $\mathrm{KU}$-homology

Take the Bott class $u\in\pi_2\mathrm{KU}$ represented by $[L]-1$ on $\mathbb{CP}^1$. In the coordinate $x=u^{-1}([L]-1)$ we have $-t[-1]_F(t)=t^2/(1+ut)$. Expanding this series and its square through degree four gives the following images under $(j_\infty)_*$.
$$
\begin{aligned}
\beta_2&\longmapsto\gamma_1,\\
\beta_3&\longmapsto-u\gamma_1,\\
\beta_4&\longmapsto\gamma_2+u^2\gamma_1.
\end{aligned}
$$

Already for $\mathbb{CP}^3\to\mathbb{HP}^1$ the cubic term $-ut^3$ survives, so $\beta_2$ maps to $\gamma_1$ and $\beta_3$ to $-u\gamma_1$.

## Sources

- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — Theorems 1.1(a) and 1.5(a), (1.3)–(1.4), and §3, p. 7 of the author’s version. The finite formula and the $\mathrm{KU}$ images follow by coefficient extraction.
- [Devalapurkar · Topological Hochschild homology, truncated Brown-Peterson spectra, and a topological Sen operator (2023)](https://arxiv.org/pdf/2303.17344#page=79) — Preprint, (62) in the proof of Proposition A.12, for the finite twistor maps.
