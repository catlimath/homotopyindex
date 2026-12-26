---
kind: Homology
browse: maps
objects: [bu, torus, ku-periodic]
related: [ku-bu-n-representation, ku-unitary-finite-duals, ku-torus-unitary-pullback]
names:
  - BT^n to BU(n) pushforward on KU_0
  - Maximal torus inclusion on KU-homology of BU(n)
index:
  - elementary symmetric functions
  - exterior powers
  - Kronecker pairing
---

# The maximal torus $BT^n\to BU(n)$ on $\mathrm{KU}_0$

## Result

Let $j\colon BT^n\to BU(n)$ be induced by the diagonal torus. The universal $n$-plane $V$ restricts to $\bigoplus_{i=1}^n L_i$, where $L_i$ is pulled back from the $i$th factor of $BT^n=(\mathbb{CP}^\infty)^n$. Write $[y^I]$ and $[t^J]$ for coefficient extraction in $y_i=[L_i]-1$ and $t_i=[\Lambda^i V]-\binom ni$, respectively. For the elementary symmetric polynomials $e_i$, let
$$P_i=j^*t_i=e_i(1+y_1,\ldots,1+y_n)-\binom ni.$$
Then
$$\begin{aligned}
j_*\colon\mathrm{KU}_0(BT^n)&\longrightarrow\mathrm{KU}_0(BU(n))\\
\mathbb Z\{[y^I]\mid I\in\mathbb N^n\}&\longrightarrow\mathbb Z\{[t^J]\mid J\in\mathbb N^n\}\\
[y^I]&\longmapsto\sum_{|J|\le |I|}\bigl([y^I]P_1^{J_1}\cdots P_n^{J_n}\bigr)[t^J],
\end{aligned}$$ {.primary}
where $|I|=\sum_i I_i$.

## Details

### Explanation {.explanation}

The [restriction to the maximal torus](#reference/cohomology-bu?at=ku-torus-unitary-pullback) sends $t_i$ to $P_i$. The coefficient of $[t^J]$ is the pairing with $j^*(t^J)$. It vanishes for $|J|>|I|$ since every $P_i$ has zero constant term.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — Propositions 4.2 and 6.1(i)–(ii): restriction to the diagonal torus sends the exterior powers to elementary symmetric functions in the line characters. Transpose this substitution on each finite truncation.
