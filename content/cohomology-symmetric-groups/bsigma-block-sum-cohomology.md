---
kind: Cohomology
browse: maps
objects: [bsigma, hf]
aliases: ['symmetric group block sum restriction', 'BSigma block sum coproduct on cohomology']
related: [bsigma-mod-odd-dyer-lashof, bsigma-mod2-dyer-lashof, bsigma-stabilization-cohomology]
names:
  - block sum pullback on mod p cohomology of symmetric groups
  - restriction to a two block Young subgroup in symmetric group cohomology
index:
  - Kronecker pairing
  - Koszul sign
  - weight grading
---

# $B\Sigma_a\times B\Sigma_b\to B\Sigma_{a+b}$ · Block sum on cohomology

## Scope

Let $s\colon B\Sigma_a\times B\Sigma_b\to B\Sigma_{a+b}$ be the block inclusion. In the Dyer–Lashof basis [at $p=2$](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) or [at odd primes](#reference/homology-symmetric-groups?at=bsigma-mod-odd-dyer-lashof), fix an order on the generators, including $[1]\in H_0(B\Sigma_1;\mathbb F_p)$. A monomial in $H_d(B\Sigma_m;\mathbb F_p)$ has weight $m$ and degree $d$.

## Result

Let $M^\vee$ be the Kronecker dual of a basis monomial $M$ of weight $a+b$ and degree $d$. Write $\epsilon(U,V)$ for the Koszul sign of sorting the factors of $U*V$ into the chosen order, where $*$ denotes block sum. Then
$$\begin{aligned}
s^*\colon H^d(B\Sigma_{a+b};\mathbb F_p)&\longrightarrow
\bigoplus_{i+j=d} H^i(B\Sigma_a;\mathbb F_p)\otimes H^j(B\Sigma_b;\mathbb F_p)\\
M^\vee&\longmapsto
\sum_{\substack{\operatorname{wt}(U)=a,\ \operatorname{wt}(V)=b\\
|U|+|V|=d,\ U*V=\epsilon(U,V)M}}
\epsilon(U,V)\,(U\otimes V)^\vee.
\end{aligned}$$ {.primary}

Here $(U\otimes V)^\vee$ is dual to the external product of the homology basis elements $U$ and $V$. At $p=2$, all signs are $+1$. For $b=1$ this gives [stabilization](#reference/cohomology-symmetric-groups?at=bsigma-stabilization-cohomology).

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Theorem 4.1 and its $CS^0$ example, p. 40, and basis (1)–(2), p. 42. Transpose the free graded-commutative product in weights $a,b$ using the finite basis in each degree.
