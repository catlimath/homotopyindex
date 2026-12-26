---
kind: Homotopy groups
alsoIn:
  - maps
objects:
  - sphere
  - kn
aliases:
  - The wedge decomposition of L_{K(1)}L_{K(2)}S^0 at 3
  - the bottom map of the height-two chromatic fracture square at 3
  - The bottom map of the height-two chromatic fracture square for $S^0$ at $3$, after $K(1)$-localization
  - height two chromatic splitting at the prime 3
  - K(1)-localized bottom fracture arrow at 3
  - $L_{K(1)}L_1S^0\to L_{K(1)}L_1L_{K(2)}S^0$ at $p=3$
  - The height-two splitting and the bottom fracture map at $3$
  - The height-two chromatic splitting at 3 and the bottom fracture map after K(1)-localization
  - $L_{K(1)}L_{K(2)}\mathbb{S}$ at $p=3$
  - The wedge decomposition of $L_{K(1)}L_{K(2)}\mathbb{S}$ at $p=3$
legacy: proposal
names:
  - L_K(1)L_K(2)S at 3
  - chromatic splitting at height two and prime 3
index:
  - chromatic splitting
  - zeta classes
  - rationalization
crossReferenceTitle: Chromatic splitting of $L_{K(2)}\mathbb{S}$ · The splitting of $L_1 L_{K(2)}\mathbb S$
title: The splitting of $L_1 L_{K(2)}\mathbb S$
---

# The splitting of $L_1 L_{K(2)}\mathbb S$

## Result

Let $P=\mathbb S_p^\wedge$ and $X=L_{K(2)}P\simeq L_{K(2)}\mathbb S$. With $L_i=L_{E(i)}$, write $A=L_1P$ and $R=L_0P\simeq\mathbb Q_p$. At every prime there is an equivalence of spectra
$$
\begin{aligned}
L_1X\simeq{}& A\oplus\Sigma^{-1}A\\
&{}\oplus\Sigma^{-3}R\oplus\Sigma^{-4}R\\
&{}\oplus
\begin{cases}
0 & p>2,\\
\Sigma^{-2}M\oplus\Sigma^{-3}M & p=2.
\end{cases}
\end{aligned}
$$ {.primary}

Under this equivalence the canonical map $A\to L_1X$ includes the first summand. The inclusions of $A$ and $\Sigma^{-1}A$ are induced by the unit and the reduced determinant class $\zeta_2\in\pi_{-1}X$, respectively. At $p=2$ we also need two desuspensions of $M=L_1V(0)$, where $V(0)=\operatorname{cofib}(2\colon\mathbb S\to\mathbb S)$ is the mod $2$ Moore spectrum.

## Details

### Recovering the $E(2)$-local sphere {.paragraph}

Write $L_1X\simeq A\oplus C$, with $C$ the complement of the first summand. Projecting onto $C$ after localization gives a fiber sequence
$$
L_2P\longrightarrow X
\xrightarrow{\ \mathrm{pr}_C\circ\ell_1\ } C,
$$
where $\ell_1\colon X\to L_1X$ denotes localization. In particular, the fiber of $L_2P\to X$ is $\Sigma^{-1}C$, which at odd primes is
$$
\Sigma^{-2}A\oplus\Sigma^{-4}R\oplus\Sigma^{-5}R.
$$
At $p=2$ there are two further summands, $\Sigma^{-3}M$ and $\Sigma^{-4}M$.

### Explanation {.explanation}

The chromatic fracture square is a homotopy pullback
$$
\begin{array}{ccc}
L_2P & \longrightarrow & X\\
\downarrow && \downarrow\mathrlap{\ \ell_1}\\
A & \longrightarrow & L_1 X.
\end{array}
$$
Since the bottom arrow includes $A$ as the fiber of the projection $L_1X\to C$, its pullback along $\ell_1$ identifies $L_2P$ with the fiber of $\mathrm{pr}_C\circ\ell_1$. To compute the homotopy groups of $L_2P$ from this sequence one still needs to know how this composite acts on the homotopy groups of $X$.

### Example. Degree $-3$

With $D_p=\mathbb Q_p/\mathbb Z_p$, the splitting gives
$$
\pi_{-3} L_1X\cong
\begin{cases}
\mathbb Q_p\oplus D_p & p>2,\\
\mathbb Q_2\oplus D_2\oplus(\mathbb Z/2)^3 & p=2.
\end{cases}
$$
The summands $\Sigma^{-3}R$ and $\Sigma^{-1}A$ contribute $\pi_0R=\mathbb Q_p$ and $\pi_{-2}A=D_p$, respectively, by the [$E(1)$-local calculation](#reference/local-sphere-homotopy?at=e1-local-sphere).

At $p=2$ the Moore spectrum is rationally trivial, so $M\simeq L_{K(1)}V(0)$. For $i=-1,0$ the group $\pi_{i-1}L_{K(1)}\mathbb S$ has no $2$-torsion. In these two degrees the cofiber sequence for multiplication by $2$ on the [$K(1)$-local sphere](#reference/local-sphere-homotopy?at=k1-sphere-odd) therefore gives $\pi_iM\cong(\pi_i L_{K(1)}\mathbb S)/2$. Thus $\pi_{-1}M\cong\mathbb Z/2$ and $\pi_0M\cong(\mathbb Z/2)^2$, accounting for all three copies of $\mathbb Z/2$.

## Sources

- [Barthel and Beaudry · Chromatic structures in stable homotopy theory (2020)](https://arxiv.org/pdf/1901.09004#page=48) — Theorem 6.7, Remark 6.8, and the fiber sequence following it. The example follows from §4.3 and Theorem 6.7.
- [Hovey · Bousfield localization functors and Hopkins' chromatic splitting conjecture (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/chromatic-splitting.pdf#page=17) — §4, the calculation at $p>3$ before Conjecture 4.2, in terms of the fiber.
- [Goerss, Henn, and Mahowald · The rational homotopy of the $K(2)$-local sphere and the chromatic splitting conjecture for the prime 3 and level 2 (2014)](https://arxiv.org/pdf/1210.7031#page=15) — Theorems 1.2 and 5.11.
- [Beaudry, Goerss, and Henn · Chromatic splitting for the $K(2)$-local sphere at $p=2$ (2022)](https://arxiv.org/pdf/1712.08182#page=4) — (1.1.5), Theorem 1.1.6, the discussion of Conjecture 1.1.10, and Theorem 8.5.1.
