---
kind: Picard groups
objects: [en, sphere]
names:
  - Picard group of Morava E-theory
  - Picard group of a connective ring spectrum
  - Picard group of the sphere
  - Pic(E_n)
index:
  - graded invertible module
---

# Connective rings and Morava $E$-theory

## Result

For a connective commutative ring spectrum $R$, or an even periodic one with $\pi_0R$ regular Noetherian, the homotopy groups of an invertible $R$-module determine it up to equivalence. More precisely, taking homotopy groups induces an isomorphism
$$\begin{aligned}
\operatorname{Pic}(R)&\xrightarrow{\ \sim\ }\operatorname{Pic}^{\mathrm{gr}}(\pi_*R)\\
[M]&\longmapsto[\pi_*M],
\end{aligned}$$
where the group on the right classifies invertible graded $\pi_*R$-modules.

## Details

### Connective rings {.paragraph}

If $R$ is connective and $\operatorname{Spec}\pi_0R$ is connected and nonempty, then
$$\operatorname{Pic}(R)\cong\mathbb Z\oplus\operatorname{Pic}(\pi_0R).$$
The integer gives the suspension degree and the second summand classifies line bundles on $\operatorname{Spec}\pi_0R$. For instance, $\pi_0\mathbb S=\mathbb Z$, so every invertible spectrum is equivalent to $\Sigma^d\mathbb S$ for a unique $d\in\mathbb Z$.

### Morava $E$-theory {.paragraph}

Let $E=E_n$ be Morava $E$-theory. Since $E_0$ is regular local and $E$ is even periodic,
$$\operatorname{Pic}(E)\cong\mathbb Z/2,\qquad
M\simeq\begin{cases}
E&\text{if }\pi_0M\ne0,\\
\Sigma E&\text{if }\pi_1M\ne0
\end{cases}$$
for every invertible $E$-module $M$.

## Sources

- [Mathew–Stojanoska · The Picard group of topological modular forms via descent theory (2016)](https://arxiv.org/abs/1409.7702) — Construction 2.4.2, Definition 2.4.3, Theorems 2.4.4 and 2.4.6, and §3.4, p. 16, on the Picard group of Morava $E$-theory. The two cases follow by classifying graded lines over the indicated rings.
