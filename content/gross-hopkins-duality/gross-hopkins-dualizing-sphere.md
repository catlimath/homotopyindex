---
title: 'The Gross–Hopkins dual of $L_{K(n)}\mathbb{S}$'
kind: Duality
browse: functors
objects: [kn, en, sphere]
related: [kn-picard-large-primes, kn-algebraic-picard, k2-v1-large]
crossReferenceTitle: 'The Gross–Hopkins dualizing spectrum $I_n$ and the determinant twist'
aliases:
  - 'Gross Hopkins dual of K(n)-local sphere'
  - 'Brown Comenetz dual monochromatic sphere'
  - 'Gross Hopkins dualizing spectrum'
  - 'I_n determinant twist'
  - 'large primes Gross Hopkins duality'
names:
  - name: 'Gross Hopkins dual of real K theory at 2'
    heading: 'Example. $\mathrm{KO}_2^\wedge$'
  - name: Gross Hopkins dual of KO at 2
    heading: Example. $\mathrm{KO}_2^\wedge$
  - Gross Hopkins dual of the K(n)-local sphere
  - Gross Hopkins dual of K(n)-local sphere
  - Gross Hopkins dualizing spectrum I_n
  - Gross Hopkins dualizing sphere
  - Morava module of the Gross Hopkins dualizing spectrum
  - determinant twist in Gross Hopkins duality
  - name: Gross Hopkins dualizing sphere as a suspension of the determinant sphere at large primes
    heading: At large primes
index:
  - term: Gross–Hopkins duality
    principal: true
  - determinant twist
  - Morava module
  - reduced norm
  - determinant sphere
---

# The determinant twist

## Answer

The Morava module of $I_n$ is $\Sigma^{n^2-n}E_*\langle\det\rangle$. For $2p-2>\max\{n^2-1,2n\}$ this gives $I_n\simeq\Sigma^{n^2-n}\mathbb S\langle\det\rangle$.

## Result

We now describe the Morava module of the Gross–Hopkins dual $I_n$ of the $K(n)$-local sphere. For $E=E_n$ Morava $E$-theory, there is an isomorphism of Morava modules
$$\pi_*L_{K(n)}(E\otimes I_n)\cong\Sigma^{n^2-n}E_*\langle\det\rangle.$$ {.primary}
Here $E_*\langle\det\rangle$ is $E_*$ with the action of $g\in\mathbb G_n$ given by $a\mapsto\det(g)g(a)$. The determinant is the reduced norm on the Morava stabilizer group, extended trivially over the Galois group.

## Details

### At large primes {.paragraph}

Let $\mathbb S\langle\det\rangle$ be the determinant sphere of Barthel–Beaudry–Goerss–Stojanoska, with Morava module $E_*\langle\det\rangle$. If $2p-2>\max\{n^2-1,2n\}$, the Morava module determines $I_n$ up to equivalence, and we have
$$I_n\simeq\Sigma^{n^2-n}\mathbb S\langle\det\rangle.$$ {.computation}
Indeed, the comparison with the algebraic Picard group is an isomorphism in this range (see [height one](#reference/local-picard-groups?at=k1-picard-odd) and [heights $n\ge2$](#reference/local-picard-groups?at=kn-picard-large-primes)).

### Example. $\mathrm{KO}_2^\wedge$

At height one and $p=2$, let $P$ represent the [nonzero exotic class](#reference/local-picard-groups?at=k1-picard-two) in $\kappa_1\cong\mathbb Z/2$. The dualizing spectrum is
$$I_1\simeq\Sigma^2 P.$$
For $R=\mathrm{KO}_2^\wedge$, we have $D_1R\simeq\Sigma^{-1}R$ and $P\otimes R\simeq\Sigma^4R$. In particular,
$$F(R,I_1)\simeq\Sigma^{-1}R\otimes\Sigma^2P\simeq\Sigma^5R.$$
Compare the [integral Anderson dual](#reference/anderson-duality?at=anderson-k-theory) $I_{\mathbb Z}\mathrm{KO}\simeq\Sigma^4\mathrm{KO}$.

### At height two {.paragraph}

The bound becomes $2p-2>4$, so for $p\ge5$ we have $I_2\simeq\Sigma^2\mathbb S\langle\det\rangle$. At $p=3$, [nine invertible spectra](#reference/local-picard-groups?at=k2-picard-full-three) have Morava module $\Sigma^2 E_*\langle\det\rangle$. They differ by tensoring with an exotic invertible spectrum, i.e., one with the Morava module of $L_{K(2)}\mathbb S$.

## Sources

- [Strickland · Gross–Hopkins duality (2000)](https://arxiv.org/pdf/math/0011108#page=2) — Theorem 2 for the determinant twist and grading.
- [Barthel–Beaudry–Goerss–Stojanoska · Constructing the determinant sphere using a Tate twist (2022)](https://arxiv.org/pdf/1810.06651) — Introduction and Theorem 3.10 for the determinant convention and the Morava module of the determinant sphere.
- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group (preprint, 2024)](https://arxiv.org/pdf/2407.20958#page=8) — Proposition 2.2.7 and Remark 2.3.5 for the prime bound and the exotic factor.
- [Goerss–Henn–Mahowald–Rezk · On Hopkins’ Picard groups for the prime 3 and chromatic level 2 (2015)](https://arxiv.org/pdf/1210.7033#page=2) — Theorems 1.1 and 1.2. The count is the order of the kernel.
- [Heard–Stojanoska · K-theory, reality, and duality (preprint, 2014)](https://arxiv.org/pdf/1401.2581#page=18) — §9, Corollaries 9.1 and 9.6, the definition of $P$ before Lemma 9.2, and Propositions 9.3–9.5.
