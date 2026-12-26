---
kind: Homology
objects: [bu, cp, e-bu, ku-bu, ku-periodic]
related: [bu-general-homology, cp-bu-line, ku-zero-space-hopf-ring]
names:
  - coproduct on BU homology
  - name: change of generators in BU homology
    heading: The conventions $L-1$ and $1-L$
crossReferenceTitle: 'Coproduct and antipode on $E_*(BU)$'
---

# Coproduct and antipode on $E_*(BU)$

## Result

For complex-oriented $E$, let $b_i$ be the image of the class dual to $c_1^E(L)^i$ under $L\mapsto L-1$. The diagonal $\Delta\colon BU\to BU\times BU$ induces
$$\begin{aligned}
\Delta_*\colon E_*(BU)&\longrightarrow E_*(BU\times BU)\\
E_*[b_1,b_2,\ldots]&\longrightarrow E_*[b_1,b_2,\ldots]\otimes_{E_*}E_*[b_1,b_2,\ldots]\\
b_k&\longmapsto\sum_{i+j=k} b_i\otimes b_j,\qquad b_0=1.
\end{aligned}$$ {.primary}

## Details

### The conventions $L-1$ and $1-L$

Let $\lambda_\pm\colon\mathbb{CP}^\infty\to BU$ classify $\pm(L-1)$ and let $\beta_i$ be dual to $c_1^E(L)^i$. For $b_i=(\lambda_+)_*\beta_i$ and $b_0=1$, the antipode $\chi$ satisfies
$$\begin{aligned}
\chi\colon E_*(BU)&\longrightarrow E_*(BU)\\
E_*[b_1,b_2,\ldots]&\longrightarrow E_*[b_1,b_2,\ldots]\\
b_k&\longmapsto(\lambda_-)_*\beta_k=[t^k]\left(\sum_{i\ge0}b_it^i\right)^{-1}.
\end{aligned}$$ {.computation}
Laures writes $b'_i$ for our $b_i$ and $b_i$ for $(\lambda_-)_*\beta_i$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.14 and Corollary 2.18 for the diagonal on the line classes; §4, opening Whitney sum diagram and Lemma 4.1(ii)–(iii) for the finite-rank products, stable polynomial ring, and coproduct.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, paragraph preceding Proposition 3.4: the polynomial generators from the map classifying $L-1$, and the reciprocal series.
