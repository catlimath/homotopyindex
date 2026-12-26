---
kind: Cohomology
browse: maps
objects: [bu, torus, ku-periodic]
aliases:
  - '$BT^n\to BU(n)$ on $K^0$'
related: [ku-bu-n-representation, ku-torus-unitary-pushforward]
names:
  - maximal torus restriction in K theory of BU(n)
  - pullback of exterior powers to BT^n
index:
  - term: restriction to a maximal torus
    principal: true
  - exterior powers
  - elementary symmetric functions
  - determinant line bundle
---

# Restriction to the maximal torus in $\mathrm{KU}^0$

## Result

Let $j\colon BT^n\to BU(n)$ be induced by the inclusion of the diagonal torus. For the universal $n$-plane $V$ on $BU(n)$,
$$j^*V\cong\bigoplus_{a=1}^n L_a,\qquad L_a=\operatorname{pr}_a^*L,$$
where $\operatorname{pr}_a\colon BT^n=(\mathbb{CP}^\infty)^n\to\mathbb{CP}^\infty$ is the $a$th projection and $L$ is the tautological line.

Write $t_i=[\Lambda^iV]-\binom ni$ and $y_a=[L_a]-1$. Then
$$\begin{aligned}
j^*\colon\mathrm{KU}^0(BU(n))&\hookrightarrow\mathrm{KU}^0(BT^n)\\
\mathbb Z[[t_1,\ldots,t_n]]&\longrightarrow\mathbb Z[[y_1,\ldots,y_n]]\\
t_i&\longmapsto\sum_{r=1}^i\binom{n-r}{i-r}e_r(y_1,\ldots,y_n).
\end{aligned}$$ {.primary}
The image consists of the symmetric series in $y_1,\ldots,y_n$.

## Details

### Explanation {.explanation}

The $i$th exterior power restricts to $e_i(1+y_1,\ldots,1+y_n)$. Subtracting its rank leaves a triangular change of generators from the elementary symmetric functions, with diagonal entries $1$.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — J. Differential Geom. 3 (1969); Proposition 4.2, p. 10, for compact Lie $G$ and $X=\mathrm{pt}$; p. 3 for $\mathrm{KU}^*_G(X)\cong \mathrm{KU}^*(X)\otimes R(G)$ on trivial $G$-spaces (so $\mathrm{KU}^1_G(\mathrm{pt})=0$); Proposition 6.1(i)–(ii), p. 13: $R(T)\cong\mathbb Z[X,X^{-1}]$ and $R(U(n))\cong\mathbb Z[\lambda_1,\ldots,\lambda_n,\lambda_n^{-1}]$ with $\lambda_i$ the exterior powers of the standard representation; §3, Step 1, p. 6, for $T$ and the standard character.
