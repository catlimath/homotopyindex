---
objects:
  - en
related:
  - chromatic-coefficients
  - kn-two-periodic
  - en-completed-hopf-algebroid
  - en-stable-operations
  - en-cp-action-height-p-minus-one
  - en-teichmuller-action
legacy: proposal
names:
  - Lubin–Tate deformation ring
  - Morava E coefficient ring
  - Universal deformation ring of the Honda formal group
  - pi_* E_n
index:
  - Lubin–Tate deformation
  - Witt vectors
  - even periodicity
  - Honda formal group
aliases:
  - The coefficients of $E_n$
  - The coefficient ring $\pi_* E_n$
kind: Coefficients
crossReferenceTitle: Morava $E$-theory $E_n$ · Coefficient ring
title: Coefficient ring
---

# Coefficient ring

## Result

Let $G$ be a one-dimensional commutative formal group of height $1\le n<\infty$ over a perfect field $k$ of characteristic $p$. For the associated Morava $E$-theory $E=E_n$ there are noncanonical isomorphisms
$$
\begin{aligned}
E_0 &\cong W(k)[[u_1,\ldots,u_{n-1}]],\\
E_*=\pi_*E &\cong E_0[u^{\pm1}],\qquad |u|=-2.
\end{aligned}
$$ {.primary}

Here $W(k)$ is the ring of $p$-typical Witt vectors of $k$, and the $u_i$ are deformation parameters in degree zero. The complete local ring $E_0$ represents deformations of $G$ with a chosen identification of the special fiber with $G$.

Thus for each $j\in\mathbb Z$ we have
$$
\pi_{2j}E=E_0\{u^{-j}\},\qquad \pi_{2j+1}E=0.
$$

## Details

### Explanation {.explanation}

By the Lubin–Tate theorem, the universal deformation of $G$ is defined over a power series ring in $n-1$ variables over $W(k)$. It is Landweber exact, and in the associated homology theory $\pi_2E$ is the line of invariant differentials of the universal deformation. Since $E_0$ is local, we can choose a basis $u$ of the dual line $\pi_{-2}E$. Its inverse is the corresponding basis of $\pi_2E$, so $E_*=E_0[u^{\pm1}]$.

### Graded residue field {.paragraph}

Reducing the coefficients modulo the maximal ideal $\mathfrak m$ of $E_0$ gives
$$
\mathfrak m=(p,u_1,\ldots,u_{n-1}),\qquad
E_*/\mathfrak m E_*\cong k[u^{\pm1}].
$$

When $G$ is the Honda formal group over $\mathbb F_{p^n}$, this graded field is the coefficient ring of [two-periodic Morava $K$-theory](#reference/morava-k-theory?at=kn-two-periodic).

### Example. Height one

At height one there are no deformation parameters, so $E_0=W(k)$. In particular, for $k=\mathbb F_p$ we have $E_*=\mathbb Z_p[u^{\pm1}]$.

## Sources

- [Lubin and Tate · Formal moduli for one-parameter formal Lie groups (1966)](https://numdam.org/item/10.24033/bsmf.1633.pdf#page=9) — Theorem 3.1 and §3.2.
- [Pstrągowski · Finite Height Chromatic Homotopy Theory (2021)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/finite-height.pdf#page=82) — Corollary 18.19, Proposition 20.9, Remark 20.11, Lemma 20.21, and Definition 20.22.
- [Beaudry, Goerss, and Henn · Chromatic splitting for the K(2)-local sphere at p = 2 (2022)](https://arxiv.org/pdf/1712.08182#page=8) — §2.1, (2.1.4) and the preceding discussion for $k=\mathbb F_{p^n}$.
