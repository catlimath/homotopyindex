---
kind: Homotopy groups
objects:
  - e8-group
names:
  - v1 periodic homotopy of E8 at large primes
crossReferenceTitle: Unstable $v_1$-periodic homotopy groups of $E_8$ · At $p\ge 11$
title: At $p\ge 11$
---

# At $p\ge 11$

## Result

Write $G_i=v_1^{-1}\pi_i(E_8;p)$. For $m\in\mathbb Z$, let $D_m$ consist of the weights in $\{1,7,11,13,17,19,23,29\}$ congruent to $m$ modulo $p-1$. Then

$$
G_{2m-1}\cong G_{2m}\cong
\begin{cases}
0&D_m=\varnothing,\\
\mathbb Z/p^e&D_m\ne\varnothing.
\end{cases}
$$ {.primary}

At most two weights belong to $D_m$, and for $p>29$ at most one does. For nonempty $D_m$ other than the pair $\{1,p\}$,

$$
e=\max_{d\in D_m}\min\{d,|D_m|+\nu_p(m-d)\}.
$$

For $D_m=\{1,p\}$ the formula is instead

$$
e=\min\{p+1,1+\nu_p(m-p-(p-1)p^{p-1})\}.
$$

In both formulas $\nu_p(0)=\infty$.

## Details

### Explanation {.explanation}

In the $p$-local splitting of $E_8$, a single weight $d$ corresponds to a sphere $S^{2d+1}$, for which $e=\min\{d,1+\nu_p(m-d)\}$. Two weights $n,n+p-1$ correspond to a bundle with fiber $S^{2n+1}$ and base $S^{2(n+p-1)+1}$. The attaching map of the middle cell is $\alpha_1$. In this case Davis's Proposition 5.5 with $t=1$ gives both groups in terms of $i=(m-n)/(p-1)$.

Suppose first that $n>1$. If $i\equiv1\pmod p$, we get $e=\min\{n+p-1,2+\nu_p(i-1)\}$ from the larger weight. Otherwise we get $e=\min\{n,2+\nu_p(i)\}$ from the smaller weight. In each case the other term in the maximum is $2$, since $p$ cannot divide both $i$ and $i-1$.

For $n=1$ Davis's formula involves $\nu_p(i-1-p^{p-1})$. Multiplying the argument by the unit $p-1$ gives $m-p-(p-1)p^{p-1}$, as in the exceptional case above.

### Example. The weight 29

For $p=29$ we have $D_{29}=\{1,29\}$. Taking $m=29$ gives $e=29$, but taking $m=29+28\cdot29^{28}$ gives $e=30$. For every $p>29$ the weight $29$ occurs alone at $m=29$ and gives the largest possible order, $p^{29}$.

## Sources

- [Bendersky, Davis, and Mimura · $v_1$-periodic homotopy groups of exceptional Lie groups, torsion-free cases (1992)](https://www.jstor.org/stable/2154102) — Theorems 1.1–1.3, pp. 116–117, for the factors and their orders.
- [Davis · From representation theory to homotopy groups (2002)](https://www.lehigh.edu/~dmd1/e8.pdf#page=27) — §3 after (3.4), Proposition 5.5, and (5.7), giving cyclicity in both degrees. The single maximum combines the cases of Proposition 5.5.
