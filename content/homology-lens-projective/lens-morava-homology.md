---
kind: Homology
objects:
  - lens-spaces
  - kn
names:
  - Morava K-homology of lens spaces
  - K(n)_* of a lens space
title: $K(h)$-homology of finite lens spaces
---

# $K(h)$-homology of finite lens spaces

## Result

For the scalar lens space $L=L^{2d-1}(m)$, $d,m\ge1$, write $m=p^a q$ with $p\nmid q$. At height $h\ge1$ there are $s=\min(d,p^{ha})$ generators in each parity over $K(h)_*$.

$$
\begin{aligned}
K(h)_*(L)&=K(h)_*\{b_0,\ldots,b_{s-1},z_{d-s},\ldots,z_{d-1}\},\\
|b_i|&=2i,\qquad |z_j|=2j+1.
\end{aligned}
$$ {.primary}

Let $\pi\colon L\to\mathbb{CP}^{d-1}$ be the projection and $\beta_i$ the class dual to $t^i$, where $t=c_1^{K(h)}(\lambda)$ for the tautological line. The even generators are characterized by $\pi_*b_i=\beta_i$, and $z_j$ is the Gysin boundary of $\beta_j$.

Under inclusion in a larger lens space of the same order, $b_i$ maps to $b_i$ and $z_j$ maps to $z_j$ as long as that index still occurs. Otherwise $z_j$ maps to zero.

For $\mathbb{RP}^{2d-1}$ at $p=2$ we have $s=\min(d,2^h)$ and the rank is $2s$. Inclusion identifies the homology of $\mathbb{RP}^{2d-2}$ with the span of all the generators except $z_{d-1}$, of rank $2s-1$.

## Details

### Explanation {.explanation}

The $p$-series starts with a unit times $t^{p^h}$, while the $q$-series has invertible linear term. Thus $[m]_F(t)$ is a unit times $t^{p^{ha}}$. Since capping with $t$ lowers the index of $\beta_i$ by one and kills $\beta_0$, the map in the [Gysin sequence](#reference/homology-lens-projective?at=lens-oriented-homology) has kernel spanned by $\beta_0,\ldots,\beta_{s-1}$ and image spanned by the $\beta_i$ with $0\le i<d-s$. Both the projection and the boundary commute with the inclusions.

### Example. Passage to the infinite lens space

Once $d\ge p^{ha}$, increasing $d$ by one kills the lowest remaining odd generator and adds a new one at the top. Thus every odd class eventually maps to zero. On $BC_m=S^\infty/C_m$ only $b_0,\ldots,b_{p^{ha}-1}$ remain. They are dual to the powers of the first Chern class, so $\Delta b_i=\sum_{j=0}^i b_j\otimes b_{i-j}$.

## Sources

- [Kuhn and Lloyd · Chromatic fixed point theory and the Balmer spectrum for extraspecial 2-groups (2022)](https://arxiv.org/pdf/2008.00330) — preprint, Propositions 7.6 and 7.7, for the ranks at $m=p$. The basis and inclusion formulas follow from the cap product.
- [Peterson · The Morava E-theory of Eilenberg–Mac Lane spaces (2010)](https://chromotopy.org/latex/misc/regs-report.pdf) — REGS report, §2, p. 2, for the infinite case at $m=p^j$.
