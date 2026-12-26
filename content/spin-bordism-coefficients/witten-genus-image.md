---
kind: Coefficients
objects:
  - mspin
  - mstring
names:
  - Image of the Witten genus
crossReferenceTitle: Spin and string bordism $\Omega_*^{\mathrm{Spin}}$ and $\Omega_*^{\mathrm{String}}$ · Image of the Witten genus
title: Image of the Witten genus
---

# Image of the Witten genus

## Result

For a string manifold $M$ of dimension $2d$, the classical Witten genus $W(M)$ is the image of its $\mathrm{tmf}_{2d}$-class in the group of integral modular forms of weight $d$. Its constant term is $\widehat A(M)$. The classical genus vanishes on torsion and is zero by convention in odd dimensions.

Write $c_4=E_4$ and $c_6=E_6$ for the Eisenstein series with constant term $1$, and put $\Delta=(c_4^3-c_6^2)/1728$. A $\mathbb Z$-basis for the image of $W$ in weight $d$ consists of
$$
\begin{gathered}
a_{ijk}\,c_4^i c_6^j\Delta^k,\\
4i+6j+12k=d,\quad i,k\ge0,\quad j\in\{0,1\},\\[3pt]
a_{ijk}=
\begin{cases}
24/\gcd(24,k) & i=j=0,\\
2 & j=1,\\
1 & \text{otherwise}.
\end{cases}
\end{gathered}
$$ {.primary}

## Details

### Explanation {.explanation}

Hopkins and Mahowald compute this basis for the image of the edge homomorphism $\mathrm{tmf}_{2d}\to\mathrm{MF}_d$. Every element of its image is a Witten genus because the [string orientation](#reference/spin-bordism-coefficients?at=bordism-orientations) is surjective on coefficients.

### Kernel after inverting 6 {.paragraph}

After inverting 6 the image is $\mathbb Z[1/6][c_4,c_6]$, and the kernel in $\Omega_*^{\mathrm{String}}[1/6]$ is generated as an ideal by string manifolds that are total spaces of Cayley plane bundles with connected structure group.

### Example. Dimension 24

The weight-12 image is
$$
\mathbb Z\{c_4^3,24\Delta\}.
$$
Since $c_4^3$ has constant term one and $\Delta$ has constant term zero, the Witten genera of string $24$-manifolds with $\widehat A=0$ are precisely the multiples of $24\Delta$.

## Sources

- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=10) — Proposition 4.6 and Theorem 6.25.
- [Devalapurkar · The Ando–Hopkins–Rezk orientation is surjective (preprint, 2019)](https://arxiv.org/pdf/1911.10534) — Theorem 1.1, Corollary 6.3, and Lemma 6.4, for surjectivity, realization, and the constant term.
- [McTague · The Cayley plane and string bordism (2014)](https://msp.org/gt/2014/18-4/gt-v18-n4-p04-p.pdf#page=2) — Theorem 1.
