---
kind: Picard groups
browse: functors
objects: [kn, en, tmf-periodic, sphere]
aliases:
  - 'exotic K(2)-local Picard group at 2'
  - 'kappa_2 at the prime 2'
  - 'K(2)-local TMF suspension shift of an exotic Picard element'
related: [kn-algebraic-picard, k2-picard-three]
names:
  - 'The exotic subgroup at $p=2$ and its action on $\mathrm{TMF}$'
  - Exotic Picard group at height two prime two
  - Picard group at height two prime two
  - Exotic K(2)-local Picard group at 2
  - Kappa 2 at the prime 2
  - name: tensoring K(2)-local TMF with an exotic Picard element at two
    heading: Tensoring an exotic spectrum with $L_{K(2)}\mathrm{TMF}$
index:
  - term: exotic invertible spectra
    principal: true
  - Morava module
  - homotopy fixed points
---

# The action of $\kappa_2$ on $L_{K(2)}\mathrm{TMF}$ at $p=2$

## Result

At height two and $p=2$, the kernel of the [comparison with Morava modules](#reference/local-picard-groups?at=local-picard-comparison) is
$$\kappa_2\cong(\mathbb Z/8)^2\times(\mathbb Z/2)^3.$$ {.primary}
Tensoring with $K(2)$-local $\mathrm{TMF}$ detects a cyclic quotient of order eight.

## Details

### Tensoring an exotic spectrum with $L_{K(2)}\mathrm{TMF}$

Let $T=L_{K(2)}\mathrm{TMF}\simeq E_2^{hG_{48}}$, where $E_2$ is associated to the supersingular elliptic curve over $\mathbb F_4$ and $G_{48}$ includes the curve automorphisms and the Galois group. For $X\in\kappa_2$ there is a unique $j\in\mathbb Z/8$ such that
$$T\otimes X\simeq\Sigma^{24j}T$$
as $T$-modules. The map $X\mapsto j$ is a split surjection with kernel $\mathbb Z/8\times(\mathbb Z/2)^3$.

In particular, let $P$ be the exotic factor in $I_2\simeq\Sigma^2\mathbb S\langle\det\rangle\otimes P$ using the determinant sphere in equation (12.16) of Beaudry–Bobkova–Goerss–Henn–Pham–Stojanoska. Then
$$T\otimes P\simeq\Sigma^{-24}T,$$ {.computation}
so $P$ maps to $-1\in\mathbb Z/8$.

## Sources

- [Beaudry–Bobkova–Goerss–Henn–Pham–Stojanoska · The exotic K(2)-local Picard group at the prime 2 (preprint, 2022)](https://arxiv.org/abs/2212.07858v3) — v3 (2026), Definition 7.1 (the subgroup $G_{48}$), p. 71 before §12.3 for local $\mathrm{TMF}$, Propositions 12.12 and 12.14 for $X\mapsto j$, and Theorems 12.22 and 12.29 for the shift, quotient, and splitting.
