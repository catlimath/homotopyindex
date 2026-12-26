---
kind: Homotopy groups
objects:
  - e8-group
names:
  - v1 periodic homotopy of E8 at 7
crossReferenceTitle: Unstable $v_1$-periodic homotopy groups of $E_8$ · At $p=7$
title: At $p=7$
---

# At $p=7$

## Result

Write $G_i=v_1^{-1}\pi_i(E_8;7)$ and $C_j=\mathbb Z/j$. Both $G_{2m-1}$ and $G_{2m}$ vanish unless $m\equiv1$ or $5\pmod6$. In these two cases we have

$$
\begin{aligned}
G_{2m}&\cong C_{7^e},\\
G_{2m-1}&\cong
\begin{cases}
C_{7^{e-1}}\oplus C_7 &m\equiv1\pmod6,\\
C_{7^e}&m\equiv5\pmod6.
\end{cases}
\end{aligned}
$$ {.primary}

For $m\equiv1\pmod6$,
$$
e=\max_{d\in\{7,13,19\}}
\min\{d+1,3+\nu_7(m-d)\}.
$$

For $m\equiv5\pmod6$,
$$
e=\max_{d\in\{11,17,23,29\}}
\min\{d,4+\nu_7(m-d)\}.
$$
Here $\nu_7(0)=\infty$.

Bendersky, Davis, and Mimura compute $G_{2m}$ and the order of $G_{2m-1}$. The decomposition of $G_{2m-1}$ follows from the calculation below using Davis's formulas for the Adams operations.

## Details

### Explanation {.explanation}

At $p=7$ the two factors of $E_8$ have sphere dimensions $(3,15,27,39)$ and $(23,35,47,59)$. The two formulas for $e$ come from substituting $m=6j+7$ and $m=6j+11$, respectively, in the degree formulas of Bendersky, Davis, and Mimura.

To determine the summands in odd degrees, let $P_b$ denote the matrix of $\psi^b$ on the primitives in $\mathrm{KU}^1(E_8;\mathbb Z_7)$. The matrices act on columns in the basis of Davis's Corollary 2.6. By Bousfield's theorem, $G_{2m-1}$ is dual to the kernel of $P_3-3^m I$ on $\operatorname{coker}P_7$.

Under the pairing $(y,x)\mapsto y^tP_7^{-1}x\bmod\mathbb Z_7$, the dual of $\operatorname{coker}P_7$ is $\operatorname{coker}P_7^t$. Since $P_3$ commutes with $P_7$, the adjoint of $P_3$ for this pairing is $P_3^t$. Thus $G_{2m-1}$ has presentation matrix
$$
\bigl[\,P_7^t\mid P_3^t-3^m I\,\bigr].
$$

We can recover both matrices from $P_2$, the negative of Davis's matrix (2.5). For $b=3,7$ let $f_b$ be the polynomial over $\mathbb Q$ of degree at most seven determined by
$$
f_b(2^d)=b^d,\qquad
d\in\{1,7,11,13,17,19,23,29\}.
$$
By (3.4), $P_b=f_b(P_2)$. We evaluate over $\mathbb Q$ before reducing the resulting matrices modulo $49$. Since $3^{42}\equiv1\pmod{49}$, it suffices to take $m=1+6j$ and $m=5+6j$ for $0\le j\le6$. In these two cases the nonunit entries in the Smith normal form over $\mathbb Z/49$ are respectively
$$
(7,0)\qquad\text{and}\qquad(0).
$$
A zero represents a cyclic summand of order at least $49$. Since there is just one such summand and the total order is $7^e$, its order is $7^{e-1}$ in the first case and $7^e$ in the second.

### Example. Degrees 13 and 14

For $m=7$ the term $d=7$ gives $e=8$, so
$$
G_{13}\cong C_{7^7}\oplus C_7,\qquad
G_{14}\cong C_{7^8}.
$$

## Sources

- [Bendersky, Davis, and Mimura · $v_1$-periodic homotopy groups of exceptional Lie groups, torsion-free cases (1992)](https://www.jstor.org/stable/2154102) — Theorems 1.1 and 1.4, especially the last two cases on p. 118.
- [Davis · From representation theory to homotopy groups (2002)](https://www.lehigh.edu/~dmd1/e8.pdf#page=9) — (2.5), Corollary 2.6, (3.1)–(3.4), and Theorem 4.1. The calculation modulo 49 is a deduction from these results.
