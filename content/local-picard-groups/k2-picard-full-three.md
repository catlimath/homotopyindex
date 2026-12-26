---
title: 'The full and algebraic K(2)-local Picard groups at $p=3$'
kind: Picard groups
browse: functors
objects: [kn, en, sphere]
aliases:
  - 'full Pic_2 at 3'
  - 'algebraic Pic_2 at 3'
  - 'Picard group at height two prime three'
  - 'Karamanov'
  - 'even Picard group at 3'
names:
  - Full K(2)-local Picard group at 3
  - Picard group of height two prime three
  - name: Kernel of the comparison from the height two Picard group to its algebraic Picard group at 3
    heading: The comparison at $p=3$
  - name: Parity extension of the algebraic K(2)-local Picard group at 3
    heading: Parity
index:
  - term: exotic invertible spectra
    principal: true
  - Morava module
  - continuous group cohomology
  - determinant twist
---

# $\operatorname{Pic}_2$ at $p=3$

## Answer

At $p=3$, the full group is $\mathbb Z_3^2\times\mathbb Z/16\times(\mathbb Z/3)^2$. The completed $E_2$-homology map is onto $\mathbb Z_3^2\times\mathbb Z/16$, with kernel $(\mathbb Z/3)^2$.

## Result

At $p=3$ each invertible height-two Morava module has nine realizations. In particular, this holds for the [Morava module of $I_2$](#reference/gross-hopkins-duality?at=gross-hopkins-dualizing-sphere).

## Details

### The comparison at $p=3$ {.paragraph}

For $E=E_2$ associated to the Honda formal group over $\mathbb F_9$, the comparison is a split surjection
$$\begin{aligned}
\varepsilon\colon\operatorname{Pic}_2&\longrightarrow\operatorname{Pic}_2^{\mathrm{alg}},\\
\mathbb Z_3^2\times\mathbb Z/16\times(\mathbb Z/3)^2&\longrightarrow\mathbb Z_3^2\times\mathbb Z/16,\\
(z,c,x)&\longmapsto(z,c).
\end{aligned}$$ {.primary}
The kernel $\kappa_2$ is the $3$-primary torsion subgroup of $\operatorname{Pic}_2$.

### Parity {.paragraph}

In the algebraic group, the even classes form the subgroup
$$H^1_{\mathrm{cts}}(\mathbb G_2;E_0^\times)\cong\mathbb Z_3^2\times\mathbb Z/8.$$
The parity map is reduction of the $\mathbb Z/16$ coordinate modulo $2$ and does not split. The image of $\Sigma L_{K(2)}\mathbb S$ topologically generates $\mathbb Z_3\times\mathbb Z/16$, and the image of $\mathbb S\langle\det\rangle^{\otimes 2}$ topologically generates the other $\mathbb Z_3$.

## Sources

- [Goerss–Henn–Mahowald–Rezk · On Hopkins’ Picard groups for the prime 3 and chromatic level 2](https://arxiv.org/html/1210.7033) — Theorems 1.1, 1.2, and 2.11 for the groups and surjectivity of the comparison.
- [Karamanov · On Hopkins’ Picard group Pic₂ at the prime 3](https://msp.org/agt/2010/10-1/agt-v10-n1-p08-s.pdf) — Theorem 6.5 for the even algebraic group at height two and $p=3$.
- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group](https://arxiv.org/html/2407.20958v2) — Notation 2.3.1, Remark 2.4.2 and Theorem 2.4.3: algebraic group and generators.
