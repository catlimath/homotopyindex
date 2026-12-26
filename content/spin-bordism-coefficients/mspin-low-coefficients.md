---
kind: Homotopy groups
objects:
  - mspin
  - mstring
aliases:
  - spin bordism groups
  - spin cobordism groups
  - MSpin coefficients
  - homotopy groups of MSpin
  - low dimensional spin bordism
  - Integral spin bordism groups through dimension $16$
  - MSpin · Integral bordism groups through dimension 16
  - Integral string bordism groups through dimension $15$
  - MString · Integral bordism groups through dimension 15
  - string bordism groups
  - string cobordism groups
  - MString coefficients
  - homotopy groups of MString
  - low dimensional string bordism
degreeTable:
  object: mspin
  first: 0
  column: 1
names:
  - Ω_n^{Spin}
  - Ω^{Spin}_n
  - spin cobordism
  - MSpin coefficients
  - integral spin cobordism groups through dimension 16
  - spin bordism
  - Ω_n^{String}
  - Ω^{String}_n
  - string cobordism
  - MString coefficients
  - integral string cobordism groups through dimension 15
  - string bordism
  - String orientation MString to tmf through degree fifteen
  - Framed compact Lie groups as generators of low string bordism
index:
  - 2-torsion
  - partition numbers
  - framed bordism
  - string orientation
  - Lie group framing
  - stable Hopf map
crossReferenceTitle: Spin and string bordism $\Omega_*^{\mathrm{Spin}}$ and $\Omega_*^{\mathrm{String}}$ · Integral bordism groups through degree 16
title: Integral bordism groups through degree 16
---

# Integral bordism groups through degree 16

## Result

We write $\Omega_n^G=\pi_n MG$ for the bordism group of closed $n$-manifolds with $G$-structure, where $M\mathrm{Spin}=MO\langle4\rangle$ and $M\mathrm{String}=MO\langle8\rangle$. Multiplication is given by Cartesian product. A string structure on a spin manifold is a choice of trivialization of $\lambda=p_1/2$.

## Table

Bordism of a point, graded by real dimension.

Data: [mspin-low-coefficients.csv](mspin-low-coefficients.csv)

## Details

### Framed classes {.paragraph}

Through degree 6 the unit $\mathbb S\to M\mathrm{String}$ is an isomorphism on homotopy groups, so we can take the stable Hopf classes and their squares as generators in positive degrees.
$$
\begin{array}{c|cccc}
 n & 1 & 2 & 3 & 6\\ \hline
 & \eta & \eta^2 & \nu & \nu^2
\end{array}
$$
Integrally, $\eta^3=12\nu$. Forgetting the string structure takes $\eta$ and $\eta^2$ to the generators of spin bordism in degrees 1 and 2 and kills $\nu$ and $\nu^2$.

### Explanation {.explanation}

Both the composite $\mathbb S\to M\mathrm{String}\to\mathrm{tmf}$ and its second map induce isomorphisms through degree 6, so the first map does as well. In particular, the product $\eta^3$ is the image of $12\nu$ in the stable stems. At $p=2$ this reads $\eta^3=4\nu$, since $\nu$ then has order eight.

### Example. Changing the string structure on a sphere

The string structure $s$ on $S^3$ that extends over $D^4$ represents zero in string bordism. The set of string structures on the spin tangent bundle of $S^3$ is a torsor for $H^3(S^3;\mathbb Z)$. For the positive generator $u$, the Bunke–Naumann isomorphism $\Omega_3^{\mathrm{String}}\cong\mathbb Z/24$ sends $[S^3,s-ku]$ to $k\bmod 24$.

### Example. Multiplication by $\eta$ in degree 14

In string bordism, multiplication by $\eta$ gives an isomorphism
$$
\begin{aligned}
\Omega_{14}^{\mathrm{String}}&\xrightarrow{\cong}\Omega_{15}^{\mathrm{String}}\\
{[G_2]}&\longmapsto[\mathrm{U}(1)\times G_2].
\end{aligned}
$$
Indeed, $\mathrm{tmf}$ detects both Lie groups with their left-invariant framings. Each thus generates its group of order two, and the framed circle represents $\eta$.

For the cofiber $C\eta$ of $\eta\colon\Sigma\mathbb S\to\mathbb S$, the boundary therefore gives
$$
\pi_{15}(M\mathrm{String}\otimes C\eta)
\xrightarrow{\cong}\Omega_{13}^{\mathrm{String}}\cong\mathbb Z/3,
$$
since $\eta$ kills the group of order three in degree 13.

## Sources

- [Tachikawa and Yamashita · Topological modular forms and the absence of all heterotic global anomalies (2023)](https://arxiv.org/pdf/2108.13542#page=24) — Appendix A, Table 1, for the integral groups.
- [Bunke and Naumann · Secondary invariants for string bordism and topological modular forms (2014)](https://arxiv.org/pdf/0912.4875#page=11) — §§1.2–1.3, equations (10) and (13), Corollary 2.4, and Definition 8.1.
- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=11) — §4.3, p. 293, for the unit and detection of framed $G_2$ and $\mathrm{U}(1)\times G_2$.
- [Hill · The string bordism of $BE_8$ and $BE_8\times BE_8$ through dimension 14 (2009)](https://www.math.ucla.edu/~mikehill/Research/MStringBE8.pdf#page=2) — Theorem 2.1.
- [Schwede · Symmetric spectra (preprint, 2012)](https://www.math.uni-bonn.de/~schwede/SymSpec-v3.pdf#page=16) — version 3.0, p. 15, table and following paragraph, for the stable Hopf classes and their products.
