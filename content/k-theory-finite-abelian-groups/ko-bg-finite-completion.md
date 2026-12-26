---
kind: Cohomology
objects: [ba-finite, ko-periodic, ku-periodic]
related: [ku-bg-finite-completion, ko-b-elementary-two, ko-bg-odd-order, ku-ko-coefficients]
names:
  - KO-cohomology of finite groups
  - KO^*(BG)
  - Atiyah–Segal completion theorem for real K-theory
  - Completed real representation ring of a finite group
index:
  - Atiyah–Segal completion theorem
  - realification
  - quaternionic representations
---

# $\mathrm{KO}^*(BG)$ and the completed real representation ring

## Result

Let $G$ be a finite group and let $I=\ker(\dim_{\mathbb R}\colon\mathrm{RO}(G)\to\mathbb Z)$. The Atiyah–Segal completion theorem gives

$$\mathrm{KO}^*(BG)\cong\mathrm{KO}_G^*(*)^\wedge_I,\qquad
\mathrm{KO}^0(BG)\cong\mathrm{RO}(G)^\wedge_I.$$ {.primary}

Let $R(G)$ and $\mathrm{RSp}(G)$ be the groups of virtual complex and quaternionic representations. Write

$$\begin{aligned}
c\colon\mathrm{RO}(G)&\longrightarrow R(G),& V&\longmapsto\mathbb C\otimes_{\mathbb R}V,\\
r\colon R(G)&\longrightarrow\mathrm{RO}(G),& V&\longmapsto V_{\mathbb R},\\
j\colon\mathrm{RSp}(G)&\longrightarrow R(G),& V&\longmapsto V_{\mathbb C},\\
h\colon R(G)&\longrightarrow\mathrm{RSp}(G),& V&\longmapsto\mathbb H\otimes_{\mathbb C}V.
\end{aligned}$$

Before completion the $\mathrm{RO}(G)$-modules in one period are

$$\mathrm{KO}_G^{-d}(*)\cong
\begin{cases}
\mathrm{RO}(G)&d=0,\\
\mathrm{RO}(G)/rR(G)&d=1,\\
R(G)/j\mathrm{RSp}(G)&d=2,\\
0&d=3,7,\\
\mathrm{RSp}(G)&d=4,\\
\mathrm{RSp}(G)/hR(G)&d=5,\\
R(G)/c\mathrm{RO}(G)&d=6.
\end{cases}$$ {.computation}

## Details

### Decomposition by representation type {.explanation}

Additively, each irreducible real representation $V$ contributes one summand to $\mathrm{KO}_G^{-d}(*)$, according to its endomorphism algebra:

$$\begin{array}{c|ccc}
\operatorname{End}_G(V)&\mathbb R&\mathbb C&\mathbb H\\\hline
\text{summand}&\mathrm{KO}_d&\mathrm{KU}_d&\mathrm{KO}_{d+4}
\end{array}$$

Tensoring with a real representation can mix the summands. The $I$-adic completion is taken on the entire $\mathrm{RO}(G)$-module in each degree.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — §6, p. 13, for trivial involution, Theorem 7.1 and Remark (i), p. 14, for completion, Proposition 8.1, p. 15, and the proof of Proposition 8.2, pp. 16–17, for the three representation types. The list of modules is on p. 17 immediately after Proposition 8.2.
