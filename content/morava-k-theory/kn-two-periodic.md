---
kind: Coefficients
objects:
  - kn
  - en
related:
  - morava-e-coefficients
  - johnson-wilson-coefficients
names:
  - Two-periodic Morava K-theory
  - 2-periodic Morava K-theory
  - K_n versus K(n)
  - Morava E residue field
  - K_n coefficients
crossReferenceTitle: Morava $K$-theory $K(n)$ · Two-periodic Morava $K$-theory
title: Two-periodic Morava $K$-theory
---

# Two-periodic Morava $K$-theory

## Result

Let $E=E_n$ be [Morava $E$-theory](#reference/morava-e-theory?at=morava-e-coefficients) for the Honda formal group of height $1\le n<\infty$ over $\mathbb F_{p^n}$. The coefficients of its residue theory $K_n$ are
$$
\begin{aligned}
\pi_*K_n &\cong E_*/(p,u_1,\ldots,u_{n-1})\\
&\cong\mathbb F_{p^n}[u^{\pm1}],\qquad |u|=-2.
\end{aligned}
$$ {.primary}

Here $K(n)$ denotes [classical Morava $K$-theory](#reference/morava-k-theory?at=morava-k-coefficients). With the [standard Honda orientation](#reference/morava-e-theory?at=bp-to-en), the two coefficient rings are related by the map
$$
\begin{aligned}
K(n)_* &\longrightarrow \pi_*K_n\\
\mathbb F_p[v_n^{\pm1}] &\longrightarrow \mathbb F_{p^n}[u^{\pm1}]\\
v_n &\longmapsto u^{1-p^n}.
\end{aligned}
$$

Thus to obtain $\pi_*K_n$ from $K(n)_*$ we extend scalars to $\mathbb F_{p^n}$ and adjoin a degree-two unit $b=u^{-1}$ satisfying $b^{p^n-1}=v_n$.

## Details

### Example. Height one

At height one both theories have $\mathbb F_p$ in degree zero. The classical theory $K(1)$, the mod $p$ Adams summand of $\mathrm{KU}/p$, has period $2(p-1)$, whereas $K_1$ has period two. When $p=2$ the coefficient rings agree via $v_1=u^{-1}$.

## Sources

- [Strickland · Morava E-theory of symmetric groups (1998)](https://arxiv.org/pdf/math/9801125#page=3) — §2, p. 3 of the linked version, with the degree-two unit called $u$ there.
- [Beaudry, Goerss, and Henn · Chromatic splitting for the K(2)-local sphere at p = 2 (2022)](https://arxiv.org/pdf/1712.08182#page=8) — §2.1, between (2.1.3) and (2.1.4), for the notation $K(n)$ and degree $-2$.
- [Rognes · Chromatic Homotopy Theory, Chapter 11, Morava K- and E-Theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/gamle-undervisningsressurser/varen-2023/documents/mat9580v23morava.pdf#page=3) — pp. 3 and 5, the splitting of $\mathrm{KU}/p$ and the notation $K_n$.
