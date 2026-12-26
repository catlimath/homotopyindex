---
title: THH of the p-adic integers relative to 𝕊[z] · Polynomial on a degree-two class
kind: Homotopy groups
browse: trace
objects:
  - hzp
  - thh-zp
related:
  - thh-zp-p-complete
  - thh-bokstedt-perfect-fields
aliases:
  - THH(Z_p/S[z])
  - relative THH of Z_p over S[z]
  - THH(Zp/S[z];Zp)
  - Bokstedt periodicity for Z_p
  - THH(Z_p/S_{W}[z])
  - $\mathrm{THH}(\mathbb Z_p/\mathbb S[z])^\wedge_p$ · Polynomial on a degree-two class
  - THH(Z_p) -> THH(Z_p/S[z])
  - absolute to relative THH Z_p
  - base change along THH(S[z]) -> S[z]
  - $\mathrm{THH}(\mathbb Z_p)^\wedge_p\to\mathrm{THH}(\mathbb Z_p/\mathbb S[z])^\wedge_p$ · Base change to the uniformizer
  - THH of the p-adic integers · Absolute to relative over 𝕊[z]
names:
  - Bökstedt periodicity relative to the uniformizer
  - THH(Z_p/S[z]) after p-completion
  - relative THH of the p-adic integers over the spherical polynomial ring
  - THH of Z_p to THH relative to the uniformizer
  - comparison from absolute to relative THH of Z_p over S[z]
  - name: d2 differential in descent from S[z] for p-completed THH of Z_p
    heading: From relative to absolute homotopy
index:
  - term: Bökstedt periodicity
    principal: true
  - spherical Witt vectors
  - base change
  - discrete valuation ring
  - descent spectral sequence
  - uniformizer
  - Bökstedt periodicity
crossReferenceTitle: THH of the p-adic integers relative to 𝕊[z] · Polynomial on a degree-two class
---

# Relative to $\mathbb S[z]$

## Result

Regard $\mathbb Z_p$ as an algebra over the monoid algebra $\mathbb S[z]=\mathbb S[\mathbb N]$ by sending $z$ to the uniformizer $p$. Then

$$
\pi_*\bigl(\mathrm{THH}(\mathbb Z_p/\mathbb S[z])^\wedge_p\bigr)
\cong \mathbb Z_p[x],\qquad |x|=2.
$$ {.primary}

Base change along $z\mapsto 0$ recovers $\mathrm{THH}(\mathbb F_p)$. Here $\mu_0$ denotes the degree-two Bökstedt generator obtained by reducing the generator $x$ normalized below.

## Details

### From relative to absolute homotopy {.paragraph}

To compute [absolute completed homotopy](#reference/thh-p-adic-integers?at=thh-zp-p-complete) from this polynomial ring, we use the multiplicative spectral sequence

$$
E^2=\mathbb Z_p[x]\otimes\Lambda(dz)
\Longrightarrow \pi_*\bigl(\mathrm{THH}(\mathbb Z_p)^\wedge_p\bigr),
$$

where $|x|=(2,0)$ and $|dz|=(0,1)$. For the defining polynomial $\phi(z)=p-z$, we normalize $x$ so that $d_2x=\phi'(p)\,dz=-dz$. By the Leibniz rule the only nonzero differentials are

$$
d_2(x^n)=-n x^{n-1}dz\qquad(n\ge 1).
$$

For $n=1$ this is an isomorphism, so neither $x$ nor $dz$ survives. For every $n\ge 1$ it is injective with cokernel $\mathbb Z_p/n\mathbb Z_p$, generated in degree $2n-1$ by the class of $x^{n-1}dz$.

### Mod $p$ coefficients {.paragraph}

The classes $x^p$ and $x^{p-1}dz$ survive and represent, up to units, the polynomial generator $\mu_1$ and the exterior generator $\lambda_1$ of $\pi_*(\mathrm{THH}(\mathbb Z_p)/p)$, respectively. Under reduction to $\mathrm{THH}(\mathbb F_p)$ the class of $x^p$ maps to $\mu_0^p$ and the odd generator maps to zero.

### Explanation {.explanation}

Modulo $p$, the differential between the lines spanned by $x^n$ and $x^{n-1}dz$ is zero when $p$ divides $n$ and an isomorphism otherwise. Since there are only two rows, there are no higher differentials. Thus the surviving classes besides the unit are $x^{pk}$ and $x^{pk-1}dz$ for $k\ge 1$.

There is no ambiguity about extensions since at most one group survives in each total degree and every product of two odd classes lies in a degree where no group survives.

The edge map to relative homotopy with residue-field coefficients sends $x^{pk}$ to the same power of $x$ and kills the $dz$ row. After base change along $z\mapsto 0$, this is the reduction map to $\mathrm{THH}(\mathbb F_p)$.

## Sources

- [Krause and Nikolaus · Bökstedt periodicity and quotients of DVRs (2022)](https://arxiv.org/pdf/1907.03477#page=12) — Theorem 3.1 and its proof, Proposition 4.1 through Proposition 4.5, and the filtration in the proof of Proposition 7.1. The formulas specialize these results to $\phi(z)=p-z$.
