---
title: 'MU · Dyer–Lashof operations in mod-2 homology'
display: '$\mathrm{MU}$ · Dyer–Lashof operations'
kind: Power operations
crossReferenceTitle: 'Priddy’s formula for $H_*(\mathrm{MU};\mathbb F_2)$'
objects: [mu]
aliases:
  - 'MU Dyer-Lashof'
  - 'Q^4 b_1'
  - 'Q^4 h_1'
  - 'H_*(MU; F_2)'
  - 'MU mod 2 homology operations'
  - '$Q^{2n}h_k$ in $H_*(\mathrm{MU};\mathbb F_2)$ from Priddy''s generating series'
related: [mu-cyclic-power, dyer-lashof-operations, mu-dyer-odd]
alsoIn: [homology]
names:
  - Dyer Lashof on MU mod 2 homology
  - MU Dyer–Lashof
  - Dyer–Lashof operations on the generators of H_*(MU;F_2)
  - Priddy formula for MU
  - Q^(2n)b_k in MU homology
  - name: Dyer Lashof Q^4 on b1 in mod 2 homology of MU
    heading: Example. Computing $Q^4b_1$
  - name: Dyer Lashof operations in mod 2 homology of MO
    heading: The analogous series for $\mathrm{MO}$
index:
  - term: Dyer–Lashof operations
    principal: true
  - Thom isomorphism
  - unoriented bordism
---

# Priddy’s formula at $p=2$

## Result

Let $L$ be the tautological line on $\mathbb{CP}^\infty$ and $\beta_k\in H_{2k}(\mathbb{CP}^\infty;\mathbb F_2)$ the class dual to $c_1(L)^k$. Define $b_k$ by
$$\begin{aligned}
H_*(\mathbb{CP}^\infty;\mathbb F_2)&\xrightarrow{(L-1)_*} H_*(BU;\mathbb F_2)&&\xrightarrow[\cong]{\mathrm{Thom}} H_*(\mathrm{MU};\mathbb F_2)\\
\beta_k&\longmapsto (L-1)_*\beta_k&&\longmapsto b_k.
\end{aligned}$$
Then $H_*(\mathrm{MU};\mathbb F_2)=\mathbb F_2[b_1,b_2,\ldots]$, with $|b_k|=2k$ and $b_0=1$.

The Thom isomorphism preserves Dyer–Lashof operations. For $k\ge1$, the upper-indexed Dyer–Lashof operations satisfy
$$\sum_{n\ge k}Q^{2n}b_k\,t^n=
\frac{\displaystyle\sum_{n\ge k}t^n\sum_{u=0}^k\binom{n-k+u-1}{u}\,b_{n+u}b_{k-u}}
{\displaystyle\sum_{j\ge0}b_jt^j}.$$ {.primary}
Here $\binom{-1}{0}=1$. We have $Q^{2n+1}b_k=0$, $Q^{2n}b_k=0$ for $n<k$, and $Q^{2k}b_k=b_k^2$.

For $I=(b_1,b_2,\ldots)$ and $n\ge k$,
$$Q^{2n}b_k\equiv\binom{n-1}{k}b_{n+k}\pmod{I^2}.$$ {.computation}

## Details

### Example. Computing $Q^4b_1$

The coefficient of $t^2$ for $k=1$ is
$$Q^4b_1=b_3+b_1b_2+b_1^3.$$

### The analogous series for $\mathrm{MO}$ {.aside}

For the tautological line $L$ on $\mathbb{RP}^\infty$, let $\alpha_k\in H_k(\mathbb{RP}^\infty;\mathbb F_2)$ be dual to $w_1(L)^k$. Let $a_k\in H_k(\mathrm{MO};\mathbb F_2)$ be the Thom image of $(L-1)_*\alpha_k\in H_k(BO;\mathbb F_2)$. With $a_0=1$ and $k\ge1$, the [quotient in Priddy’s formula](#reference/mu-homology-operations?at=mu-dyer-lashof) with $a_j$ in place of $b_j$ gives $\sum_{n\ge k}Q^na_k\,t^n$.

## Sources

- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889v1) — Theorems 5.8 and 5.15 and Remark 5.16. The variable records the homogeneous components in Theorem 5.15. The indices in Example 5.17 correspond to $\mathrm{MU}$ by degree.
- [Senger · The Brown–Peterson spectrum is not $E_{2(p^2+2)}$ at odd primes (2022)](https://arxiv.org/pdf/1710.09822v2) — §1.5, p. 4, for the integral generators.
- [Lewis · Equivariant Stable Homotopy Theory](https://www.math.uchicago.edu/~may/BOOKS/equi.pdf) — Chapter IX, Proposition 7.4, p. 447: the Thom isomorphism preserves Dyer–Lashof operations.
- [Lance · Steenrod and Dyer–Lashof Operations on BU](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/lance.pdf) — Introduction, p. 499, attributes the prime-2 closed formulas to Priddy. Theorem 4.1 restates Kochman’s algorithm in odd-prime notation.
