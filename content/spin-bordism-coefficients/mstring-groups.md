---
kind: Coefficients
objects:
  - mspin
  - mstring
names:
  - String bordism by prime
crossReferenceTitle: Spin and string bordism $\Omega_*^{\mathrm{Spin}}$ and $\Omega_*^{\mathrm{String}}$ · String bordism by prime
title: String bordism by prime
---

# String bordism by prime

## Result

The rational string bordism ring is polynomial on one generator in each degree $4m$ with $m\ge2$.
$$
\Omega_*^{\mathrm{String}}\otimes\mathbb Q
\cong \mathbb Q[y_8,y_{12},y_{16},\ldots].
$$ {.primary}

Thus the rank in degree $4m$ counts partitions of $m$ with no part equal to $1$, and in all other degrees the rank is zero. Torsion occurs only at $p=2$ and $p=3$. At $p=2$ the class $\nu$ in degree 3 has order eight. At $p=3$ all torsion is killed by 3.

## Details

### Multiplication at $p\ge5$ {.paragraph}

For $p\ge5$, Hovey presents $R=\Omega_*^{\mathrm{String}}\otimes\mathbb Z_{(p)}$ as a polynomial algebra over $\mathrm{BP}_*$ modulo an infinite regular sequence. Although $R$ is torsion-free, its indecomposables have $p$-torsion, so $R$ cannot be polynomial over $\mathbb Z_{(p)}$. Explicitly, if $I\subset R$ is the ideal of positive-degree elements, then for $m\ge2$
$$
(I/I^2)_{4m}\cong
\begin{cases}
\mathbb Z_{(p)}\oplus\mathbb Z/p & 2m=p^i+p^j,\ 0<i<j,\\
\mathbb Z_{(p)} & \text{otherwise}.
\end{cases}
$$
The indecomposables vanish in all remaining degrees.

### Example. Degree 60 at $p=5$

The first 5-torsion in $I/I^2$ occurs in degree $2(5+25)=60$. If $x\in R_{60}$ lifts a generator of the $\mathbb Z/5$ summand, then $x$ has infinite order, but $5x$ is a sum of products of positive-dimensional classes.

### Forgetting the string structure {.paragraph}

After inverting 6 the forgetful map $\Omega_*^{\mathrm{String}}[1/6]\to\Omega_*^{\mathrm{Spin}}[1/6]$ is injective.

## Sources

- [Hovey and Ravenel · The 7-connected cobordism ring at $p=3$ (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/mo8.pdf) — Corollary 2.2 and Theorem 2.3.
- [Hovey · The homotopy of MString and MU⟨6⟩ at large primes (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Hovey-bpbp1.pdf) — introduction, Theorems 1.7–1.8, and Theorems 2.3–2.4.
- [McTague · tmf is not a ring spectrum quotient of string bordism (2018)](https://arxiv.org/pdf/1312.2440#page=7) — proof of Proposition 7, pp. 7–8, for the rational ring and the indecomposables.
- [McTague · The Cayley plane and string bordism (2014)](https://msp.org/gt/2014/18-4/gt-v18-n4-p04-p.pdf#page=8) — §2, p. 2052, proposition following Theorem 4, for injectivity.
- [Tachikawa and Yamashita · Topological modular forms and the absence of all heterotic global anomalies (2023)](https://arxiv.org/pdf/2108.13542#page=24) — Appendix A, Table 1, for degree 3.
