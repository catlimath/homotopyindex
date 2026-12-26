---
title: Determinant BU to CP infinity
display: 'The determinant $BU\to\mathbb{CP}^\infty$'
kind: Homology
objects: [bu, cp, bsu, e-bu, e-cp]
aliases:
  - 'det'
  - 'determinant map'
  - 'maps out of BU'
  - 'maps into CP∞'
related:
  - bu-det-cohomology
  - bsu-bu-homology-image
  - bsu-bu-homology
  - cp-bu-line
  - cp-general-homology
  - bu-general-homology
arrows:
  - {from: bu, to: cp, role: named}
  - {from: e-bu, to: e-cp, role: named}
names:
  - BU to CP infinity pushforward
  - Determinant on BU homology
  - determinant map on BU
  - BU to CP
index:
  - determinant line bundle
  - divided power algebra
  - first Chern class
crossReferenceTitle: 'The determinant on $E_*(BU)$'
---

# The determinant $BU\to\mathbb{CP}^\infty$

## Result

Let $E$ be complex oriented, $\beta_i$ dual to $c_1^E(L)^i$, and $b_i$ its image under $L\mapsto L-1$. The determinant induces a ring map from Whitney sum to the [tensor product of lines](#reference/homology-cp?at=cp-general-homology),
$$\begin{aligned}
\det\nolimits_*\colon E_*(BU)&\longrightarrow E_*(\mathbb{CP}^\infty)\\
E_*[b_1,b_2,\ldots]&\longrightarrow E_*\{\beta_0,\beta_1,\ldots\}\\
b_i&\longmapsto\beta_i.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

We have $\det(L-1)=L$ and $\det(V\oplus W)=\det(V)\otimes\det(W)$.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §2, Lemma 2.2 (line-bundle multiplication); §3 before Proposition 3.4 (splitting using $1-L$, and the alternate convention $L-1$ used here for the section of the determinant); §4 (determinant).
- [Bruner–Catanzaro–May · Characteristic Classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, §1: the special unitary group, determinant, and first Chern class.
