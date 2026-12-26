---
kind: Homology
browse: maps
objects: [bu, bsu, ku-periodic]
aliases:
  - 'SU(n) to U(n) in KU homology'
  - 'BSU(n) to BU(n) on KU_0'
  - 'special unitary inclusion on exterior power coefficient functionals'
related:
  - ku-bsu-bsp-exterior-powers
  - ku-special-symplectic-finite-duals
  - ku-unitary-finite-duals
names:
  - BSU(n) to BU(n) on KU-homology
  - Special unitary inclusion pushforward on KU_0
index:
  - exterior powers
  - Kronecker pairing
  - determinant line bundle
---

# The inclusion $BSU(n)\to BU(n)$ on $\mathrm{KU}_0$

## Result

Let $V$ be the universal $n$-plane on $BU(n)$. For the inclusion $j\colon BSU(n)\to BU(n)$, write $t_i=[\Lambda^i V]-\binom ni$ on $BU(n)$ and $\bar t_i=j^*t_i$. In the [bases of coefficient functionals](#reference/homology-bsu?at=ku-special-symplectic-finite-duals), for $I\in\mathbb N^{n-1}$,
$$\begin{aligned}
j_*\colon\mathrm{KU}_0(BSU(n))&\hookrightarrow\mathrm{KU}_0(BU(n))\\
\mathbb Z\{[\bar t^I]\mid I\in\mathbb N^{n-1}\}&\longrightarrow\mathbb Z\{[t^J]\mid J\in\mathbb N^n\}\\
[\bar t^I]&\longmapsto[t^{(I,0)}].
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The [restriction in cohomology](#reference/cohomology-bsu?at=ku-bsu-bsp-exterior-powers) sets $t_n=[\det V]-1$ to zero. Hence $[\bar t^I]j^*(t^J)$ is $1$ for $J=(I,0)$ and $0$ otherwise.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — Theorem 2.1 and Propositions 4.2 and 6.1(ii): restrict the exterior powers to the special unitary group, where the determinant is trivial. Transpose this substitution on the finite-support duals.
