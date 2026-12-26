---
kind: Homotopy groups
objects:
  - moore
  - sphere
  - kn
  - johnson-wilson
aliases:
  - Height-two local homotopy groups of prime-power Moore spectra
  - Coefficient reduction and inclusion on the local Moore tower
  - Height two Bockstein for prime power coefficients
  - Kernel and cokernel of the height two Moore localization map
  - $L_{E(2)}(\mathbb{S}/p^r)$ and $L_{K(2)}(\mathbb{S}/p^r)$ at $p\ge5$
  - Homotopy groups of $L_{E(2)}(\mathbb{S}/p^r)$ and $L_{K(2)}(\mathbb{S}/p^r)$
related:
  - k2-sphere-large
  - e2-sphere-large
  - k2-moore-large
names:
  - K(2) local homotopy of S/p^r at large primes
  - height two localization of the mod p^r Moore spectrum at p ≥ 5
  - Bockstein on height two localized Moore spectrum homotopy with prime power coefficients at p≥5
  - coefficient reduction and inclusion on height two localized Moore homotopy at p≥5
  - inverse limit of E(2)-local and K(2)-local Moore homotopy under coefficient reduction for p≥5
index:
  - Bockstein homomorphism
  - Bockstein spectral sequence
  - Moore spectrum
  - inverse limit
  - chromatic localization
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · $\mathbb S/p^r$ at odd primes
title: $\mathbb S/p^r$ at odd primes
---

# $\mathbb S/p^r$ at odd primes

## Result

Let $p$ be odd, $r\ge1$, and $L=L_{E(2)}$ or $L_{K(2)}$. Given the integral sphere groups $G_m=\pi_m L\mathbb S$, there is a noncanonical additive isomorphism
$$
\pi_m L(\mathbb S/p^r)\cong
G_m/p^r G_m\oplus G_{m-1}[p^r].
$$ {.primary}

Here $G[p^r]$ is the subgroup killed by $p^r$. A cyclic summand of order $p^k$ in $G_m$ contributes a cyclic summand of order $p^{\min(k,r)}$ in each of stems $m$ and $m+1$. A $\mathbb Z_p$ summand contributes $\mathbb Z/p^r$ in stem $m$ alone.

## Details

### Explanation {.explanation}

The cofiber sequence for $p^r$ identifies the quotient by the image of $G_m$ with $G_{m-1}[p^r]$. This bounded abelian group is a direct sum of cyclic groups. To split the sequence, lift each cyclic generator of order $p^i$ first to $\pi_m L(\mathbb S/p^i)$. Its lift is killed by $p^i$ since $p^i$ kills the identity of $\mathbb S/p^i$. Indeed, restriction to the bottom cell is injective on endomorphisms because $\pi_1(\mathbb S/p^i)=0$ at odd primes.

The map $\mathbb S/p^i\to\mathbb S/p^r$ induced by the identity on the source of $p^i$ and $p^{r-i}$ on its target preserves the pinch to the top cell. Thus the image of each lift still maps to its generator and has exactly the required order.

## Sources

- [Weibel · The $K$-book (2013)](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.IV.pdf#page=19) — Chapter IV, Universal Coefficient Sequence 2.2 and §2.3.1 on coefficients for spectra.
