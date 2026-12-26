---
legacy: proposal
title: 'The K(1)-local Picard group at $p=2$ and its map to the algebraic Picard group'
kind: Picard groups
browse: functors
objects: [kn, en, ku-periodic, sphere]
aliases:
  - 'Pic_1 at the prime 2'
  - 'exotic K(1)-local Picard group'
  - 'algebraic Pic_1 at 2'
related: [k1-picard-odd, kn-algebraic-picard]
names:
  - name: 'The exotic class on real K theory'
    heading: 'Example. The exotic twist of $\mathrm{KO}_2^\wedge$'
  - name: Exotic Picard element on KO
    heading: Example. The exotic twist of $\mathrm{KO}_2^\wedge$
  - Exotic Picard group at height one prime two
  - K(1)-local Picard group at 2
index:
  - term: exotic invertible spectra
    principal: true
  - sign representation
  - Morava module
---

# $\operatorname{Pic}_1$ at $p=2$

## Result

At $p=2$ the comparison map on invertible $K(1)$-local spectra is a nonsplit surjection. In compatible coordinates it is
$$\begin{aligned}
\varepsilon\colon\operatorname{Pic}_1&\longrightarrow\operatorname{Pic}_1^{\mathrm{alg}},\\
\mathbb Z_2\times\mathbb Z/2\times\mathbb Z/4&\longrightarrow\mathbb Z_2\times(\mathbb Z/2)^2,\\
(z,a,c)&\longmapsto(z,a,c\bmod 2).
\end{aligned}$$ {.primary}
In Li–Zhang’s representation ring description, the first and third factors are generated topologically by $1$ and $1-\sigma$, respectively, where $\sigma$ is the sign representation of $C_2$. The nontrivial exotic class is $2-2\sigma=(0,0,2)$.

In particular, $[\Sigma^m L_{K(1)}\mathbb S]=(m,0,0)$, and $(m,0,2)$ is the other lift of its Morava module.

## Details

### Example. The exotic twist of $\mathrm{KO}_2^\wedge$

Let $P$ represent $(0,0,2)$, the nonzero element of $\kappa_1$. Although $P$ has the same Morava module as $L_{K(1)}\mathbb S$, we have
$$P\otimes\mathrm{KO}_2^\wedge\simeq\Sigma^4\mathrm{KO}_2^\wedge$$
in the $K(1)$-local category. Since $\mathrm{KO}_2^\wedge$ has period $8$, tensoring with $\mathrm{KO}_2^\wedge$ distinguishes $P$ from $L_{K(1)}\mathbb S$. See also the [Gross–Hopkins dual of real $K$-theory](#reference/gross-hopkins-duality?at=gross-hopkins-dualizing-sphere&heading=Example.+%24%5Cmathrm%7BKO%7D_2%5E%5Cwedge%24).

## Sources

- [Li–Zhang · The inverse limit topology and profinite descent on Picard groups in K(n)-local homotopy theory (2025)](https://doi.org/10.1016/j.aim.2025.110274) — §4.3, Remark 4.3.4 and the paragraph before Corollary 4.3.7 (arXiv:2309.05039v3, pp. 42–43) for the suspension, the representation ring coordinates, and the exotic element $2-2\sigma$.
- [Mor · Picard and Brauer groups of K(n)-local spectra via profinite Galois descent](https://arxiv.org/pdf/2306.05393) — Theorem B(ii), Definition 4.3 and Proposition 4.20 (topological group and kernel).
- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group](https://arxiv.org/html/2407.20958v2) — Corollary 2.4.5 (surjectivity) and Remark 2.9.2 (algebraic group).
- [Heard–Stojanoska · K-theory, reality, and duality (preprint, 2014)](https://arxiv.org/pdf/1401.2581#page=20) — Propositions 9.3–9.5 for the exotic class and the shift on $2$-complete real $K$-theory.
