---
kind: Homotopy groups
objects:
  - e8-group
names:
  - v1 periodic homotopy of E8 at 2
crossReferenceTitle: Unstable $v_1$-periodic homotopy groups of $E_8$ · At $p=2$
title: At $p=2$
---

# At $p=2$

## Result

Write $G_i=v_1^{-1}\pi_i(E_8;2)$ and $C_j=\mathbb Z/j$. For $k\in\mathbb Z$, set $a=e(4k-1)$ and $b=e(4k+1)$, where $e$ is given below. Davis leaves two extensions undetermined, one in each of degrees $8k-1$ and $8k$. We follow his convention that $A\mathbin{\#}B$ has subgroup $A$ and quotient $B$.

$$
G_{8k+d}\cong
\begin{cases}
C_{2^{a-1}}\oplus C_2 &d=-3,\\
C_{2^a}\oplus C_2^2 &d=-2,\\
C_2^3\mathbin{\#}C_2^2 &d=-1,\\
(C_2\mathbin{\#}C_2)\oplus C_2^2 &d=0,\\
C_{2^{b-1}}\oplus C_2^2 &d=1,\\
C_{2^b} &d=2,\\
0 &d=3,4.
\end{cases}
$$ {.primary}

For odd $m$, take $c$ and $u$ from the row for $m\bmod 8$ and put $\nu_2(0)=\infty$. Then

$$
e(m)=\min\{c,12+\nu_2(m-u)\}.
$$

## Table

Values of $c$ and $u$ in the formula for $e(m)$, with $u$ in decimal.

Data: [v1-e8-two.csv](v1-e8-two.csv)

## Details

### Example. Degrees 57 and 58

Both degrees involve $b=e(29)$, since $k=7$ and $4k+1=29$. Since $29\equiv5\pmod8$ and $\nu_2(29-47185949)=20$, we get $b=32$ and
$$
\begin{aligned}
G_{57}&\cong C_{2^{31}}\oplus C_2^2,\\
G_{58}&\cong C_{2^{32}}.
\end{aligned}
$$

### Periodic groups {.paragraph}

For every prime $p$, each $v_1^{-1}\pi_i(E_8;p)$ occurs as a direct summand of an ordinary homotopy group of $E_8$, possibly in a different degree. In terms of homotopy with Moore space coefficients, our convention is
$$
v_1^{-1}\pi_i(E_8;p)\cong
\operatorname*{colim}_s v_1^{-1}\pi_{i+1}(E_8;\mathbb Z/p^s).
$$

## Sources

- [Davis · Representation types and 2-primary homotopy groups of certain compact Lie groups (2003)](https://archive.intlpress.com/site/pub/files/_fulltext/journals/hha/2003/0005/0001/HHA-2003-0005-0001-a013.pdf#page=2) — pp. 297–298, Theorem 1.2 and the extension convention before Theorem 1.1. See also §4, Propositions 4.1–4.2.
- [Kuhn · A guide to telescopic functors (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kuhn-telescopes.pdf#page=24) — Definition 8.1, Example 8.2, and Lemma 8.3.
