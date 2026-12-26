---
kind: Cohomology
objects: [bsu, cochains-bsu]
related: [bu-whitney, bsu-general-cohomology, bsu-homology]
names:
  - Whitney sum on BSU cohomology
crossReferenceTitle: 'Whitney sum on the Chern classes of $BSU$'
---

# Whitney sum on $BSU$

## Result

Let $\bar c_i$ be the restricted $E$-Chern classes, with $\bar c_0=1$ and $\bar c_1$ determined by the [determinant relation](#reference/cohomology-bsu?at=bsu-bu-cohomology). For complex-oriented $E$, write $\bar c_i'=\bar c_i\otimes 1$ and $\bar c_i''=1\otimes \bar c_i$ on $BSU\times BSU$. Whitney sum induces
$$\begin{aligned}
\oplus^*\colon E^*(BSU)&\longrightarrow E^*(BSU\times BSU)\\
E^*[[\bar c_2,\bar c_3,\ldots]]&\longrightarrow E^*[[\bar c_2',\bar c_2'',\bar c_3',\bar c_3'',\ldots]]\\
\bar c_k&\longmapsto\sum_{i+j=k} \bar c_i' \bar c_j''.
\end{aligned}$$ {.primary}
For $BSU(m)\times BSU(n)\to BSU(m+n)$ the sum is over $i\le m$ and $j\le n$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3. The formula restricts to bundles with trivialized determinant.
