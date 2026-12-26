---
kind: Cohomology
objects: [bu, cochains-bu]
related: [bu-general-homology, bu-finite-rank-homology]
names:
  - Whitney sum formula in cohomology
  - Whitney sum pullback on Chern classes of BU(m) times BU(n)
  - Whitney sum on BU cohomology
crossReferenceTitle: 'Whitney sum on the Chern classes of $BU$'
---

# Whitney sum on $BU$

## Result

Let $c_i$ be the universal $E$-Chern classes and $c_0=1$. For complex-oriented $E$, write $c_i'=c_i\otimes 1$ and $c_i''=1\otimes c_i$ on $BU\times BU$. Whitney sum induces
$$\begin{aligned}
\oplus^*\colon E^*(BU)&\longrightarrow E^*(BU\times BU)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[c_1',c_1'',c_2',c_2'',\ldots]]\\
c_k&\longmapsto\sum_{i+j=k} c_i' c_j''.
\end{aligned}$$ {.primary}
For $BU(m)\times BU(n)\to BU(m+n)$ the sum is over $i\le m$ and $j\le n$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3(iii)–(v), for Whitney sum and restriction in rank.
