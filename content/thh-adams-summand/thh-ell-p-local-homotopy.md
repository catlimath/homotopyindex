---
title: THH(ℓ) · p-local homotopy groups as an ℓ_*-module
kind: Homotopy groups
browse: trace
objects:
  - thh-ell
  - ell
  - ku-connective
related:
  - thh-ell-hz-coefficients
  - thh-ell-hfp-coefficients
  - thh-bp-coefficients
  - thh-bokstedt-integers
aliases:
  - THH_*(ell)
  - pi_* THH(ell)
  - π_* THH(ℓ)
  - homotopy groups of THH(ell)
  - integral homotopy of THH(ell)
  - THH_*(ku_(2))
  - 2-local homotopy of THH(ku)
  - Angeltveit Hill Lawson
  - tower of Hanoi torsion THH
  - THH(L) periodic Adams summand
  - $\pi_*\mathrm{THH}(\ell)\cong\ell_*\oplus\Sigma^{2p-1}F\oplus T$ · $p$-local, as an $\ell_*$-module
names:
  - THH of the Adams summand as an ell module
  - p-local homotopy of THH(ℓ)
  - THH of the connective Adams summand
  - integral homotopy groups of THH(ell)
  - name: homotopy of THH of the p-local periodic Adams summand L
    heading: The periodic Adams summand
index:
  - Bockstein spectral sequence
  - v1-torsion
  - Adams summand
crossReferenceTitle: THH(ℓ) · p-local homotopy groups as an ℓ_*-module
---

# Integral homotopy and inversion of $v_1$

## Result

Let $\ell$ be the $p$-local connective Adams summand, with $\ell_*=\mathbb Z_{(p)}[v_1]$ and $|v_1|=2p-2$. At every prime we have a decomposition of graded $\ell_*$-modules

$$
\begin{aligned}
\pi_*\mathrm{THH}(\ell)
 &\cong \ell_*\oplus F\lambda_1\oplus T,\\
F&=\sum_{j\ge0}\ell_*\,\frac{v_1^{s_j}}{p^j}
   \subset\mathbb Q[v_1],\\
s_j&=\sum_{i=1}^j p^i,\qquad s_0=0.
\end{aligned}
$$ {.primary}

The augmentation splits off the copy of $\ell_*$. All the odd classes lie in $F\lambda_1$, where $|\lambda_1|=2p-1$, and all the torsion lies in even degrees. The first summand of [the torsion module $T$](#reference/thh-adams-summand?at=thh-ell-torsion) is a copy of $\ell_* /(p,v_1^p)$ beginning in degree $2p^2+2p-2$.

## Details

### Divisibility of the odd classes {.paragraph}

The exponents $s_j$ record where $v_1^m\lambda_1$ becomes divisible by another factor of $p$. More precisely, for $s_j\le m<s_{j+1}$ the group in degree $2p-1+(2p-2)m$ is free of rank one over $\mathbb Z_{(p)}$ with generator

$$
\frac{v_1^m\lambda_1}{p^j}.
$$

We can normalize $\lambda_1$ so that $\sigma v_1=p\lambda_1$, where $\sigma$ is the degree-one circle operator. Thus with [residue field coefficients](#reference/thh-adams-summand?at=thh-ell-hfp-coefficients) the class $\sigma v_1$ vanishes, whereas $\lambda_1$ reduces to the exterior generator of the same name up to a unit.

### Example. The first division

At $m=p$ the generator $v_1^p\lambda_1/p$ in degree $2p^2-1$ reduces to a unit multiple of $\lambda_2$. Multiplication by $v_1$ from the preceding nonzero odd group takes its generator to $v_1^p\lambda_1$, so the image has index $p$.

### The periodic Adams summand {.paragraph}

For the periodic Adams summand $L=\ell[v_1^{-1}]$ we obtain an isomorphism of $L_*$-modules

$$
\pi_*\mathrm{THH}(L)
 \cong L_*\oplus\Sigma\mathbb Q[v_1^{\pm1}].
$$ {.computation}

### Explanation {.explanation}

Since $\mathrm{THH}(L)\simeq L\otimes_\ell\mathrm{THH}(\ell)$, we can invert $v_1$ in each summand above. Every class in $T$ is killed by a power of $v_1$, while $F[v_1^{-1}]$ contains $1/p^j$ for every $j$ and hence equals $\mathbb Q[v_1^{\pm1}]$. We can take $v_1^{-1}\lambda_1$ as the degree-one generator.

## Sources

- [Angeltveit, Hill, and Lawson · Topological Hochschild homology of $\ell$ and $ko$ (2010)](https://arxiv.org/pdf/0710.4368#page=5) — Theorems 2.6–2.8, §2.3 on localization, and Proposition 3.4 and Theorem 6.6 on the lifts.
- [Chaminadour · A computation of $\mathrm{THH}_*(ku)$ using a gathered spectral sequence (preprint, 2026)](https://arxiv.org/pdf/2511.02346#page=11) — Proposition 3.3 and Theorem 3.5, where $\mu_p$ is the degree-$2p-1$ generator.
