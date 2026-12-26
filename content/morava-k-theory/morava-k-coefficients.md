---
objects:
  - kn
  - bp
arrows:
  - from: bp
    to: kn
    role: named
related:
  - chromatic-coefficients
  - kn-two-periodic
  - kn-kn-odd
  - kn-stable-operations
legacy: proposal
names:
  - BP to Morava K
  - BP to Morava K-theory
  - E(n) to K(n)
  - E(n) modulo I_n
  - BP to K(n) on Hazewinkel generators
  - K(n)_*
  - Morava K-theory coefficients
index:
  - Hazewinkel generators
  - graded field
  - vn-periodicity
aliases:
  - The coefficients of $K(n)$
  - $K(n)_*$ and the image of the Hazewinkel generators under the standard orientation $BP\to K(n)$
kind: Coefficients
crossReferenceTitle: Morava $K$-theory $K(n)$ · Classical Morava $K$-theory
mapDisplay: value
title: Classical Morava $K$-theory
---

# Classical Morava $K$-theory

## Result

For a prime $p$ and $1\le n<\infty$, the coefficient ring of classical Morava $K$-theory is
$$
K(n)_*=\pi_*K(n)\cong\mathbb F_p[v_n^{\pm1}],
\qquad |v_n|=2(p^n-1).
$$ {.primary}

In particular, $\pi_{2j(p^n-1)}K(n)=\mathbb F_p\{v_n^j\}$ for $j\in\mathbb Z$, with all other groups zero. As a cohomology class, $v_n$ has degree $-2(p^n-1)$.

Under the standard $p$-typical orientation $\mathrm{BP}_*\to K(n)_*$, the classes $p$ and $v_i$ for $i\ne n$ map to zero. In the resulting coordinate $t$ of degree two, the $p$-series is $[p](t)=v_nt^{p^n}$.

## Details

### Künneth isomorphism {.paragraph}

Since every nonzero homogeneous element of $K(n)_*$ is invertible, for any spectra $X$ and $Y$ the external product gives an isomorphism
$$
K(n)_*(X)\otimes_{K(n)_*}K(n)_*(Y)
\xrightarrow{\cong} K(n)_*(X\otimes Y).
$$

### Explanation {.explanation}

Indeed, every graded $K(n)_*$-module $M$ is free. To find a basis, choose an $\mathbb F_p$-basis of each $M_i$ for $0\le i<2(p^n-1)$. Their union is a basis over $K(n)_*$, since multiplication by $v_n^j$ identifies $M_i$ with $M_{i+2j(p^n-1)}$ for every $j\in\mathbb Z$. In particular, all higher Tor groups in the Künneth spectral sequence vanish.

### Endpoint conventions {.paragraph}

At heights zero and infinity one usually takes $K(0)=\mathbb Q$ and $K(\infty)=\mathbb F_p$, respectively, viewed as Eilenberg–MacLane spectra.

## Sources

- [Ravenel and Wilson · The Morava K-Theories of Eilenberg-MacLane Spaces and the Conner-Floyd Conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf#page=4) — p. 693, the map from $\mathrm{BP}_*$ and the graded field argument at odd primes.
- [Rognes · Chromatic Homotopy Theory, Chapter 11, Morava K- and E-Theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/gamle-undervisningsressurser/varen-2023/documents/mat9580v23morava.pdf#page=3) — Definition 2.1, Theorem 2.3, and Remark 2.5, including $p=2$.
