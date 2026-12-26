---
title: THH(MU) · Integral homotopy ring
kind: Homotopy groups
browse: trace
related:
  - mu-coefficients
  - thh-bp-coefficients
objects:
  - thh-mu
  - mu
aliases:
  - THH(MU)
  - THH_*(MU)
  - pi_* THH(MU)
  - π_* THH(MU)
  - homotopy of THH(MU)
  - topological Hochschild homology of MU
  - THH of complex cobordism
  - MU smash SU
  - MU ∧ SU_+
  - MU ⊗ Σ^∞_+ SU
  - MU_*(SU)
  - lambda prime generators THH(MU)
  - $\pi_*\mathrm{THH}(\mathrm{MU})$ · Integral exterior algebra over $\mathrm{MU}_*$
  - augmentation THH(MU) to MU
  - THH(MU) -> MU
  - unit MU to THH(MU)
  - MU -> THH(MU)
  - MU splits off THH(MU)
  - $\mathrm{THH}(\mathrm{MU})\to\mathrm{MU}$ · Augmentation and unit on homotopy
  - THH(MU) to MU · Augmentation on homotopy
names:
  - homotopy ring of THH(MU)
  - integral coefficients of THH of complex cobordism
  - Thom spectrum description of THH(MU) in terms of MU and the special unitary group
  - augmentation from THH(MU) to MU
  - unit map MU to THH(MU) on coefficients
  - name: evenly faithfully flat augmentation from THH(MU) to MU
    heading: Even base change
  - name: Quillen map from THH(MU) to THH(BP)
    heading: Passage to $\mathrm{BP}$
index:
  - Thom spectrum
  - circle operator
  - cyclic bar construction
  - Bott periodicity
  - formal group logarithm
  - augmentation ideal
  - module splitting
  - evenly faithfully flat map
arrows:
  - from: thh-mu
    to: mu
    role: named
  - from: mu
    to: thh-mu
    role: named
crossReferenceTitle: THH(MU) · Integral homotopy ring
---

# Homotopy groups of $\mathrm{THH}(\mathrm{MU})$

## Result

As an augmented graded $\mathrm{MU}_*$-algebra,

