---
kind: Coefficients
objects:
  - tmf-full-two-periodic
  - tmf-full-two-compactified
  - tmf0-2-periodic
aliases:
  - periodic TMF(2) coefficients
  - full level two discriminant
  - Legendre parameter TMF(2)
  - The periodic coefficient ring $\pi_*\mathrm{TMF}(2)$
  - The $S_3$-action and restriction from $\Gamma_0(2)$
  - S3 action on TMF(2)
  - GL2(F2) on full level two
  - Tmf(2) action on negative classes
  - restriction from Gamma0(2) to Gamma(2)
related:
  - tmf-full-two-compactified
  - tmf0-2-coefficients
names:
  - Legendre parameter in π_0 TMF(2)
  - TMF(2)
  - periodic full level two coefficients
  - GL_2(F_2) action on full level two
  - restriction from TMF_0(2) to TMF(2)
  - symmetric group action on TMF(2)
index:
  - Legendre parameter
  - modular discriminant
  - suspension period
  - level structure
  - invariant ring
  - contragredient representation
alsoIn:
  - maps
crossReferenceTitle: TMF with level $\Gamma_0(2)$ or $\Gamma(2)$ structure · Full level two
title: Full level two
---

# Full level two

## Result

A full level two structure on $E$ amounts to an ordering of the three nonzero points of $E[2]$. If $x_0,x_1,x_2$ are their $x$-coordinates, write $\lambda_i=x_i-x_0$. Over $R=\mathbb Z[1/2]$ we have

$$
\begin{gathered}
\begin{aligned}
\pi_*\mathrm{tmf}(2)&=R[\lambda_1,\lambda_2],\\
\pi_*\mathrm{TMF}(2)&=R[\lambda_1,\lambda_2,\Delta^{-1}],
\end{aligned}\\[3pt]
\Delta=16\lambda_1^2\lambda_2^2(\lambda_1-\lambda_2)^2.
\end{gathered}
$$ {.primary}

Both generators have degree $4$. Completing the square in $y$ and translating $x_0$ to zero puts the curve in the form $y^2=x(x-\lambda_1)(x-\lambda_2)$ with invariant differential $dx/(2y)$.

## Details

### Period four {.paragraph}

Inverting $\Delta$ makes each of $\lambda_1,\lambda_2,\lambda_1-\lambda_2$ a unit. Taking $\lambda_2$ as the periodicity generator and writing $s=\lambda_1/\lambda_2$, we get

$$
\begin{aligned}
\pi_0\mathrm{TMF}(2)&=R[s^{\pm1},(s-1)^{-1}],\\
\pi_*\mathrm{TMF}(2)&=\pi_0\mathrm{TMF}(2)[\lambda_2^{\pm1}].
\end{aligned}
$$

### Change of basis {.paragraph}

The group $\mathrm{GL}_2(\mathbb F_2)\cong S_3$ acts by permuting the three points. Since we measure each difference from the first point, $g\lambda_i=\lambda_{g(i)}-\lambda_{g(0)}$, where $\lambda_0=0$. In particular,

$$
\begin{aligned}
(12)\colon\quad(\lambda_1,\lambda_2)&\longmapsto(\lambda_2,\lambda_1),\\
(012)\colon\quad(\lambda_1,\lambda_2)&\longmapsto(\lambda_2-\lambda_1,-\lambda_1).
\end{aligned}
$$

### Descent {.paragraph}

Forgetting the ordering gives $\mathrm{TMF}[1/2]\simeq\mathrm{TMF}(2)^{hS_3}$. In the homotopy fixed point spectral sequence, the [torsion at $p=3$](#reference/topological-modular-forms?at=tmf-torsion-three) occurs in positive filtration. Even in filtration zero some invariants fail to survive. For instance, $\Delta$ is $S_3$-invariant, but only multiples of $3\Delta$ in $R\Delta$ lift to $\mathrm{TMF}[1/2]$.

## Sources

- [Stojanoska · Duality for topological modular forms (2012)](https://arxiv.org/pdf/1105.3968#page=15) — Equation (12), Proposition 7.1, Lemma 7.3, Proposition 8.1, and §11.1.
- [Mathew and Stojanoska · The Picard group of topological modular forms via descent theory (2016)](https://arxiv.org/pdf/1409.7702#page=39) — §8.1, equation (8.1) and the proof of Theorem 8.1.3.
- [Carrick, Davies, and van Nigtevecht · The descent spectral sequence for topological modular forms (preprint, 2026)](https://arxiv.org/pdf/2412.01640#page=84) — Proposition 7.2 for the obstruction at $p=3$.
