---
kind: Homotopy groups
objects:
  - sphere
  - johnson-wilson
  - ku-periodic
aliases:
  - E(1)-local sphere
  - L_1 S
  - pi_* L_1 S^0
  - p-local KU-local sphere
  - K-theory localization of the sphere
  - L_{E(1)} S
  - Q/Z_(p) in degree -2
  - $\pi_*L_1\mathbb{S}$ at every prime
  - Homotopy groups of $L_{E(1)}\mathbb{S}$ at every prime
related:
  - k1-sphere-odd
  - kn-rational-sphere
  - k1-k2-sphere-three
names:
  - E(1)-local sphere homotopy groups
  - Uncompleted height one local sphere
  - fibre sequence from the E(1)-local sphere to the image of J spectrum at odd primes
index:
  - chromatic fracture square
  - Prüfer group
  - rationalization
  - Adams operations
crossReferenceTitle: Homotopy groups of $L_{E(n)}\mathbb{S}$ and $L_{K(n)}\mathbb{S}$ · The $E(1)$-local sphere
title: The $E(1)$-local sphere
---

# The $E(1)$-local sphere

## Result

Fix a prime $p$ and write $L_1=L_{E(1)}$ and $D_p=\mathbb Q_p/\mathbb Z_p\cong\mathbb Q/\mathbb Z_{(p)}$. For the ordinary sphere we have
$$
\pi_d L_1\mathbb S\cong
\begin{cases}
\mathbb Z_{(p)} & d=0,\ p>2,\\
\mathbb Z_{(2)}\oplus\mathbb Z/2 & d=0,\ p=2,\\
0 & d=-1,\\
D_p & d=-2,\\
\pi_d L_{K(1)}\mathbb S & \text{otherwise}.
\end{cases}
$$ {.primary}

If we start with the $p$-complete sphere $P=\mathbb S_p^\wedge$, the only change is to replace $\mathbb Z_{(p)}$ by $\mathbb Z_p$ in degree zero. In particular, the $\mathbb Z/2$ summand at $p=2$ is still present. For either sphere the map to $L_{K(1)}\mathbb S$ is an isomorphism on all the finite summands in the [$K(1)$-local calculation](#reference/local-sphere-homotopy?at=k1-sphere-odd).

## Details

### Explanation {.explanation}

For $X=\mathbb S$ or $P$, the fracture square expresses $L_1X$ as the pullback of
$$
L_{K(1)}\mathbb S\longrightarrow
L_0L_{K(1)}\mathbb S\longleftarrow L_0X,
$$
where $L_0$ denotes rationalization. The only nonzero homotopy groups of $L_0L_{K(1)}\mathbb S$ are copies of $\mathbb Q_p$ in degrees $0$ and $-1$.

In degree zero the two maps for $X=\mathbb S$ have images $\mathbb Z_p$ and $\mathbb Q$ in $\mathbb Q_p$. Their sum is all of $\mathbb Q_p$ and their intersection is $\mathbb Z_{(p)}$. For $X=P$ the second map is already an isomorphism onto $\mathbb Q_p$, so the intersection is $\mathbb Z_p$. In either case the degree-zero torsion maps to zero and survives in the pullback.

In degree $-1$ we can take $\zeta_1$ as a basis on both sides of the rationalization map. The exact sequence of the pullback then reads
$$
0\longrightarrow\pi_{-1}L_1 X\longrightarrow
\mathbb Z_p\hookrightarrow\mathbb Q_p
\longrightarrow\pi_{-2}L_1 X\longrightarrow0.
$$

### Example. Opposite indices at an odd prime

Write $q=2(p-1)$ and let $k\ne0$. By Ravenel's injectivity result for the product pairing, generators in degrees $qk-1$ and $-qk-1$ multiply to an element of order $p^{1+\nu_p(k)}$ in $\pi_{-2}L_1\mathbb S$. For instance, at $p=3$ the product of generators in degrees $11$ and $-13$ has order nine. It vanishes after $K(1)$-localization, since $\pi_{-2}L_{K(1)}\mathbb S=0$.

## Sources

- [Ravenel · Localization with respect to certain periodic homology theories (1984)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/loc.pdf#page=42) — Theorem 8.10(b–d) and Remark 8.12 for odd primes.
- [Bousfield · The localization of spectra with respect to homology (1979)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Bousfield_LocalnSpectraHomol.pdf#page=13) — Corollary 4.5, p. 269, for the $p$-local complex $K$-theory calculation, including the orders at $p=2$.
- [Barthel and Beaudry · Chromatic structures in stable homotopy theory (2020)](https://arxiv.org/pdf/1901.09004#page=35) — §4.3, (4.18) and the calculation of $L_1(\mathbb S_p^\wedge)$ immediately following it.
