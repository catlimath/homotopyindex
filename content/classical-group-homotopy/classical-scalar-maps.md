---
kind: Homotopy groups
objects:
  - o-group
  - u-group
  - sp-group
names:
  - Complexification of stable orthogonal groups
  - Change of scalars on stable classical groups
crossReferenceTitle: Homotopy groups of $O(n)$, $SO(n)$, $U(n)$, $SU(n)$, and $Sp(n)$ · Change of scalars on the stable groups
title: Change of scalars on the stable groups
---

# Change of scalars on the stable groups

## Result

In degrees $i\equiv3,7\pmod8$ the groups $\pi_i O$, $\pi_i U$, and $\pi_i\mathrm{Sp}$ are all infinite cyclic. Fix a generator of $\pi_i U$ and choose the orthogonal and symplectic generators so that both map to positive multiples of it.

## Table

Multipliers of the standard inclusions on stable $\pi_i$, with $i$ taken modulo $8$.

Data: [classical-scalar-maps.csv](classical-scalar-maps.csv)

## Details

### Reduction modulo two {.paragraph}

In the remaining degrees the only nonzero maps induced by these inclusions are the two reductions $\mathbb Z\to\mathbb Z/2$

$$
\begin{aligned}
\pi_i U&\longrightarrow\pi_i O &&(i\equiv1\bmod 8),\\
\pi_i U&\longrightarrow\pi_i\mathrm{Sp} &&(i\equiv5\bmod 8).
\end{aligned}
$$ {.primary}

### Explanation {.explanation}

The long exact sequence of the fibration $O\to U\to U/O$ gives
$$
0\longrightarrow\pi_3 O\longrightarrow\pi_3 U
\longrightarrow\mathbb Z/2\longrightarrow0,
$$
whereas $\pi_7 O\to\pi_7 U$ is an isomorphism. Since the underlying real bundle of a complexification is the sum of two copies of the original bundle, the composite $O\to U\to O$ induces multiplication by two in both degrees. Thus $U\to O$ has multiplier one in degree three and two in degree seven. The circle $U(1)$ maps isomorphically to $\mathrm{SO}(2)$, so $\pi_1 U\to\pi_1 O$ is the stabilization $\mathbb Z\to\mathbb Z/2$. The symplectic inclusions give the same maps with a Bott shift of four degrees, interchanging degrees three and seven and moving the reduction modulo two to degree five.

### Example. Complex and real $J$

Since the complex $J$-homomorphism factors through $\pi_i U\to\pi_i O$, the unitary and orthogonal generators have the same $J$-image in degree three. In degree seven the $J$-image of the unitary generator is twice that of the orthogonal generator.

### Stable quotients {.paragraph}

For $i\ge 0$, the quotients by the same inclusions have homotopy groups
$$
\begin{aligned}
\pi_i(U/O)&\cong\pi_{i+2}\mathrm{Sp},\\
\pi_i(O/U)&\cong\pi_{i+1}O,\\
\pi_i(U/\mathrm{Sp})&\cong\pi_{i+2}O,\\
\pi_i(\mathrm{Sp}/U)&\cong\pi_{i+1}\mathrm{Sp}.
\end{aligned}
$$
In particular, $O/U$ has two components.

### Example. Projection to $U/O$

Since $\pi_1(U/O)\cong\pi_3\mathrm{Sp}\cong\mathbb Z$, the exact sequence
$$
0\longrightarrow\pi_1 U\longrightarrow\pi_1(U/O)
\longrightarrow\pi_0 O\longrightarrow0
$$
shows that a generator of $\pi_1 U$ projects to twice a generator of $\pi_1(U/O)$.

## Sources

- [Bott · The stable homotopy of the classical groups (1959)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/bott.pdf#page=4) — (1.6)–(1.7), p. 315, including the components of $O/U$.
- [Mare and Quast · Bott periodicity for inclusions of symmetric spaces (2012)](https://ems.press/content/serial-article-files/26163?nt=1) — §5, Tables 1–4 and Remarks 5.4 and 5.7.
- [Westerland · A higher chromatic analogue of the image of J (2017)](https://msp.org/gt/2017/21-2/gt-v21-n2-p08-p.pdf) — introduction, pp. 1033–1034.
