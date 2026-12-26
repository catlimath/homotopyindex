---
title: 'Left Steenrod coaction on the mod-p homology of BP⟨n⟩'
kind: Homology
browse: homology
objects: [bp-truncated, bp, hf, hz]
aliases:
  - 'BP<n> homology coaction'
  - 'BP<n> Steenrod comodule'
  - 'Mod-p homology and Steenrod coactions of BP⟨n⟩'
  - 'BP<2> odd prime homology'
  - 'truncated BP Steenrod coaction'
  - 'HZ mod p homology'
  - 'BP<2> mod 2 coaction on zeta4'
  - 'BP2 at 2 left Steenrod comodule'
  - '$H_*(BP\langle 2\rangle;\mathbb F_2)$ as a subcomodule algebra of the dual Steenrod algebra'
  - 'The dual Steenrod coaction on $H_*(\mathrm{BP}\langle2\rangle;\mathbb F_2)$'
related: [bp-truncated-homology-ring, bp-truncated-cohomology-module, connective-k-steenrod-comodules]
names:
  - name: BP coaction
    heading: The coaction on $\mathrm{BP}$
  - Steenrod coaction on BP<n>
  - coaction on H_*(BP<n>;F_p)
  - truncated Brown–Peterson homology as a Steenrod comodule
  - name: Steenrod coaction on the squared generators of mod 2 homology of truncated BP
    heading: The coaction at $p=2$
  - name: Steenrod coaction on exterior generators in odd-primary homology of BP⟨n⟩
    heading: The coaction at odd primes
  - name: Truncation BP⟨n⟩ to BP⟨n-1⟩ on ordinary mod p homology
    heading: Effect of truncation on generators
  - name: Image of mod p homology of BP in mod p homology of BP⟨n⟩
    heading: The coaction on $\mathrm{BP}$
index:
  - term: Steenrod coaction
    principal: true
  - conjugate Milnor generators
  - coproduct
  - truncation map
  - comodule
---

# $\mathrm{BP}\langle n\rangle$ and $\mathrm{BP}$

## Result

Let $n\ge0$. The reduction $\mathrm{BP}\langle n\rangle\to \mathbb F_p$ identifies the [mod-$p$ homology](#reference/bp-truncated-homology?at=bp-truncated-homology-ring) with a subalgebra of $\mathcal A_*$. In the conjugate Milnor generators $\zeta_i=\chi(\xi_i)$ and $\bar\tau_i=\chi(\tau_i)$,
$$H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)\cong
\begin{cases}
\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\ldots]&p=2,\\
\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j>n)&p\text{ odd}.
\end{cases}$$ {.primary}
The left coaction is the restriction of the [coproduct](#reference/dual-steenrod-algebra?at=hf-dual-steenrod-algebra). Let $E(n)=\Lambda(Q_0,\ldots,Q_n)$ be the exterior subalgebra of the Steenrod algebra $\mathcal A$ on the first $n+1$ [Milnor primitives](#reference/steenrod-algebra?at=steenrod-algebra-milnor&heading=Milnor+primitives). Dually, as a [left $\mathcal A$-module](#reference/bp-truncated-cohomology?at=bp-truncated-cohomology-module),
$$H^*(\mathrm{BP}\langle n\rangle;\mathbb F_p)\cong\mathcal A\otimes_{E(n)}\mathbb F_p.$$ {.computation}

## Details

### The coaction at $p=2$

With $\zeta_i=\chi(\xi_i)$ and $\zeta_0=1$, the left coaction on the algebra generators of $H_*(\mathrm{BP}\langle n\rangle;\mathbb F_2)$ is
$$\begin{aligned}
\psi(\zeta_k^2)&=\sum_{i+j=k}\zeta_i^2\otimes\zeta_j^{2^{i+1}} &&(1\le k\le n+1),\\
\psi(\zeta_k)&=\sum_{i+j=k}\zeta_i\otimes\zeta_j^{2^i} &&(k\ge n+2).
\end{aligned}$$ {.computation}

### Examples. Heights zero and two

At $p=2$, $\mathrm{BP}\langle0\rangle\simeq\mathbb Z_{(2)}$. For the first unsquared generators of $H_*(\mathbb Z_{(2)};\mathbb F_2)$ and $H_*(\mathrm{BP}\langle2\rangle;\mathbb F_2)$, respectively,
$$\begin{aligned}
\psi(\zeta_2)&=\zeta_2\otimes1+\zeta_1\otimes\zeta_1^2+1\otimes\zeta_2,\\
\psi(\zeta_4)&=\zeta_4\otimes1+\zeta_3\otimes\zeta_1^8+\zeta_2\otimes\zeta_2^4+\zeta_1\otimes\zeta_3^2+1\otimes\zeta_4.
\end{aligned}$$

### The coaction at odd primes

With $\zeta_i=\chi(\xi_i)$, $\bar\tau_i=\chi(\tau_i)$, and $\zeta_0=1$, the left coaction on the algebra generators of $H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)$ at odd $p$ is
$$\begin{aligned}
\psi(\zeta_k)&=\sum_{i+j=k}\zeta_i\otimes\zeta_j^{p^i} &&(k\ge1),\\
\psi(\bar\tau_k)&=1\otimes\bar\tau_k+\sum_{i+j=k}\bar\tau_i\otimes\zeta_j^{p^i} &&(k>n).
\end{aligned}$$ {.computation}

