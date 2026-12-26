---
kind: Picard groups
objects: [kn, en, sphere]
related: [gross-hopkins-dualizing-sphere, kn-algebraic-picard]
crossReferenceTitle: 'Comparison of $K(n)$-local and algebraic Picard groups'
names:
  - Comparison map from the K(n)-local Picard group to the algebraic Picard group
  - Table of exotic Picard groups
  - Invertible spectra with the same Morava module
index:
  - exotic invertible spectra
  - Morava module
---

# Picard groups by height and prime

## Answer

The exotic subgroup $\kappa_n$ acts freely and transitively on the realizations of each realizable invertible Morava module. At height two there are $1$, $9$, and $512$ realizations for $p\ge5$, $p=3$, and $p=2$, respectively.

## Result

Let $E=E_n$ be Morava $E$-theory. We take tensor products in the $K(n)$-local category. If $X$ is invertible in this category, then its completed $E$-homology is free of rank one over $E_*$. With its continuous semilinear action of the extended Morava stabilizer group $\mathbb G_n$, it defines an element of the algebraic Picard group. The comparison map is
$$\begin{aligned}
\varepsilon\colon\operatorname{Pic}_n&\longrightarrow\operatorname{Pic}_n^{\mathrm{alg}},\\
[X]&\longmapsto [\pi_*L_{K(n)}(E\otimes X)].
\end{aligned}$$
Here $\operatorname{Pic}_n^{\mathrm{alg}}$ is the group of isomorphism classes of invertible graded Morava modules. Write $\kappa_n=\ker\varepsilon$ for the **exotic subgroup**. For $[X]\in\operatorname{Pic}_n$, we have
$$\varepsilon^{-1}(\varepsilon([X]))=\{[X\otimes P]\mid[P]\in\kappa_n\}.$$
Distinct classes $[P]$ give distinct realizations, so each realizable invertible Morava module has precisely $|\kappa_n|$ realizations up to equivalence.

## Table

Realizations are counted per module in $\operatorname{im}\varepsilon$.

Data: [local-picard-comparison.csv](local-picard-comparison.csv)

## Details

### Image of the comparison {.continuation}

The map $\varepsilon$ is surjective for $(n,p)\ne(2,2)$. At $(2,2)$, Barthel–Schlank–Stapleton–Weinstein leave open whether the generator of the third $\mathbb Z/2$ summand is realizable. Thus the image has index one or two in $\operatorname{Pic}_2^{\mathrm{alg}}$. The [calculation of $\kappa_2$](#reference/local-picard-groups?at=k2-exotic-picard-two) gives the kernel in the extension
$$0\longrightarrow\kappa_2\longrightarrow\operatorname{Pic}_2\xrightarrow{\varepsilon}\operatorname{im}\varepsilon\longrightarrow0.$$

## Sources

- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group (preprint, 2024)](https://arxiv.org/pdf/2407.20958#page=10) — §2.2, the table in §2.4, Theorem 2.4.3, Corollaries 2.4.4–5, and Remarks 2.8.2 and 2.9.2 for the algebraic groups and comparison.
- [Mor · Picard and Brauer groups of K(n)-local spectra via profinite Galois descent](https://arxiv.org/pdf/2306.05393) — Theorem B(ii) and Propositions 4.16 and 4.20 for height one.
- [Goerss–Henn–Mahowald–Rezk · On Hopkins’ Picard groups for the prime 3 and chromatic level 2 (2015)](https://arxiv.org/pdf/1210.7033#page=2) — Theorems 1.1 and 1.2 for height two at $p=3$.
- [Beaudry–Bobkova–Goerss–Henn–Pham–Stojanoska · The exotic K(2)-local Picard group at the prime 2 (preprint, 2022)](https://arxiv.org/pdf/2212.07858v3) — Theorem 12.29 for the kernel. The final column gives the orders of the kernels.
