---
title: '$\mathrm{KU}^0(BU(n))$ and $\mathrm{KU}^0(BT^n)$ · Exterior powers and line characters'
display: '$\mathrm{KU}^0(BU(n))$ and $\mathrm{KU}^0(BT^n)$'
kind: Cohomology
objects: [bu, torus, ku-periodic]
aliases:
  - 'K^0(BU(n)) and K^0(BT^n) · Exterior powers and line characters'
  - '$K^0(BU(n))\cong\mathbb Z[[\lambda^1-n,\ldots,\lambda^n-1]]$'
  - '$K^0(BU(n))$ and $K^0(BT^n)$ as power series in $\lambda^i-\binom ni$ and $x_j-1$'
  - 'K(BU(n))'
  - 'KU^*(BU(n))'
  - 'K-theory of BU(n) exterior powers'
  - 'K(BT^n) power series'
  - 'K-theory of BU(1)^n'
  - 'determinant line bundle K-theory BU(n)'
related:
  - ku-bsu-bsp-exterior-powers
  - bu-general-cohomology
  - ku-bg-finite-completion
  - ku-unitary-finite-duals
  - ku-torus-unitary-pushforward
  - ku-torus-unitary-pullback
  - bsp-general-cohomology
names:
  - exterior power generators of KU^0(BU(n))
  - KU cohomology of BT^n
  - KU cohomology of BU(n)
  - exterior powers and torus characters in K theory
  - name: completing R(U(n)) at the augmentation ideal
    heading: Completion at the augmentation ideal
index:
  - term: completed representation ring
    principal: true
  - exterior powers
  - augmentation ideal
  - Atiyah–Segal completion theorem
---

# $\mathrm{KU}^0(BU(n))$ and $\mathrm{KU}^0(BT^n)$

## Result

For the universal $n$-plane $V$ on $BU(n)$ and the pullbacks $L_j$ of the tautological line along the $n$ projections of $BT^n=(\mathbb{CP}^\infty)^n$, let $t_i=[\Lambda^iV]-\binom ni$ and $y_j=[L_j]-1$. Then
$$\begin{aligned}
\mathrm{KU}^0(BU(n))&=\mathbb Z[[t_1,\ldots,t_n]],&
\mathrm{KU}^1(BU(n))&=0,\\
\mathrm{KU}^0(BT^n)&=\mathbb Z[[y_1,\ldots,y_n]],&
\mathrm{KU}^1(BT^n)&=0.
\end{aligned}$$ {.primary}

## Details

### Completion at the augmentation ideal {.explanation}

The [change of generators from the Chern classes](#reference/cohomology-bu?at=ku-stable-classifying) is triangular with diagonal entries $1$. This gives the stated power series ring. Equivalently, the Atiyah–Segal completion theorem gives the completions of the representation rings at their augmentation ideals. The determinant $1+t_n$ is already invertible in the power series ring, so completing $R(U(n))=\mathbb Z[t_1,\ldots,t_n,(1+t_n)^{-1}]$ gives the first formula. For the torus each $1+y_j$ is invertible by the same argument.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — J. Differential Geom. 3 (1969); Proposition 4.2, p. 10, for compact Lie $G$ and $X=\mathrm{pt}$; p. 3 for $\mathrm{KU}^*_G(X)\cong \mathrm{KU}^*(X)\otimes R(G)$ on trivial $G$-spaces (so $\mathrm{KU}^1_G(\mathrm{pt})=0$); Proposition 6.1(i)–(ii), p. 13: $R(T)\cong\mathbb Z[X,X^{-1}]$ and $R(U(n))\cong\mathbb Z[\lambda_1,\ldots,\lambda_n,\lambda_n^{-1}]$ with $\lambda_i$ the exterior powers of the standard representation; §3, Step 1, p. 6, for $T$ and the standard character.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, (2.3), (2.9), and Lemmas 2.5 and 4.3. The exterior power presentation follows by splitting into lines.