### Example. Height zero

For $\mathrm{BP}\langle0\rangle\simeq\mathbb Z_{(p)}$, the first exterior generator of $H_*(\mathbb Z_{(p)};\mathbb F_p)$ satisfies
$$\psi(\bar\tau_1)=\bar\tau_1\otimes1+\bar\tau_0\otimes\zeta_1+1\otimes\bar\tau_1.$$

### Effect of truncation on generators

For compatible truncations, let $\rho_n\colon\mathrm{BP}\langle n\rangle\to\mathrm{BP}\langle n-1\rangle$ be the quotient by $v_n$ for $n\ge1$. In the conjugate Milnor generators,
$$\begin{aligned}
(\rho_n)_*\colon H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)&\hookrightarrow H_*(\mathrm{BP}\langle n-1\rangle;\mathbb F_p)\\
\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\ldots]&\hookrightarrow
\mathbb F_2[\zeta_1^2,\ldots,\zeta_n^2,\zeta_{n+1},\ldots] &&(p=2)\\
\zeta_{n+1}^2&\longmapsto(\zeta_{n+1})^2\\
\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j>n)&\hookrightarrow
\mathbb F_p[\zeta_i\mid i\ge1]\otimes\Lambda(\bar\tau_j\mid j\ge n) &&(p\text{ odd})\\
\zeta_i&\longmapsto\zeta_i,\qquad\bar\tau_j\longmapsto\bar\tau_j\quad(j>n).
\end{aligned}$$ {.computation}
At $p=2$, all other polynomial generators are fixed. This inclusion is dual to the [quotient of Steenrod modules](#reference/bp-truncated-cohomology?at=bp-truncated-cohomology-module).

### The coaction on $\mathrm{BP}$

For $\zeta_i=\chi(\xi_i)$ and $\zeta_0=1$, the left coaction on $H_*(\mathrm{BP};\mathbb F_p)$ is given for $k\ge1$ by
$$\begin{aligned}
\psi(\zeta_k^2)&=\sum_{i+j=k}\zeta_i^2\otimes\zeta_j^{2^{i+1}} && (p=2),\\
\psi(\zeta_k)&=\sum_{i+j=k}\zeta_i\otimes\zeta_j^{p^i} && (p\text{ odd}).
\end{aligned}$$ {.computation}
For $n\ge0$ the [quotient map](#reference/bp-truncated-coefficients?at=bp-truncated-coefficients) induces
$$\begin{aligned}
H_*(\mathrm{BP};\mathbb F_2)&\longrightarrow H_*(\mathrm{BP}\langle n\rangle;\mathbb F_2)\\
\mathbb F_2[\zeta_1^2,\zeta_2^2,\ldots]&\hookrightarrow\mathbb F_2[\zeta_1^2,\ldots,\zeta_{n+1}^2,\zeta_{n+2},\ldots]\\
\zeta_i^2&\longmapsto\zeta_i^2.
\end{aligned}$$ {.computation}
At odd primes the map includes the polynomial factor.
$$\begin{aligned}
H_*(\mathrm{BP};\mathbb F_p)&\longrightarrow H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)\\
\mathbb F_p[\zeta_1,\ldots]&\hookrightarrow\mathbb F_p[\zeta_1,\ldots]\otimes\Lambda(\bar\tau_{n+1},\ldots)\\
\zeta_i&\longmapsto\zeta_i.
\end{aligned}$$ {.computation}

## Sources

- [Culver · On BP⟨2⟩-cooperations](https://arxiv.org/html/1708.03001) — §2.1, equations (2.4)–(2.5) and Theorem 2.6: the prime-2 cotensor subalgebra and its left coaction.
- [Culver · The BP⟨2⟩-cooperations algebra at odd primes](https://arxiv.org/html/1809.06898) — Equations (2.5)–(2.6), Theorem 2.10 and the paragraph following it: the odd-primary cotensor subalgebra and its left coaction.
- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology](https://arxiv.org/html/math/0502195v2) — §§5.1–2 and Proposition 5.3: the augmentation to 𝔽ₚ identifies the subalgebra, at finite height m = n + 1 and for BP at m = ∞.
- [Antieau–Barthel–Gepner · On localization sequences in the algebraic K-theory of ring spectra (2018)](https://arxiv.org/pdf/1412.4041v2) — §4, Lemma 4.2 and the proof of Lemma 4.5: quotient by vₙ between compatible truncations.
