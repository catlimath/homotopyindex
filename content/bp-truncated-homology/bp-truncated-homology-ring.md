---
title: 'Mod-p homology of BP⟨n⟩: algebra, graded dimensions, and comparison with BP'
crossReferenceTitle: 'The image of $H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)$ in $\mathcal A_*$'
kind: Homology
browse: homology
objects: [bp-truncated, bp, hf, hz]
aliases:
  - 'mod p homology of BP<n>'
  - 'BP<n> homology'
  - 'BP truncation homology'
  - 'BP<n> mod p homology'
  - 'H_*(BP<n>;F_p)'
  - 'mod p homology of truncated Brown–Peterson spectrum'
  - 'A//E(n)_*'
  - 'Poincare series of BP<n>'
  - 'graded dimension of H_*(BP<n>)'
  - 'mod 2 homology of HZ'
related: [bp-truncated-mod-p, bp-truncated-cohomology-module]
names:
  - name: BP<n> comparison BP
    heading: Comparison with $H_*(\mathrm{BP};\mathbb F_p)$
  - H_*(BP<n>;F_p)
  - '$H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)$'
  - name: BP<n> graded dimensions
    heading: Graded dimensions
  - name: BP<n> Poincare series
    heading: Graded dimensions
  - name: Poincare series of the mod p homology of truncated BP
    heading: Graded dimensions
  - name: Truncation map on mod p homology of BP⟨n⟩
    heading: Truncation maps
  - mod p homology algebra of BP⟨n⟩
  - name: First degree where mod p homology of BP differs from BP⟨n⟩
    heading: Comparison with $H_*(\mathrm{BP};\mathbb F_p)$
  - name: First odd degree classes in mod 2 homology of ku
    heading: Examples. Heights zero, one, and two
index:
  - conjugate Milnor generators
  - cotensor product
  - Poincaré series
  - truncation map
---

# The image in the dual Steenrod algebra

## Result

Let $n\ge0$, and let $u\colon\mathrm{BP}\langle n\rangle\to \mathbb F_p$ be reduction modulo $p$. Write $\zeta_i=\chi(\xi_i)$ and, at odd primes, $\bar\tau_i=\chi(\tau_i)$ for the conjugate Milnor generators. The map $u_*$ embeds the homology as a subalgebra of the dual Steenrod algebra $\mathcal A_*$,

$$H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)\cong
\begin{cases}
\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\zeta_{n+3},\ldots]&p=2,\\
\mathbb F_p[\zeta_1,\zeta_2,\ldots]\otimes\Lambda(\bar\tau_{n+1},\bar\tau_{n+2},\ldots)&p\text{ odd}.
\end{cases}$$ {.primary}
Here $|\zeta_i|=2^i-1$ at $p=2$. At odd primes $|\zeta_i|=2(p^i-1)$ and $|\bar\tau_i|=2p^i-1$.

The [left coaction](#reference/steenrod-comodule-homology?at=bp-truncated-mod-p) is the restriction of the coproduct on $\mathcal A_*$.

## Details

### Truncation maps

Let $\rho_n\colon\mathrm{BP}\langle n\rangle\to\mathrm{BP}\langle n-1\rangle$ be the quotient by $v_n$ for $n\ge1$. In the conjugate Milnor generators,
$$\begin{aligned}
(\rho_n)_*\colon H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)&\hookrightarrow H_*(\mathrm{BP}\langle n-1\rangle;\mathbb F_p)\\
\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\ldots]&\hookrightarrow
\mathbb F_2[\zeta_1^2,\ldots,\zeta_n^2,\zeta_{n+1},\ldots] &&(p=2)\\
\zeta_{n+1}^2&\longmapsto(\zeta_{n+1})^2\\
\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j>n)&\hookrightarrow
\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j\ge n) &&(p\text{ odd})\\
\zeta_i&\longmapsto\zeta_i,\\
\bar\tau_j&\longmapsto\bar\tau_j\quad(j>n).
\end{aligned}$$ {.computation}
Every common generator maps to the generator of the same name. This inclusion is dual to the [quotient of Steenrod modules](#reference/bp-truncated-cohomology?at=bp-truncated-cohomology-module&heading=Truncation+maps+on+cohomology).

### Comparison with $H_*(\mathrm{BP};\mathbb F_p)$

Let $\rho\colon\mathrm{BP}\to\mathrm{BP}\langle n\rangle$ be the quotient. With $\zeta_i=\chi(\xi_i)$ and $\bar\tau_i=\chi(\tau_i)$ the conjugate Milnor generators,
$$\begin{aligned}
\rho_*\colon H_*(\mathrm{BP};\mathbb F_p)&\hookrightarrow H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)\\
\mathbb F_2[\zeta_i^2\mid i\ge1]&\hookrightarrow\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\ldots] &&(p=2)\\
\zeta_i^2&\longmapsto\zeta_i^2,\\[3pt]
\mathbb F_p[\zeta_i\mid i\ge1]&\hookrightarrow\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j>n) &&(p\text{ odd})\\
\zeta_i&\longmapsto\zeta_i.
\end{aligned}$$ {.computation}

The first class outside the image has degree $2p^{n+1}-1$. It is $\zeta_{n+2}$ at $p=2$ and $\bar\tau_{n+1}$ at odd primes.

### Examples. Heights zero, one, and two

At $p=2$, $\mathrm{BP}\langle0\rangle\simeq\mathbb Z_{(2)}$. With $\zeta_i=\chi(\xi_i)$, the first odd classes are $\zeta_2$ in $H_3(\mathbb Z_{(2)};\mathbb F_2)$, $\zeta_3$ in $H_7(\mathrm{ku}_{(2)};\mathbb F_2)$, and $\zeta_4$ in $H_{15}(\mathrm{BP}\langle2\rangle;\mathbb F_2)$.

### Graded dimensions

For $n\ge0$, the Poincaré series at $p=2$ and at odd primes are
$$\sum_{d\ge0}\dim_{\mathbb F_2}H_d(\mathrm{BP}\langle n\rangle;\mathbb F_2)\,t^d=\prod_{i=1}^{n+1}\frac{1}{1-t^{2(2^i-1)}}\prod_{i\ge n+2}\frac{1}{1-t^{2^i-1}},$$ {.computation}
$$\sum_{d\ge0}\dim_{\mathbb F_p}H_d(\mathrm{BP}\langle n\rangle;\mathbb F_p)\,t^d=\prod_{i\ge1}\frac{1}{1-t^{2(p^i-1)}}\prod_{i\ge n+1}\bigl(1+t^{2p^i-1}\bigr)\quad(p\text{ odd}).$$ {.computation}

## Sources

- [Culver · On BP⟨2⟩-cooperations (preprint, 2017)](https://arxiv.org/pdf/1708.03001) — §2.1, paragraph after equation (2.4) and equation (2.5): the Milnor primitives, E(n)_* = E(ζ₁, …, ζₙ₊₁) at p = 2; Theorem 2.6: H_*(BP⟨n⟩) ≅ A//E(n)_*.
- [Culver · The BP⟨2⟩-cooperations algebra at odd primes (preprint, 2018)](https://arxiv.org/pdf/1809.06898) — Definition 2.8 and the following display, E(n)_* = E(τ̄₀, …, τ̄ₙ); Theorem 2.10 and the display after it: A//E(n)_* = P_* ⊗ E(τ̄ₙ₊₁, τ̄ₙ₊₂, …).
- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195v2) — Proposition 5.3, with m = n + 1 (ξ̄ there is ζ here): the subalgebras at both primes, and for BP at m = ∞.