$$
\begin{gathered}
\pi_*\mathrm{THH}(\mathrm{MU})
\cong \Lambda_{\mathrm{MU}_*}(\lambda'_n\mid n\ge 1),\\
|\lambda'_n|=2n+1.
\end{gathered}
$$ {.primary}

The augmentation vanishes on each $\lambda'_n$. In fact, if we forget the circle action, we have an equivalence of $E_\infty$ $\mathrm{MU}$-algebras

$$
\mathrm{THH}(\mathrm{MU})\simeq
\mathrm{MU}\otimes\Sigma^\infty_+ SU.
$$

Under this equivalence the augmentation is induced by $SU\simeq BBU\to *$. In the description of $\mathrm{THH}$ as tensoring with the circle, it comes from $S^1\to *$ and is equivariant for the trivial action on $\mathrm{MU}$. The section from a point of $S^1$ cannot be equivariant, since $\sigma[\mathbb{CP}^1]=2\lambda'_1\ne0$.

## Details

### Generators {.paragraph}

Let $F$ be the universal formal group law for the standard orientation of $\mathrm{MU}$. Over $\mathrm{MU}_*\mathrm{MU}$ the strict isomorphism from the right law to the left law has the expansion

$$
\phi(z)=z+_F c_1z^2+_F c_2z^3+_F\cdots.
$$

We take $\lambda'_n$ to be the class detected by $[c_n]$ in filtration one of the skeletal spectral sequence. With this choice, the [circle operator](#reference/thh-complex-bordism?at=thh-mu-circle) on rational homotopy satisfies $\sigma(m_n)=\lambda'_n$, where $m_n$ is the coefficient of $z^{n+1}$ in $\log_F(z)$.

### Explanation {.explanation}

The splitting follows from the Thom spectrum formula applied to $BU\to B\mathrm{GL}_1(\mathbb S)$. To identify the exterior generators in terms of cooperations, we use the skeletal filtration of the cyclic bar construction.

In simplicial degree $q$ we can specify a chain of $q$ strict isomorphisms by giving, for each of the last $q$ formal group laws, the composite isomorphism to the first. In these coordinates the simplicial homotopy groups are the bar construction of $C=\mathbb Z[c_1,c_2,\ldots]$ tensored with $\mathrm{MU}_*$, so

$$
E^2_{s,*}=\mathrm{MU}_*\otimes
\operatorname{Tor}^{C}_s(\mathbb Z,\mathbb Z).
$$

Since $C$ is polynomial, the Tor algebra is exterior on the classes $[c_n]$ in filtration one. No differential can start in filtration zero or one, so the spectral sequence collapses by multiplicativity. Each $[c_n]$ lifts uniquely to homotopy because $\mathrm{MU}_*$ in filtration zero is concentrated in even degrees. The homotopy groups are torsion free, so graded commutativity implies $(\lambda'_n)^2=0$.

### Suspensions of cooperations {.paragraph}

For any polynomial generators $b_n\in\mathrm{MU}_{2n}\mathrm{MU}$ in the augmentation ideal, write $\sigma b_n$ for the exterior generator detected by $[b_n]$. Thus $\sigma c_n=\lambda'_n$. The formula for the [circle action](#reference/thh-complex-bordism?at=thh-mu-circle) depends on this choice.

In descent along $\mathrm{THH}(\mathrm{MU})\to\mathrm{MU}$, the class $\sigma b_n$ is detected in filtration one by

$$
\sigma^2 b_n\in\pi_{2n+2}(\mathrm{MU}\otimes_{\mathrm{THH}(\mathrm{MU})}\mathrm{MU}).
$$

Here $\sigma^2 b_n$ denotes two successive bar suspensions. The square of the circle operator vanishes.

### Even base change {.paragraph}

The augmentation is evenly free. For every map of $E_\infty$ rings $\mathrm{THH}(\mathrm{MU})\to A$ with $A$ nonzero and $\pi_*A$ concentrated in even degrees, $A\otimes_{\mathrm{THH}(\mathrm{MU})}\mathrm{MU}$ is a nonzero direct sum of even suspensions of $A$ as an $A$-module.

### Explanation {.explanation}

All the odd generators $\sigma b_i$ map to zero in $\pi_*A$. The Künneth spectral sequence for the base change therefore starts with a divided power algebra

$$
\begin{gathered}
E^2\cong\Gamma_{\pi_*A}(\sigma^2 b_i\mid i\ge1),\\
|\sigma^2 b_i|=2i+2.
\end{gathered}
$$

All total degrees are even, so the spectral sequence collapses. The divided power monomials lift to a $\pi_*A$-basis of homotopy, giving the module splitting.

### Passage to $\mathrm{BP}$ {.paragraph}

The [Quillen map](#reference/thh-brown-peterson?at=thh-bp-coefficients&heading=The+Quillen+map) takes $\lambda'_{p^j-1}$ to $\lambda_j$ for $j\ge1$ and kills the other exterior generators.

## Sources

- [McClure and Staffeldt · On the topological Hochschild homology of bu, I (1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/McClure-Staff.pdf#page=24) — Remark 4.3, pp. 23–24, crediting Baker and Smith.
- [Blumberg, Cohen, and Schlichtkrull · Topological Hochschild homology of Thom spectra and the free loop space (2010)](https://arxiv.org/pdf/0811.0553#page=3) — Theorem 3 and Corollary 1.1.
- [Devalapurkar · Lifting to truncated Brown–Peterson spectra and Hodge–de Rham degeneration in characteristic $p>0$ (2025)](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/lifting-to-truncated-brownpeterson-spectra-and-hodgede-rham-degeneration-in-characteristic-p0/92C34A8D2446214FFE457DAE0EBF2084) — proof of Proposition 9, including the augmentation.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://arxiv.org/pdf/1905.06698#page=15) — §§2.4 and 3, Propositions 4.1, 4.4, and 5.2, and Theorem 5.3. The obstruction to an equivariant section follows from the circle calculation. The Quillen map formula follows by naturality, as explained in the linked calculation.
- [Lee · Integral topological Hochschild homology of connective complex $K$-theory (2026)](https://www.cambridge.org/core/journals/compositio-mathematica/article/integral-topological-hochschild-homology-of-connective-complex-ktheory/62B0A75C91765F3A23E61002C33ED983) — Lemmas 3.5–3.6 applied to the augmentation give the integral detection formula. See also Notation 3.12 and Remark 3.13 after completion at an odd prime.
- [Hahn, Raksit, and Wilson · A motivic filtration on the topological cyclic homology of commutative ring spectra (preprint, 2025)](https://arxiv.org/pdf/2206.11208#page=34) — Definition 2.2.15(3) and Example 4.2.3. Example A.2.12 applies this freeness to descent from relative THH.
