---
title: 'Landweber–Novikov operations on [CP^n]'
display: '$s_\alpha[\mathbb{CP}^n]$'
kind: Operations
objects: [mu, cp]
aliases: ['Landweber Novikov operations on CP^n', 'Landweber-Novikov operations on projective spaces', 'Landweber Novikov operations on MU coefficients', 'normal Chern numbers of CP^n']
related: [mu-cpn-generators, mu-mu-hopf-algebroid, mu-cyclic-power-thom-classes]
names:
  - Landweber Novikov operation on the bordism class of CP^n
index:
  - stable normal bundle
  - right unit
  - strict isomorphism of formal group laws
---

# Landweber–Novikov operations on $[\mathbb{CP}^n]$

## Result

For a multi-index $\alpha=(\alpha_1,\alpha_2,\ldots)$ of nonnegative integers with finite support, write
$$b^\alpha=\prod_{i\ge1}b_i^{\alpha_i},\qquad |\alpha|=\sum_{i\ge1}i\alpha_i,\qquad r=\sum_{i\ge1}\alpha_i.$$
Let $s_\alpha\in\mathrm{MU}^{2|\alpha|}(\mathrm{MU})$ be the Landweber–Novikov operation dual to $b^\alpha$ in the [cooperation algebra](#reference/complex-bordism-cooperations?at=mu-cooperation-algebra). For the usual complex structure,
$$s_\alpha[\mathbb{CP}^n]=\begin{cases}
(-1)^r\dfrac{(n+r)!}{n!\,\prod_i\alpha_i!}\,[\mathbb{CP}^{n-|\alpha|}] & |\alpha|\le n,\\[4pt]
0 & |\alpha|>n.
\end{cases}$$ {.primary}

## Details

### Calculation with the normal bundle {.explanation}

Put $h=c_1^{\mathrm{MU}}(\mathcal O(1))$. A line with first Chern class $h$ contributes $1+\sum_{i\ge1}b_i h^i$ to the total characteristic class. The stable tangent bundle of $\mathbb{CP}^n$ satisfies $T\mathbb{CP}^n\oplus1\cong(n+1)\mathcal O(1)$. Multiplicativity therefore gives the total **normal** class
$$\Bigl(1+\sum_{i\ge1} b_i h^i\Bigr)^{-(n+1)}.$$
Extracting $b^\alpha$ gives $(-1)^r\binom{n+r}{r}\dfrac{r!}{\prod_i\alpha_i!}h^{|\alpha|}$. For $|\alpha|\le n$, the transverse intersection of $|\alpha|$ hyperplanes represents $h^{|\alpha|}$ and pushes forward to $[\mathbb{CP}^{n-|\alpha|}]$; for $|\alpha|>n$ the class vanishes. This also explains why the sign depends on the number of parts, not their total weight.

### Example. A single part

For a single part of size $j\le n$ the value is $-(n+1)[\mathbb{CP}^{n-j}]$. In particular $s_{(1)}[\mathbb{CP}^1]=-2$, the coefficient used in the [cyclic power of the projective line](#reference/mu-power-operations?at=mu-cyclic-power-finite-complexes&heading=Example.+%24%5B%5Cmathbb%7BCP%7D%5E1%5D%24+with+%24m%3D3%24).

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part I, Theorems 4.1(iv) and 5.1(v)–(vii): the operation on line and bundle classes. Part II, Corollary 9.2 and Propositions 9.4, 11.2: the logarithm, change of coordinate and pairing with the right unit.
- [Novikov · The methods of algebraic topology from the viewpoint of cobordism theory](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Novikov.pdf) — §5, pp. 23–24: characteristic-class operations and the distinction between tangent and normal conventions; Appendix 1, pp. 73–74: Miščenko’s logarithm and the single-part operation on projective spaces. The general multiplicity formula above is obtained by expanding the total normal class.
- [Peterson · Formal Geometry and Bordism Operations (corrected notes)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf) — Definitions 2.5.1–2.5.2, Remark 2.5.3 and Definition 2.5.4, pp. 100–102: monomial symmetric classes, the direct-sum formula and the action on the universal bundle class.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2) — §2.2 for the coordinate convention and §2.5, (2.4), for the right unit. Extracting coefficients of the transported logarithm gives the same formula.
