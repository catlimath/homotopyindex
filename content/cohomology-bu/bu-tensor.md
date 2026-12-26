---
title: 'Tensor products'
kind: Cohomology
objects: [bu, cp]
related: [bu-finite-rank-cohomology, cp-general-cohomology, bu-dual]
crossReferenceTitle: 'Tensor products in $E^*(BU)$'
names:
  - name: 'Chern classes of a tensor product of bundles'
    heading: Tensor products at finite rank
  - 'tensor product of virtual bundles on BU'
  - name: 'tensor product on BU(m) and BU(n)'
    heading: Tensor products at finite rank
---

# Tensor products

## Result

Let $\mu\colon BU\times BU\to BU$ classify the tensor product of the two universal virtual bundles of rank zero. For complex-oriented $E$, let $c'_k=e_k(x)$ and $c''_k=e_k(y)$ be the elementary symmetric functions in the Chern roots of the two factors. On $BU(m)\times BU(n)$ only the first $m$ roots $x_i$ and the first $n$ roots $y_j$ contribute to the product below.
$$\begin{aligned}
\mu^*\colon E^*(BU)&\longrightarrow E^*(BU\times BU)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[c'_1,c''_1,c'_2,c''_2,\ldots]]\\
c_k&\longmapsto [t^k]\prod_{i,j\ge1}
\frac{1+(x_i+_E y_j)t}{(1+x_it)(1+y_jt)}.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

On $BU(m)\times BU(n)$ the virtual bundles are $V-m$ and $W-n$, where $V$ and $W$ are the universal bundles. After splitting $V$ and $W$ into lines $L_i$ and $M_j$,
$$(V-m)(W-n)=\sum_{i=1}^m\sum_{j=1}^n (L_i\otimes M_j-L_i-M_j+1).$$
Each factor in the product is the total Chern class of one summand. It equals $1$ when either root is zero, so these products are compatible under stabilization.

### Tensor products at finite rank

Let $V$ and $W$ be the universal bundles on $BU(m)$ and $BU(n)$, with $E$-Chern roots $x_i$ and $y_j$. Write $c'_i=c_i^E(V)$ and $c''_j=c_j^E(W)$. Let $e_k$ denote the $k$th elementary symmetric polynomial. The map $\tau$ classifying $V\otimes W$ induces
$$\begin{aligned}
\tau^*\colon E^*(BU(mn))&\longrightarrow E^*(BU(m)\times BU(n))\\
E^*[[c_1,\ldots,c_{mn}]]&\longrightarrow E^*[[c'_1,\ldots,c'_m,c''_1,\ldots,c''_n]]\\
c_k&\longmapsto e_k\bigl(x_i+_E y_j\mid 1\le i\le m,\ 1\le j\le n\bigr).
\end{aligned}$$ {.computation}

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, equation (2.6) and Lemmas 2.5, 2.7, and 4.3. Apply the splitting principle to the tensor products of the line summands.
