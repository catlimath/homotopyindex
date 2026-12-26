---
title: THH of the p-adic integers · p-completed absolute groups
kind: Homotopy groups
browse: trace
objects:
  - thh-zp
  - hzp
  - thh-z
  - hz
related:
  - thh-bokstedt-integers
  - thh-zp-uncompleted
  - thh-zp-relative-uniformizer
aliases:
  - p-completed THH(Z_p)
  - p-complete THH(Zp)
  - THH(Z_p;Z_p)
  - THH(HZ_p)^_p
  - p-adic THH of the p-adic integers
  - Lindenstrauss-Madsen THH of Z_p
  - $\mathrm{THH}(\mathbb Z_p)^\wedge_p$ · $p$-completed absolute groups
  - THH(Z_p)/p
  - THH(Zp) mod p
  - THH(Z_p) tensor F_p
  - THH(Z_p) with coefficients in F_p
  - lambda_1 mu_1 THH(Z_p)
  - $\mathrm{THH}(\mathbb Z_p)\otimes_{\mathbb Z_p}\mathbb F_p$ · Exterior on $\lambda_1$, polynomial on $\mu_1$
  - THH of the p-adic integers · Mod p reduction as a ring
names:
  - THH(Z_p)^∧_p
  - p-complete homotopy groups of THH(Z_p)
  - p-completed THH of the p-adic integers
  - first positive p-torsion homotopy group of p-completed THH(Z_p)
  - name: THH(Z_p;F_p)
    heading: Mod $p$ homotopy
  - name: mod p reduction of THH of the p-adic integers
    heading: Mod $p$ homotopy
  - name: Bockstein on the degree 2p generator of THH(Z_p)/p
    heading: Mod $p$ homotopy
  - name: THH of the p-adic integers mod p
    heading: Mod $p$ homotopy
index:
  - p-completion
  - square-zero ideal
  - descent spectral sequence
  - Bockstein homomorphism
  - differential graded algebra
  - discrete valuation ring
crossReferenceTitle: THH of the p-adic integers · p-completed absolute groups
---

# Homotopy after $p$-completion

## Result

For any prime $p$, write $T=\mathrm{THH}(\mathbb Z_p)$ for topological Hochschild homology over the sphere. Its $p$-completion $T^\wedge_p$, also denoted here by $\mathrm{THH}(\mathbb Z_p;\mathbb Z_p)$, has homotopy groups

$$
\pi_j(T^\wedge_p)\cong
\begin{cases}
\mathbb Z_p & j=0,\\
\mathbb Z_p/n\mathbb Z_p & j=2n-1,\ n\ge 1,\\
0 & \text{otherwise}.
\end{cases}
$$ {.primary}

The group in degree $2n-1$ is cyclic of order $p^{v_p(n)}$. All products of positive-degree classes vanish, as does the circle operator on homotopy.

After $p$-completion the maps from the [integers and the $p$-local integers](#reference/thh-integers?at=thh-bokstedt-integers) induce equivalences

$$
\mathrm{THH}(\mathbb Z)^\wedge_p
\xrightarrow{\;\simeq\;}
\mathrm{THH}(\mathbb Z_{(p)})^\wedge_p
\xrightarrow{\;\simeq\;} T^\wedge_p.
$$

## Details

### Explanation {.explanation}

The maps $\mathbb Z\to\mathbb Z_{(p)}\to\mathbb Z_p$ are mod $p$ equivalences on Eilenberg–MacLane spectra. Taking tensor powers over the sphere gives a mod $p$ equivalence in each simplicial degree of the cyclic bar construction and hence on geometric realization. We can therefore $p$-complete Bökstedt’s calculation for $\mathbb Z$, replacing $\mathbb Z$ in degree zero by $\mathbb Z_p$ and retaining the $p$-primary summand of each finite group in positive degrees.

### Mod $p$ homotopy {.paragraph}

For the cofiber $T/p\simeq T\otimes_{\mathbb Z_p}\mathbb F_p$, the same comparison with $\mathbb Z$ gives

$$
\pi_*(T/p)\cong\mathbb F_p[\mu_1]\otimes\Lambda(\lambda_1).
$$

The polynomial generator $\mu_1$ has degree $2p$ and its mod $p$ Bockstein is the exterior generator $\lambda_1=\beta(\mu_1)$ in degree $2p-1$. The [higher Bocksteins and the map to $\mathrm{THH}(\mathbb F_p)$](#reference/thh-integers?at=thh-z-to-fp) agree with those for $\mathbb Z$.

## Sources

- [Krause and Nikolaus · Bökstedt periodicity and quotients of DVRs (2022)](https://arxiv.org/pdf/1907.03477#page=14) — Theorem 4.4 and Proposition 4.5 with uniformizer $p$.
- [Dundas and Morrow · Finite generation and continuity of topological Hochschild and cyclic homology (2017)](https://arxiv.org/pdf/1403.0534#page=4) — Corollary 0.7 for the comparison from $\mathbb Z_{(p)}$.
