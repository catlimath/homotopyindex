---
kind: Homotopy groups
objects:
  - e8-group
aliases:
  - 5-primary v1-periodic homotopy of E8
  - unstable v1-periodic homotopy groups of E8 at 5
  - The $5$-primary $v_1$-periodic homotopy groups of $E_8$
related:
  - v1-e8-three
  - v1-su3-two
names:
  - 5-primary periodic homotopy groups of E8
  - v1^-1 π_j(E8) at 5
  - 5-primary v1-periodic homotopy of E8 in degrees 57 and 58
index:
  - v1-periodic homotopy exponent
  - p-adic valuation
crossReferenceTitle: Unstable $v_1$-periodic homotopy groups of $E_8$ · At $p=5$
title: At $p=5$
---

# At $p=5$

## Result

Write $G_i=v_1^{-1}\pi_i(E_8;5)$ and $C_j=\mathbb Z/j$. Both $G_{2m-1}$ and $G_{2m}$ vanish for even $m$. For odd $m$ we have

$$
\begin{aligned}
G_{2m-1}&\cong
\begin{cases}
C_{5^{e+1}} &m\equiv1\pmod4,\\
C_{5^e}&m\equiv3\pmod4,
\end{cases}\\[4pt]
G_{2m}&\cong
\begin{cases}
C_{5^e}\oplus C_5 &m\equiv1\pmod4,\\
C_{5^e}&m\equiv3\pmod4.
\end{cases}
\end{aligned}
$$ {.primary}

With $\nu_5(0)=\infty$, the integer $e$ is given by
$$
e=\max_{d\in D}\min\{d,h+\nu_5(m-d)\},
$$
where for $m\equiv1\pmod4$ we take $h=2$ and $D=\{13,17,29\}$, and for $m\equiv3\pmod4$ we take $h=4$ and $D=\{7,11,19,23\}$.

## Details

### Explanation {.explanation}

To see why the orders agree at every odd prime $p$, let $L$ be the group of primitives in $\mathrm{KU}^1(E_8;\mathbb Z_p)$ and choose a generator $r$ of $(\mathbb Z/p^2)^\times$. Bousfield computes both groups from a single endomorphism
$$
T=\psi^r-r^m\quad\text{of}\quad A=L/\psi^p L.
$$
Writing $(-)^\vee$ for Pontryagin duality, we have
$$
\begin{aligned}
v_1^{-1}\pi_{2m-1}(E_8;p)&\cong(\ker T)^\vee,\\
v_1^{-1}\pi_{2m}(E_8;p)&\cong(\operatorname{coker} T)^\vee.
\end{aligned}
$$
Since $A$ is finite, the kernel and cokernel of $T$ have the same order. At $p=5$ Davis computes the even-degree group from a presentation of the cokernel. He also proves that the odd-degree group is cyclic, so its order determines it.

### Example. A class of order $5^{30}$

For $m=29$ the term $d=29$ gives $e=29$, so
$$
\begin{aligned}
G_{57}&\cong C_{5^{30}},\\
G_{58}&\cong C_{5^{29}}\oplus C_5.
\end{aligned}
$$
The group $G_{57}$ occurs as a summand of an ordinary homotopy group of $E_8$, possibly in a different degree. Thus the homotopy $5$-exponent of $E_8$ is at least $30$. The group $G_{58}$ alone gives only $29$.

## Sources

- [Davis · From representation theory to homotopy groups (2002)](https://www.lehigh.edu/~dmd1/e8.pdf#page=3) — introduction, Theorems 1.1 and 4.1, Proposition 5.1, and the proof of odd cyclicity in §5. For $m=23$, Theorem 1.1 gives order $5^{23}$ in degrees 45 and 46. The cap of $24$ at the end of §4 on p. 25 is a misprint. At $k=5$ the relations $w_1,\ldots,w_4$ on pp. 23–24 have 5-adic valuations $26,25,24,23$, respectively.
- [Davis and Theriault · Odd-primary homotopy exponents of compact simple Lie groups (2008)](https://arxiv.org/pdf/math/0601441#page=4) — definition on p. 195 and Theorem 1.10, Table 1.
