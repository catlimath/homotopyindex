---
kind: Power operations
objects: [mu]
related: [mu-dyer-lashof, dyer-lashof-operations]
names:
  - Dyer Lashof on MU at odd primes
  - Dyer Lashof indecomposables MU
  - name: Dyer Lashof operations on Newton primitives of MU
    heading: Newton primitives
index:
  - Dyer–Lashof operations
  - Thom isomorphism
---

# Operations at odd primes

## Result

Let $p$ be odd. Let $L$ be the tautological line on $\mathbb{CP}^\infty$ and $\beta_k\in H_{2k}(\mathbb{CP}^\infty;\mathbb F_p)$ the class dual to $c_1(L)^k$. Define $b_k$ by
$$\begin{aligned}
H_*(\mathbb{CP}^\infty;\mathbb F_p)&\xrightarrow{(L-1)_*} H_*(BU;\mathbb F_p)&&\xrightarrow[\cong]{\mathrm{Thom}} H_*(\mathrm{MU};\mathbb F_p)\\
\beta_k&\longmapsto (L-1)_*\beta_k&&\longmapsto b_k.
\end{aligned}$$
Let $I=(b_1,b_2,\ldots)\subset H_*(\mathrm{MU};\mathbb F_p)=\mathbb F_p[b_1,b_2,\ldots]$. For $r\ge k\ge1$,
$$Q^rb_k\equiv(-1)^{r+k+1}\binom{r-1}{k}b_{k+r(p-1)}\pmod{I^2}.$$ {.primary}
We have $Q^rb_k=0$ for $r<k$, $Q^kb_k=b_k^p$, and $\beta Q^rb_k=0$ for all $r$.

## Details

### Newton primitives

For the [Thom generators](#reference/mu-homology-operations?at=mu-dyer-odd) $b_i$ of $H_*(\mathrm{MU};\mathbb F_p)$ at odd $p$, let $N_k(b)$ denote the $k$th Newton polynomial in $b_1,\ldots,b_k$, so
$$N_k(b)=\sum_{j=1}^{k-1}(-1)^{j-1}b_jN_{k-j}(b)+(-1)^{k-1}kb_k.$$
These classes are primitive for the coproduct induced by the diagonal of $BU$ via the Thom isomorphism. For $r\ge k\ge1$,
$$Q^rN_k(b)=(-1)^{r+k}\binom{r-1}{k-1}N_{k+r(p-1)}(b).$$ {.computation}
For $I=(b_1,b_2,\ldots)$, the recursion gives $N_k(b)\equiv(-1)^{k-1}kb_k\pmod{I^2}$, and $N_{pj}(b)=N_j(b)^p$.

### Example. The first generator

At $p=3$, $Q^2b_1=-N_5(b)\equiv b_5\pmod{I^2}$ for $I=(b_1,b_2,\ldots)$.

## Sources

- [Lance · Steenrod and Dyer–Lashof operations on BU (1983)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/lance.pdf) — §2 for the generators $d_k=b_k$ dual to $c_1^k$, and Theorem 4.1(g)–(h), p. 504, for Kochman’s formulas.
- [Senger · The Brown–Peterson spectrum is not $E_{2(p^2+2)}$ at odd primes (2022)](https://arxiv.org/pdf/1710.09822v2) — §§1.5 and 4.1, pp. 4 and 19–20, for the generators and the Newton formula under the Thom isomorphism.
