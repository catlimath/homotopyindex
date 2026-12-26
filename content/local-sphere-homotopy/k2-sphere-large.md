---
kind: Homotopy groups
objects:
  - kn
  - sphere
aliases:
  - K(2)-local sphere integral homotopy groups at large odd primes
  - Shimomura Yabe Behrens height two local sphere
  - K2 local sphere torsion orders and stems
  - $\pi_*L_{K(2)}\mathbb{S}$ at $p\ge5$
  - Integral homotopy groups of $L_{K(2)}\mathbb{S}$ at $p\ge5$
names:
  - Homotopy groups of the K(2)-local sphere at large primes
  - K(2)-local sphere at p at least five
  - homotopy group of the K(2)-local sphere in stem 38 at 5
index:
  - p-primary torsion
  - zeta classes
crossReferenceTitle: Homotopy groups of $L_{E(n)}\mathbb{S}$ and $L_{K(n)}\mathbb{S}$ · Integral groups near degree zero at height two
title: Integral groups near degree zero at height two
---

# Integral groups near degree zero at height two

## Result

Suppose $p\ge5$ and put $q=2(p-1)$. In the range $-q<d<q-4$ the homotopy groups of the $K(2)$-local sphere are
$$
\pi_d L_{K(2)}\mathbb S\cong
\begin{cases}
\mathbb Z_p & d=0,-1,-3,-4,\\
0 & \text{otherwise in this range}.
\end{cases}
$$ {.primary}

We can take $1,\zeta_2,\rho,\zeta_2\rho$ as generators in degrees $0,-1,-3,-4$, respectively, where $\zeta_2$ is the reduced determinant class.

## Details

### The $E(2)$-local sphere {.paragraph}

Write $L_2=L_{E(2)}$ and $D_p=\mathbb Q_p/\mathbb Z_p$. In the same range we have
$$
\pi_d L_2\mathbb S\cong
\begin{cases}
\mathbb Z_{(p)} & d=0,\\
D_p\oplus D_p & d=-4,\\
D_p & d=-5,\\
0 & \text{otherwise in this range}.
\end{cases}
$$ {.computation}

If we first complete the sphere at $p$, the group in degree zero becomes $\mathbb Z_p$ and the others in this range are unchanged. The [calculation in all other stems](#reference/local-sphere-homotopy?at=e2-sphere-large) gives the finite summands at $p\ge5$.

### Explanation {.explanation}

Let $E=E_2$ be Morava $E$-theory and $\mathbb G_2$ the extended Morava stabilizer group. For $p\ge5$ the descent spectral sequence
$$
H_c^s(\mathbb G_2,E_t)\Longrightarrow\pi_{t-s}L_{K(2)}\mathbb S
$$
collapses, and the only nonzero terms have $0\le s\le4$ and $q\mid t$. Thus a term with $t\ge q$ can contribute only in degrees at least $q-4$, and one with $t\le -q$ only in degrees at most $-q$. In between, we need just the cohomology of $E_0$. The inclusion of the Witt vector constants $W(\mathbb F_{p^2})\to E_0$ induces an isomorphism on this cohomology, which is exterior over $\mathbb Z_p$ on classes of degrees $1$ and $3$.

For the completed sphere $P=\mathbb S_p^\wedge$, the [height-two splitting](#reference/chromatic-splitting?at=k1-k2-sphere-three) gives a fiber sequence
$$
\begin{aligned}
L_2 P&\longrightarrow L_{K(2)}\mathbb S\longrightarrow C,\\
C&=\Sigma^{-1}L_1P\oplus\Sigma^{-3}\mathbb Q_p
\oplus\Sigma^{-4}\mathbb Q_p.
\end{aligned}
$$
Here $L_1=L_{E(1)}$ and $\mathbb Q_p$ denotes an Eilenberg–MacLane spectrum. By the [height-one calculation](#reference/local-sphere-homotopy?at=e1-local-sphere), the summand $\Sigma^{-1}L_1P$ contributes a copy of $\mathbb Z_p$ in degree $-1$ and a copy of $D_p$ in degree $-3$. The class $\zeta_2$ maps to the desuspended unit, so the map in degree $-1$ is an isomorphism.

The map $L_{K(2)}\mathbb S\to C$ is a rational isomorphism in degrees $-3$ and $-4$ because the omitted summand $L_1P$ has rational homotopy only in degree zero. In degree $-3$ the map is
$$
\mathbb Z_p\longrightarrow\mathbb Q_p\oplus D_p.
$$
Projection onto $\mathbb Q_p$ identifies $\mathbb Z_p$ with a lattice. Thus the summand $D_p$ injects into the cokernel, and the quotient by this subgroup is another copy of $D_p$. Since the subgroup is divisible, the extension splits, giving $D_p\oplus D_p$ in degree $-4$ of the fiber.

In degree $-4$ the target is just $\mathbb Q_p$, so the lattice has cokernel $D_p$, giving a single copy in degree $-5$ of the fiber. Finally, for the ordinary sphere, rational fracture replaces $\mathbb Z_p$ in degree zero by $\mathbb Z_p\cap\mathbb Q=\mathbb Z_{(p)}$.

### Example. A difference at $p=2$

At $p=2$ there is torsion even in degree $-3$. Beaudry, Goerss, and Henn find
$$
\pi_{-3}L_{K(2)}\mathbb S\cong
\mathbb Z_2\oplus\mathbb Z/2
\qquad (p=2).
$$
In their notation $4e$ detects a generator of the free summand, while $\zeta_2\widetilde\chi$ detects the element of order two. Here $\widetilde\chi$ is the integral Bockstein of the sign character of the determinant.

## Sources

- [Behrens · The homotopy groups of $S_{E(2)}$ at $p\ge5$ revisited (2012)](https://arxiv.org/pdf/1002.0807#page=27) — Theorems 7.6–7.7 and Remark 7.8. The range above is deduced using descent and fracture.
- [Barthel and Beaudry · Chromatic structures in stable homotopy theory (2020)](https://arxiv.org/pdf/1901.09004#page=26) — Corollary 3.27, Figure 3.30, the discussion preceding Conjecture 3.31, and Theorem 6.7.
- [Hovey · Bousfield localization functors and Hopkins' chromatic splitting conjecture (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/chromatic-splitting.pdf#page=17) — §4, the height-two calculation immediately before Conjecture 4.2.
- [Beaudry, Goerss, and Henn · Chromatic splitting for the $K(2)$-local sphere at $p=2$ (2022)](https://arxiv.org/pdf/1712.08182#page=72) — Definition 5.1.1 and Remark 9.1.10 for degree $-3$ at $p=2$.
