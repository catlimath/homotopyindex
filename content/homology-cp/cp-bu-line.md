---
title: 'The map on homology induced by $\mathbb{CP}^\infty\to BU$ classifying $L-1$'
display: 'The map $\mathbb{CP}^\infty\to BU$ classifying $L-1$'
kind: Homology
objects: [cp, bu, e-cp, e-bu, cochains-cp, cochains-bu]
aliases:
  - 'tautological line'
  - 'L-1'
  - 'section of the determinant'
  - 'maps into BU'
related: [cp-bu-line-cohomology, bu-det, bu-general-homology, cp-general-homology]
arrows:
  - {from: cp, to: bu, role: named}
  - {from: e-cp, to: e-bu, role: named}
  - {from: cochains-bu, to: cochains-cp, role: named}
names:
  - Image of the beta classes in BU
  - Line bundle inclusion CP infinity to BU on homology
  - name: Why the CP infinity line map to BU is not a Pontryagin ring map
    heading: Why this is not a ring section
index:
  - virtual line bundle
  - Whitney sum
  - determinant line bundle
---

# The map $\mathbb{CP}^\infty\to BU$ classifying $L-1$

## Result

Let $\lambda\colon\mathbb{CP}^\infty\to BU$ classify $L-1$ for the tautological line $L$. Fix a complex orientation of a homotopy-commutative ring spectrum $E$ and let $\beta_i$ be dual to $c_1^E(L)^i$. With the [polynomial generators of $E_*(BU)$](#reference/homology-bu?at=bu-general-homology) defined by this line inclusion,
$$\begin{aligned}
\lambda_*\colon E_*(\mathbb{CP}^\infty)&\longrightarrow E_*(BU)\\
E_*\{\beta_0,\beta_1,\ldots\}&\longrightarrow E_*[b_1,b_2,\ldots]\\
\beta_i&\longmapsto b_i,\qquad b_0=1,\quad |b_i|=2i.
\end{aligned}$$ {.primary}
The map $\lambda_*$ is an $E_*$-module section of $\det_*$.

## Details

### Why this is not a ring section {.explanation}

The identity $\det(L-1)=L$ gives $\det_*\lambda_*=\mathrm{id}$. For tensor product on $\mathbb{CP}^\infty$ and Whitney sum on $BU$, integral homology gives
$$\lambda_*(\beta_1^2)=2b_2\ne b_1^2=\lambda_*(\beta_1)^2.$$

### Example. The virtual bundle $1-L$

For the map $\lambda^-$ classifying $1-L$, write $B(t)=1+\sum_{i\ge1}b_i t^i$. Then
$$\begin{aligned}
(\lambda^-)_*\colon E_*(\mathbb{CP}^\infty)&\longrightarrow E_*(BU)\\
E_*\{\beta_0,\beta_1,\ldots\}&\longrightarrow E_*[b_1,b_2,\ldots]\\
\beta_i&\longmapsto[t^i]B(t)^{-1}.
\end{aligned}$$

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §2, Lemma 2.2 (line-bundle multiplication); §3 before Proposition 3.4 (inclusion, section and splitting); §4 (determinant).
