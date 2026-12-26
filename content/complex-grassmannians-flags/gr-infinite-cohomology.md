---
kind: Cohomology
objects:
  - grassmannian
  - bu
names:
  - Infinite complex Grassmannian cohomology
  - E^*(Gr(k,infinity))
  - Cohomology of Gr(k,infinity)
title: Infinite Grassmannians $\mathrm{Gr}(k,\infty)$
---

# Infinite Grassmannians $\mathrm{Gr}(k,\infty)$

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum with $R=E^*(\mathrm{pt})$. In terms of the Chern classes $c_i$ of the universal $k$-plane bundle, with $|c_i|=2i$, we have

$$
E^*(\mathrm{Gr}(k,\infty))=E^*(BU(k))
\cong R[[c_1,\ldots,c_k]].
$$ {.primary}

We complete at $(c_1,\ldots,c_k)$ in each cohomological degree. In ordinary integral cohomology only finitely many monomials occur in each degree, so the graded ring is $\mathbb Z[c_1,\ldots,c_k]$.

## Details

### Restriction to finite stages {.paragraph}

For $n\ge k$ the inclusion $i_n\colon\mathrm{Gr}(k,n)\to BU(k)$ classifies the tautological bundle $S$ on the [finite Grassmannian](#reference/complex-grassmannians-flags?at=gr-complex-oriented-cohomology). Writing $h_j$ for the complete homogeneous symmetric polynomial in the Chern roots of the universal bundle, we obtain the quotient map

$$
\begin{aligned}
i_n^*\colon R[[c_1,\ldots,c_k]]
 &\longrightarrow R[c_1,\ldots,c_k]/(h_{n-k+1},\ldots,h_n),\\
c_i&\longmapsto c_i(S).
\end{aligned}
$$

### Explanation {.explanation}

Since each Chern generator restricts to the corresponding generator at the preceding stage, the restriction maps are surjective and the $\lim^1$ term in the Milnor sequence vanishes. To identify the inverse limit, give $c_i$ weight $i$. Each $h_j$ has weight $j$, so for fixed $k$ the ideals $(h_{n-k+1},\ldots,h_n)$ eventually lie in any given power of $(c_1,\ldots,c_k)$. Conversely, the finite basis has weight at most $k(n-k)$, so every monomial of larger weight lies in the ideal at stage $n$. The two filtrations therefore give the same completion.

### Example. Lines

For $k=1$ the restriction from $\mathbb{CP}^\infty$ to $\mathbb{CP}^{n-1}$ truncates a series in $c_1$ modulo $c_1^n$.

## Sources

- [N. P. Strickland · Common subbundles and intersections of divisors (2002)](https://arxiv.org/pdf/math/0011123) — pp. 1072–1073 and 1090–1092 for the power series ring, finite calculation, and Grassmannian model. The graded completion follows from the finite stages.
- [E. Peterson · Report on E-theory conjectures seminar (2013)](https://chromotopy.org/latex/misc/mit-ethy.pdf) — §9.1, pp. 22–23, for the interpretation by Chern roots and divisors.
