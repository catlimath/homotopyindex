---
kind: Homotopy groups
objects: [c2-bredon, hz, sphere]
related: [c2-integral-coefficients, geometric-cells, geometric-integral]
crossReferenceTitle: 'Geometric fixed points from $RO(G)$-graded homotopy groups'
names:
  - Inverting $a_\sigma$
  - Geometric fixed points by inverting $a_\sigma$
  - Geometric fixed points by Euler class inversion
  - name: Geometric fixed points of the integers
    heading: Example. Constant integral coefficients
  - Geometric fixed points from RO(G)-graded homotopy groups
  - Inverting the Euler class of the sign representation
  - name: Geometric fixed points of constant integral coefficients by inversion
    heading: Example. Constant integral coefficients
index:
  - Euler class
  - sign representation
  - reduced regular representation
---

# $\pi_*\Phi^G X$ from $RO(G)$-graded homotopy groups

## Result

Let $\sigma$ be the sign representation of $C_2$. The inclusion of the origin $S^0\to S^\sigma$ represents the class $a_\sigma\in\pi_{-\sigma}^{C_2}\mathbb S$. For a genuine $C_2$-spectrum $X$, we can compute $\pi_*\Phi^{C_2}X$ by inverting $a_\sigma$ in $\pi_\star^{C_2}X$ and taking the integer degrees. Explicitly, for $k\in\mathbb Z$,
$$\begin{aligned}
\pi_k\Phi^{C_2}X
&\cong\bigl((\pi_\star^{C_2}X)[a_\sigma^{-1}]\bigr)_k\\
&\cong\operatorname*{colim}\bigl(\pi_k^{C_2}X\xrightarrow{a_\sigma}
\pi_{k-\sigma}^{C_2}X\xrightarrow{a_\sigma}\pi_{k-2\sigma}^{C_2}X\longrightarrow\cdots\bigr).
\end{aligned}$$ {.primary}
A class $x\in\pi_{k-m\sigma}^{C_2}X$ at stage $m$ represents $x/a_\sigma^m$. It represents zero precisely when some power of $a_\sigma$ kills $x$.

## Details

### Example. Constant integral coefficients

Let $\underline{\mathbb Z}$ be the Eilenberg–MacLane spectrum of the constant Mackey functor. In its [$RO(C_2)$-graded coefficient ring](#reference/equivariant-ordinary-coefficients?at=c2-integral-coefficients) we have $2a_\sigma=0$, and the orientation class $u_{2\sigma}$ has degree $2-2\sigma$. We have
$$\begin{aligned}
(\pi_\star^{C_2}\underline{\mathbb Z})[a_\sigma^{-1}]
&\cong\mathbb F_2[a_\sigma^{\pm1},u_{2\sigma}],\\
\pi_*\Phi^{C_2}\underline{\mathbb Z}
&\cong\mathbb F_2[b],\qquad b=\frac{u_{2\sigma}}{a_\sigma^2},\quad |b|=2.
\end{aligned}$$

### Explanation {.explanation}

Every class in the negative cone is killed by a power of $a_\sigma$. A monomial $a_\sigma^i u_{2\sigma}^j$ has degree $2j-(i+2j)\sigma$, so it has integer degree precisely when $i=-2j$. These monomials are the powers of $b$.

In degree two the colimit starts with
$$0\longrightarrow0\longrightarrow
\mathbb Z\{u_{2\sigma}\}\longrightarrow
\mathbb F_2\{a_\sigma u_{2\sigma}\}\xrightarrow{\cong}
\mathbb F_2\{a_\sigma^2u_{2\sigma}\}\longrightarrow\cdots.$$
The map out of $\mathbb Z$ reduces modulo two. All subsequent maps are isomorphisms.

### Arbitrary finite groups

For a finite group $G$, replace $\sigma$ by the reduced real regular representation $W=\mathbb R[G]\ominus\mathbb R$. For a genuine $G$-spectrum $X$ and $k\in\mathbb Z$,
$$\pi_k\Phi^G X\cong\bigl((\pi_\star^G X)[a_W^{-1}]\bigr)_k
\cong\varinjlim_{m\ge0}\pi_{k-mW}^G X,$$ {.computation}
where the transition maps are multiplication by $a_W$.

### Explanation {.explanation}

Since $\dim W^H=[G:H]-1$, every proper subgroup fixes a nonzero vector in $W$ and $G$ fixes only the origin. The colimit of the spheres $S^{mW}$ under $a_W$ therefore has contractible $H$-fixed points for every proper $H$ and $G$-fixed points $S^0$. Tensoring $X$ with this colimit discards all proper orbits. Taking categorical fixed points gives $\Phi^G X$. At stage $m$ we have $\pi_k^G(S^{mW}\otimes X)\cong\pi_{k-mW}^G X$.

## Sources

- [Hill–Hopkins–Ravenel · On the nonexistence of elements of Kervaire invariant one (2016)](https://arxiv.org/pdf/0908.3724#page=30) — §2.5.2, (2.44), Proposition 2.45, Examples 3.15–3.17, and Proposition 3.18. The integer-degree formula follows by applying equivariant homotopy groups to the sphere colimit.
- [Greenlees–May · Equivariant stable homotopy theory (1995)](https://www.math.uchicago.edu/~may/PAPERS/Newthird.pdf#page=20) — Proposition 3.20, localization at Euler classes.
