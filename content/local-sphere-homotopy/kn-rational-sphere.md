---
objects:
  - sphere
  - kn
alsoIn:
  - groups
legacy: proposal
names:
  - L_0 L_K(n) S
  - Rational homotopy of the K(n)-local sphere
index:
  - exterior algebra
  - zeta classes
aliases:
  - $\pi_*(L_{K(n)}\mathbb{S})\otimes\mathbb Q$ for $n\ge1$
  - The generator degrees and products in $\pi_*(L_{K(n)}\mathbb{S})\otimes\mathbb Q$
kind: Homotopy groups
crossReferenceTitle: Homotopy groups of $L_{E(n)}\mathbb{S}$ and $L_{K(n)}\mathbb{S}$ · Rational homotopy at every height
title: Rational homotopy at every height
---

# Rational homotopy at every height

## Result

At any prime $p$ and height $n\ge1$ there is an isomorphism of graded $\mathbb Q$-algebras
$$
\begin{gathered}
\pi_* L_{K(n)}\mathbb S\otimes\mathbb Q
\cong\Lambda_{\mathbb Q_p}(x_1,\ldots,x_n),\\
|x_i|=1-2i.
\end{gathered}
$$ {.primary}

We can take $x_1$ to be the reduced determinant class $\zeta_n$, where the subscript denotes the height. Since a basis consists of the squarefree monomials in the $x_i$, the dimension over $\mathbb Q_p$ in degree $-d$ is the number of subsets of $\{1,3,\ldots,2n-1\}$ whose elements sum to $d$. The bottom class $x_1\cdots x_n$ lies in degree $-n^2$.

## Details

### Rationalizing the chromatic tower {.paragraph}

At height zero $L_{K(0)}=L_0$ is rationalization. For every $n\ge0$, $L_n=L_{E(n)}$ preserves rational homotopy, so
$$
\begin{aligned}
L_0 L_n\mathbb S &\simeq \mathbb Q,\\
L_0 L_n(\mathbb S_p^\wedge)&\simeq\mathbb Q_p.
\end{aligned}
$$
Here $\mathbb Q$ and $\mathbb Q_p$ denote Eilenberg–MacLane spectra concentrated in degree zero.

### Explanation {.explanation}

In the rationalized descent spectral sequence for $L_{K(n)}\mathbb S$, the terms of nonzero internal degree vanish by the action of the central units. Barthel, Schlank, Stapleton, and Weinstein show that after inverting $p$ the inclusion of the Witt vector constants induces an isomorphism on this cohomology. The resulting exterior algebra has generators in cohomological degrees $2i-1$. Since the internal degree is zero, these give classes in homotopy degrees $1-2i$.

### Example. Two classes in one stem

At height four there are two ways to write $8$ as a sum of distinct elements of $\{1,3,5,7\}$, namely $1+7$ and $3+5$. Thus $x_1x_4$ and $x_2x_3$ form a basis of $\pi_{-8}L_{K(4)}\mathbb S\otimes\mathbb Q\cong\mathbb Q_p^2$.

## Sources

- [Barthel, Schlank, Stapleton, and Weinstein · On the rationalization of the $K(n)$-local sphere (preprint, 2024)](https://arxiv.org/pdf/2402.00960#page=2) — Theorem A and §2.6, especially Proposition 2.6.3.
- [Barthel and Beaudry · Chromatic structures in stable homotopy theory (2020)](https://arxiv.org/pdf/1901.09004#page=9) — §2, pp. 9–10 on the localizations, and §3, Definition 3.16 through Remark 3.20 and (3.33) on the determinant.
