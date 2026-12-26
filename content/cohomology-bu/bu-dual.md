---
title: 'Dual bundles'
kind: Cohomology
objects: [bu, cp]
related: [bu-finite-rank-cohomology, cp-general-cohomology, bu-tensor]
crossReferenceTitle: 'Dualization in $E^*(BU)$'
names:
  - 'Chern classes of the dual bundle on BU'
  - 'dual bundle on BU(n) in oriented cohomology'
  - 'complex conjugation on BU(n)'
---

# Dual bundles

## Result

Let $d\colon BU\to BU$ classify the dual of the universal virtual bundle of rank zero. For complex-oriented $E$, write $c_k=e_k(x_1,x_2,\ldots)$ in terms of the $E$-Chern roots. With $[-1]_E$ denoting the formal inverse,
$$\begin{aligned}
d^*\colon E^*(BU)&\longrightarrow E^*(BU)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[c_1,c_2,\ldots]]\\
c_k&\longmapsto e_k\bigl([-1]_E(x_1),[-1]_E(x_2),\ldots\bigr).
\end{aligned}$$ {.primary}
For $d\colon BU(n)\to BU(n)$ the same formula holds with just the first $n$ roots.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, equation (2.6) and Lemmas 2.5, 2.7, and 4.3. For a line bundle $L$, the identity $L\otimes L^*\cong 1$ gives $c_1^E(L^*)=[-1]_E(c_1^E(L))$.
