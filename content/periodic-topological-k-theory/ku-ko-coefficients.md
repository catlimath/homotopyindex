---
objects:
  - ko-periodic
  - ku-periodic
aliases:
  - KU coefficients
  - KO coefficients
  - homotopy groups of KU
  - homotopy groups of KO
  - Bott periodicity table
  - complexification KO to KU
  - realification KU to KO
  - Coefficients, complexification, and realification
  - Complexification and realification between $\pi_*KO$ and $\pi_*KU$ in each degree modulo eight
related:
  - connective-wood-sequence
  - ku-p-adams-bott
  - ko-psi-three
legacy: proposal
names:
  - pi_* KU
  - pi_* KO
  - homotopy groups of KU
  - homotopy groups of KO
  - KO coefficient groups and ring
  - KU coefficient groups and ring
index:
  - Bott periodicity
  - complexification
  - realification
  - stable Hopf map
kind: Coefficients
crossReferenceTitle: Periodic real and complex $K$-theory · $\mathrm{KO}$ and $\mathrm{KU}$ · Coefficient rings
title: Coefficient rings
---

# Coefficient rings

## Result

With the grading $E_n=\pi_n E=E^{-n}(*)$, the integral coefficient rings are

$$
\begin{aligned}
\mathrm{KU}_* &\cong \mathbb Z[u^{\pm1}],\\
\mathrm{KO}_* &\cong
\mathbb Z[\eta,\alpha,\beta^{\pm1}]/(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta).
\end{aligned}
$$ {.primary}

For the complex Bott class we take $u=[L]-1\in\mathrm{KU}_2$, where $L$ is the tautological line on $\mathbb{CP}^1$. We choose the signs of $\alpha\in\mathrm{KO}_4$ and the real Bott class $\beta\in\mathrm{KO}_8$ so that under [complexification](#reference/periodic-topological-k-theory?at=ku-ko-comparison) we have $c(\alpha)=2u^2$ and $c(\beta)=u^4$. The class $\eta\in\mathrm{KO}_1$ is the image of the stable Hopf map under the unit.

## Table

One period of the coefficient groups, with complexification $c$ and realification $r$.

Data: [ku-ko-coefficients.csv](ku-ko-coefficients.csv)

## Details

### Homotopy groups {.paragraph}

For $k\in\mathbb Z$ we have $\mathrm{KU}_{2k}=\mathbb Z\{u^k\}$ and $\mathrm{KU}_{2k+1}=0$. In real $K$-theory, writing the degree as $8k+j$ with $0\leq j<8$, we have

$$
\mathrm{KO}_{8k+j}=
\begin{cases}
\mathbb Z\{\beta^k\} & j=0,\\
\mathbb Z/2\{\eta\beta^k\} & j=1,\\
\mathbb Z/2\{\eta^2\beta^k\} & j=2,\\
\mathbb Z\{\alpha\beta^k\} & j=4,\\
0 & j=3,5,6,7.
\end{cases}
$$

In nonnegative degrees the groups and their products agree with those of the [connective covers](#reference/connective-topological-k-theory?at=ko-connective-coefficients).

### Periodicity after inverting $2$ {.paragraph}

Since $\alpha^2=4\beta$, the image of multiplication by $\alpha$ from $\mathrm{KO}_4$ to $\mathrm{KO}_8$ is only $4\mathrm{KO}_8$. Once we invert $2$, we have a unit $\alpha/2$ of degree $4$ whose square is $\beta$. Under complexification $\alpha/2$ maps to $u^2$, giving $\mathrm{KO}_*[1/2]\cong\mathbb Z[1/2][u^{\pm2}]$.

## Sources

- [Atiyah, Bott, and Shapiro · Clifford modules (1964)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/abs.pdf#page=13) — Theorems 6.9–6.10, (6.11), and Theorem 11.5 with its proof, for the nonnegative degrees and the choice of generators.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=35) — §5.3, proof of Proposition 5.3.1, for both periodic rings and the Hopf class. The description after inverting $2$ follows from the presentation.
