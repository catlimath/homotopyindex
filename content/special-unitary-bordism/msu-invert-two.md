---
kind: Coefficients
objects:
  - msu
aliases:
  - MSU invert 2
  - SU bordism away from 2
  - Novikov SU bordism ring
  - Milnor number SU generators
  - Polynomial generators of $\pi_*\mathrm{MSU}[1/2]$
  - MSU · Polynomial generators after inverting 2
names:
  - MSU generators away from 2
  - special unitary bordism with 2 inverted
  - Divisibility of the K3 square in degree eight SU bordism
index:
  - Milnor number
  - K3 surface
  - Chern numbers
  - indecomposables
crossReferenceTitle: Special unitary bordism $\mathrm{MSU}_*$ · Polynomial generators away from $2$
title: Polynomial generators away from $2$
---

# Polynomial generators away from $2$

## Result

$$
\begin{gathered}
MSU_*[1/2]\cong\mathbb Z[1/2][y_2,y_3,\ldots],\\
|y_n|=2n \quad(n\ge 2).
\end{gathered}
$$ {.primary}

For a stably complex $2n$-manifold $M$, write $s_n[M]$ for the characteristic number associated to the power sum $\sum_i x_i^n$ in the Chern roots of the stable tangent bundle. For $n\ge2$, a class in $MSU_{2n}[1/2]$ can serve as $y_n$ precisely when its $s_n$ is a unit of $\mathbb Z[1/2]$ times

$$
\begin{cases}
p & n=p^r\text{ or }n+1=p^r,\\
1 & \text{otherwise},
\end{cases}
$$

where $p$ is an odd prime and $r\ge1$.

## Details

### Forgetting to complex bordism {.paragraph}

When $n+1=p^r$, the same factor of $p$ occurs in the generator test for $MU$. When $n=p^r$, the factor of $p$ comes from the map on indecomposables.

Write $Q$ for the positive-degree ideal modulo its square. For $n\ge2$ we can choose a polynomial generator $a_n\in MU_{2n}[1/2]$ so that forgetting the determinant trivialization induces

$$
\begin{aligned}
Q_{2n}(MSU_*[1/2])&\longrightarrow Q_{2n}(MU_*[1/2]),\\
\bar y_n&\longmapsto \ell_n\bar a_n,
\end{aligned}
$$

where $\ell_n=p$ if $n$ is a power of an odd prime $p$ and $\ell_n=1$ otherwise.

### Explanation {.explanation}

Since $s_n$ vanishes on products of positive-dimensional classes, we can compute $\ell_n$ by comparing $s_n[y_n]$ with $s_n[a_n]$. Up to a unit, $s_n[a_n]$ is $p$ when $n+1$ is an odd prime power $p^r$ and $1$ otherwise.

For $n=p^r$ one can also see directly why $p$ divides $s_n[M]$ for an $SU$-manifold $M$. In cohomology modulo $p$ we have $\sum_i x_i^n=(\sum_i x_i)^n=c_1^n=0$.

### Minimum integral values {.paragraph}

For integral classes in $MSU_{2n}$ the least positive value of $|s_n|$ is

$$
\begin{cases}
48 & n=2,\\
m_{n-1}m_n & n\ge 3\text{ odd},\\
2m_{n-1}m_n & n\ge 4\text{ even},
\end{cases}
$$

where $m_j=p$ if $j+1$ is a power of a prime $p$, now including $2$, and $m_j=1$ otherwise.

### Example. A K3 surface and the almost complex six-sphere

For a complex K3 surface $M$ we have $c_2[M]=24$, so $s_2[M]=-48$. For the almost complex sphere $S^6=G_2/SU(3)$ we have $s_3[S^6]=3c_3[S^6]=6$. Thus we can take $y_2=[M]$ and $y_3=[S^6]$. Although both power sums are divisible by $3$, the K3 surface maps to a generator of the $MU$-indecomposables after inverting $2$, whereas the sphere maps to three times a generator.

## Sources

- [Chernykh, Limonchenko, and Panov · SU-bordism: structure results and geometric representatives (2019)](https://arxiv.org/pdf/1903.07178) — Theorems 1.5 and 2.1, Proposition 2.2, equations (6.5)–(6.6), Theorem 7.1, and Examples 13.1–13.2.
- [Abramyan · Homology of the MSU Spectrum (2022)](https://arxiv.org/pdf/2108.12713) — Theorems 4.1 and 5.2 and Corollary 5.3 in the linked version.
