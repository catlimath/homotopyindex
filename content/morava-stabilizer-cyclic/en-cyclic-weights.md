---
kind: Group actions
objects:
  - morava-stabilizer
  - en
names:
  - Cyclic subgroup weights on Morava E theory
  - Teichmuller weights on Lubin Tate parameters
title: Teichmüller weights and the central involution
---

# Teichmüller weights and the central involution

## Result

Let $E=E_n$ be Morava $E$-theory for the Honda group over $k=\mathbb F_{p^n}$. Write $E_*=W(k)[[u_1,\ldots,u_{n-1}]][u^{\pm1}]$, where $|u|=-2$ and $|u_i|=0$, and choose the parameters so that the Araki generators satisfy $v_i=u_i u^{1-p^i}$ for $1\le i<n$ and $v_n=u^{1-p^n}$. A Teichmüller element $\zeta\in W(k)^\times\subset\mathbb S_n$ of order $d\mid p^n-1$ acts on the left by

$$
\begin{aligned}
\zeta_*\colon E_*&\longrightarrow E_*\\
u&\longmapsto \zeta u\\
u_i&\longmapsto \zeta^{p^i-1}u_i\\
c&\longmapsto c\qquad(c\in W(k)).
\end{aligned}
$$ {.primary}

A series in $E_{2j}$ is fixed by $\zeta$ precisely when each of its nonzero terms is a $W(k)$-multiple of a monomial

$$
u^{-j}\prod_{i=1}^{n-1}u_i^{e_i}
\qquad\text{with}\qquad
\sum_i(p^i-1)e_i\equiv j\pmod d.
$$

In particular, the invariant unit $u^{-d}$ gives period $2d$. For the full Teichmüller group the invariant ring is

$$
E_*^{k^\times}
\cong
W(k)[v_1,\ldots,v_{n-1},v_n^{\pm1}]^\wedge_{(p,v_1,\ldots,v_{n-1})},
$$

with degreewise completion.

## Details

### Explanation {.explanation}

On such a monomial, $\zeta$ acts by $\zeta^w$ with $w=\sum_i(p^i-1)e_i-j$. This same integer $w$ is the exponent of $u$ after substituting $u_i=v_i u^{p^i-1}$. Thus for $d=p^n-1$ the monomial is invariant precisely when $u^w$ is a power of $v_n$.

### Central scalars {.paragraph}

Every central scalar $a\in\mathbb Z_p^\times$ fixes $E_0$ and sends $u$ to $au$. In particular, at every prime the formal inverse $[-1]$ acts on $E_{2j}$ by $(-1)^j$, so for $C_2=\langle[-1]\rangle$ we have

$$
E_*^{C_2}=E_0[u^{\pm2}].
$$

At $p=2$, only some of these invariants lift to [homotopy fixed points](#reference/morava-e-homotopy-fixed-points?at=e3-c2-differentials).

### Field automorphisms {.paragraph}

In the extended stabilizer group, Frobenius acts on $W(k)$ by Witt Frobenius and fixes $u$ and the $u_i$. Thus when $n$ is even, the field involution fixes the degree $-2$ unit $u$ and its invariant ring is $W(\mathbb F_{p^{n/2}})[[u_1,\ldots,u_{n-1}]][u^{\pm1}]$.

## Sources

- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004#page=23) — §3.1, pp. 15–16, §3.2.2, cases (a)–(c) following (3.21), and §4.1 on the left action. The weight test and descriptions of invariants follow from these actions.
- [Heard–Mathew–Stojanoska · Picard groups of higher real K-theory spectra at height p−1 (2015)](https://arxiv.org/pdf/1511.08064#page=8) — (2.6) and Example 2.5.
