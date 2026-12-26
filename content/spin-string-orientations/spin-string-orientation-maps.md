---
kind: Orientation
objects:
  - mspin
  - mstring
  - ko-connective
  - tmf-connective
names:
  - Spin and string bordism orientations
  - Atiyah Bott Shapiro and sigma orientations
title: The spin and string orientations on bordism
---

# The spin and string orientations on bordism

## Result

The Atiyah–Bott–Shapiro orientation $\mathrm{ABS}\colon\mathrm{MSpin}\to\mathrm{ko}$ and the Ando–Hopkins–Rezk orientation $\sigma\colon\mathrm{MString}\to\mathrm{tmf}$ are maps of $E_\infty$ rings, both surjective on homotopy groups in every degree. In dimension $2k$ we recover the $\widehat A$-genus and the Witten genus by composing with complexification and the edge homomorphism, respectively.

$$
\begin{gathered}
\begin{array}{ccccc}
\Omega_{2k}^{\mathrm{Spin}}
 &\xrightarrow{\mathrm{ABS}_*}&\mathrm{ko}_{2k}
 &\xrightarrow{\ c\ }&\mathrm{ku}_{2k}\\
{[M]}&\longmapsto& \operatorname{ind}_{\mathbb R}(D_M)
 &\longmapsto& \widehat A(M)u^k,\\[6pt]
\Omega_{2k}^{\mathrm{String}}
 &\xrightarrow{\ \sigma_*\ }&\mathrm{tmf}_{2k}
 &\xrightarrow{\mathrm{edge}}&\mathrm{MF}_k\\
{[M]}&\longmapsto& \sigma_*[M]
 &\longmapsto& \phi_W(M).
\end{array}
\end{gathered}
$$ {.primary}

Here $u\in\mathrm{ku}_2$ is the Bott class and $\mathrm{MF}_k$ is the group of integral modular forms of weight $k$ and level one. In each row the kernel of the second map is precisely the torsion subgroup.

## Details

### Evaluation at the cusp {.paragraph}

Evaluating the topological Witten genus of a string manifold at the cusp gives the real Dirac index of the underlying spin manifold. More precisely, if $f\colon\mathrm{MString}\to\mathrm{MSpin}$ forgets the string structure, then

$$
\mathrm{ev}_\infty\circ\sigma\simeq\mathrm{ABS}\circ f,
\qquad
\mathrm{ev}_\infty\colon\mathrm{tmf}\to\mathrm{ko}.
$$

In particular, the constant term of $\phi_W(M)$ is $\widehat A(M)$.

### Example. The framed $3$-sphere

Give $S^3$ a framing representing the Hopf class $\nu\in\pi_3\mathbb S$. The topological Witten genus for the induced string structure generates $\mathrm{tmf}_3\cong\mathbb Z/24$, while the spin index vanishes since $\mathrm{ko}_3=0$. More generally, the values of $\sigma_*$ on framed manifolds form the [$\mathrm{tmf}$-Hurewicz image](#reference/tmf-hurewicz?at=tmf-unit-image).

## Sources

- [Devalapurkar · The Ando–Hopkins–Rezk orientation is surjective (2020)](https://arxiv.org/pdf/1911.10534) — Theorems 1.1 and 2.1, and Lemma 6.4. Here $\mathrm{bo}$ is $\mathrm{ko}$.
- [Ando, Hopkins, and Rezk · Multiplicative orientations of KO-theory and of the spectrum of topological modular forms (2010)](https://www.rezk.web.illinois.edu/koandtmf.pdf) — §1, Example 5.15, and Theorems 6.1 and 12.3.
- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=18) — §§4.3 and 6.1.
- [Henriques · The homotopy groups of tmf and of its localizations (2014)](https://math.mit.edu/events/talbot/2007/tmfproc/Chapter16/TmfHomotopy.pdf) — §1 on the edge homomorphism and its kernel.
