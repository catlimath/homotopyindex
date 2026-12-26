---
title: 'Stable operations as the graded dual'
kind: Operations
objects: [mu]
index:
  - term: Landweber–Novikov operations
    principal: true
names:
  - stable operations in complex bordism as the dual of MU cooperations
  - stable MU operations as the completed graded dual of cooperations
  - Landweber Novikov operations
---

# Stable operations as the graded dual

## Result

For a multi-index $\alpha=(\alpha_1,\alpha_2,\ldots)$ of nonnegative integers with finite support, write
$$b^\alpha=\prod_{i\ge1}b_i^{\alpha_i},\qquad |\alpha|=\sum_{i\ge1}i\alpha_i.$$
Let $s_\alpha\in\mathrm{MU}^{2|\alpha|}(\mathrm{MU})$ be the Landweber–Novikov operation dual to $b^\alpha$ in the left $\mathrm{MU}_*$-basis of $\mathrm{MU}_*\mathrm{MU}$. As a graded module,
$$\mathrm{MU}^q(\mathrm{MU})\cong\prod_\alpha \mathrm{MU}_{2|\alpha|-q}\,s_\alpha.$$ {.primary}
Multiplication of operations is composition. The total operation $S=\sum_\alpha b^\alpha s_\alpha$ satisfies $S(xy)=S(x)S(y)$ and sends the universal coordinate $z$ to $z+\sum_{i\ge1}b_i z^{i+1}$. On coefficients, $\eta_R(x)=\sum_\alpha s_\alpha(x)b^\alpha$.

## Details

### Explanation {.explanation}

The monomials $b^\alpha$ give an equivalence of left $\mathrm{MU}$-modules
$$\bigvee_\alpha\Sigma^{2|\alpha|}\mathrm{MU}\simeq\mathrm{MU}\otimes\mathrm{MU}.$$
Applying $[-,\Sigma^q\mathrm{MU}]_{\mathrm{MU}}$ turns the wedge into a product.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.5(ii) and Corollary 6.5: polynomial generators and orientations; Corollary 9.2, Proposition 9.4 and (9.5): change of logarithm; Theorem 11.3(ii)–(iv): structure maps. The graded dual follows by module adjunction.
