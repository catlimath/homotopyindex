---
kind: Homology
objects: [bu, torus, ku-periodic]
aliases:
  - 'KU_0(BU(n))'
  - 'KU_0(BT^n)'
  - 'KU homology of BU(n)'
  - 'exterior power dual basis on BU(n)'
related:
  - ku-bu-n-representation
  - bu-finite-rank-homology
  - ku-special-symplectic-finite-duals
  - bsp-characteristic-pairing
names:
  - Basis dual to exterior power monomials in KU-homology of BU(n)
  - KU-homology of BT^n
  - KU-homology of BU(n)
index:
  - continuous dual
  - augmentation ideal
  - exterior powers
  - Atiyah–Segal completion theorem
---

# $\mathrm{KU}_0(BU(n))$ and $\mathrm{KU}_0(BT^n)$

## Result

For the universal $n$-plane $V$ on $BU(n)$ and the lines $L_i$ pulled back from the factors of $BT^n=(\mathbb{CP}^\infty)^n$, let $t_i=[\Lambda^i V]-\binom ni$ and $y_i=[L_i]-1$. Write $[t^I]$ and $[y^I]$ for coefficient extraction in the [completed representation rings](#reference/cohomology-bu?at=ku-bu-n-representation). Then
$$\begin{aligned}
\mathrm{KU}_0(BU(n))&=\mathbb Z\{[t^I]\mid I\in\mathbb N^n\},&
\mathrm{KU}_1(BU(n))&=0,\\
\mathrm{KU}_0(BT^n)&=\mathbb Z\{[y^I]\mid I\in\mathbb N^n\},&
\mathrm{KU}_1(BT^n)&=0.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

Both spaces have only even cells. The $\mathrm{KU}$-homology of each finite skeleton is free and concentrated in even degrees. Passing to the colimit gives the continuous dual of $\mathrm{KU}^0$ with values in discrete $\mathbb Z$. The Chern classes have weights $1,\ldots,n$, so the weight and augmentation filtrations are cofinal. The change to reduced exterior powers preserves the augmentation ideal. Thus every continuous functional is a finite sum of coefficient functionals.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — Theorem 2.1, Proposition 4.2 and Proposition 6.1(i)–(ii): the pro-completion and representation rings for torus and unitary group.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemmas 2.14 and 4.1–4.2: free line and finite-rank homology and Kronecker pairing. Use degree zero and the continuous coefficient functionals in the Atiyah–Segal coordinates.
