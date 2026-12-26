---
kind: Maps
objects: [sp-group, su-group, hz]
aliases:
  - 'quaternionification on homology of Omega SU(n)'
  - 'complexification on homology of Omega Sp(n)'
  - 'Omega Sp(n) to Omega SU(2n)'
  - 'Omega SU(n) to Omega Sp(n)'
related: [loop-sp-homology, loop-su-homology, loop-sp-oriented-maps]
names:
  - Loop Sp(n) to loop SU(2n) on homology
  - Quaternionification on integral homology of loop groups
  - name: loop inclusion of Sp(2) into SU(4) on integral homology
    heading: Example. $Sp(2)\hookrightarrow SU(4)$
index:
  - term: quaternionification
    principal: true
  - Schur P-functions
  - complete homogeneous symmetric functions
  - term: complexification
    principal: true
---

# $\Omega SU(n)\to\Omega Sp(n)\to\Omega SU(2n)$ on homology

## Scope

For $n\ge1$, write $h_i$ for the complete homogeneous symmetric functions in $H_*(\Omega SU)$ and $z_i$ for the one-row Schur $P$-functions in $H_*(\Omega Sp)$. Both classes have degree $2i$.

## Result

Quaternionification $q\colon SU(n)\to Sp(n)$ regards a complex matrix as a quaternionic matrix. It induces

$$\begin{aligned}
(\Omega q)_*\colon H_*(\Omega SU(n);\mathbb Z)&\longrightarrow H_*(\Omega Sp(n);\mathbb Z)\\
\mathbb Z[h_1,\ldots,h_{n-1}]&\longrightarrow\mathbb Z[z_1,z_3,\ldots,z_{2n-1}]\\
h_i&\longmapsto 2z_i\qquad(1\le i<n).
\end{aligned}$$ {.primary}

For even $i$, reduce $z_i$ using $z_{2k}=-\sum_{a=1}^{2k-1}(-1)^a z_a z_{2k-a}$.

The complex representation $c\colon Sp(n)\hookrightarrow SU(2n)$ induces the inclusion of symmetric functions. Put $H(T)=1+\sum_{i=1}^{2n-1}h_iT^i$ in the target. Taking coefficients gives

$$\begin{aligned}
(\Omega c)_*\colon H_*(\Omega Sp(n);\mathbb Z)&\hookrightarrow H_*(\Omega SU(2n);\mathbb Z)\\
\mathbb Z[z_1,z_3,\ldots,z_{2n-1}]&\hookrightarrow\mathbb Z[h_1,\ldots,h_{2n-1}]\\
z_j&\longmapsto \tfrac12[T^j]\frac{H(T)}{H(-T)}\qquad(j=1,3,\ldots,2n-1).
\end{aligned}$$ {.computation}

For stable $SU$ and $Sp$, use the same two formulas without an upper index bound, with $H(T)=1+\sum_{i\ge 1}h_iT^i$. The coefficient in the second formula is integral: $H(T)-H(-T)$ has only even coefficients. The stable map $(\Omega c)_*$ is a split injection of abelian groups.

## Details

### Example. $Sp(2)\hookrightarrow SU(4)$

$$\begin{aligned}
z_1&\longmapsto h_1\\
z_3&\longmapsto h_3-h_1h_2+h_1^3.
\end{aligned}$$

## Sources

- [Lam · Affine Schubert classes, Schur positivity, and combinatorial Hopf algebras (2011)](https://arxiv.org/abs/0906.0385v1) — §2, Proposition 1 and §§2.1–2.3, pp. 3–5 of the preprint: stabilization includes the named generators; (1) and the map before Corollary 3 identify complexification with the inclusion of the Schur $P$-functions. In (1) the series of elementary functions is $1/H(-T)$ through the required degree.
- [Nakagawa–Naruse · Generalized (co)homology of the loop spaces of classical groups and the universal factorial Schur P- and Q-functions](https://arxiv.org/abs/1310.8008v2) — Lemma 2.3, p. 8, for the stable splitting; (7), p. 9, and Example 2.9, p. 10, for quaternionification in ordinary homology. Proposition 3.11(3–4), p. 20, with the specialization after (27), p. 18, identifies these generators with the complete symmetric functions and Schur $P$-functions. The finite-rank formula follows since $q$ commutes with stabilization and both stabilizations include the displayed polynomial generators.
