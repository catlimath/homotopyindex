---
title: THH of the integers · Integral groups and their p-completions
kind: Homotopy groups
browse: trace
objects:
  - thh-z
  - hz
aliases:
  - THH(Z)
  - THH(HZ)
  - Bokstedt THH integers
  - topological Hochschild homology of Z
  - p completed THH of the integers
  - THH_3(Z)
  - THH_5(Z)
  - $\pi_*\mathrm{THH}(\mathbb Z)$ and its $p$-completion
  - THH(Z_(p))
  - THH of the p-local integers
  - THH(HZ_(p))
  - p-localized THH of Z
  - $\mathrm{THH}(\mathbb Z_{(p)})$ · $p$-local integers, not $p$-adic
  - THH of the p-local integers Z_(p) · Comparison with Z_p
related:
  - thh-z-to-fp
  - thh-fp-relative-z
  - thh-zp-uncompleted
  - thh-zp-p-complete
names:
  - THH(HZ)
  - π_* THH(Z) after p-completion
  - Bökstedt's computation of THH of Z
  - THH(Z)
  - π_* THH(HZ) after p-completion
  - First nonzero positive homotopy groups of THH of the integers
  - First nonzero positive homotopy group of p-completed THH(Z)
  - THH(Z_(p))
  - p-local integer THH homotopy groups
  - topological Hochschild homology of the p-local integers
index:
  - square-zero ideal
  - p-completion
  - p-primary torsion
  - smashing localization
  - p-localization
crossReferenceTitle: THH of the integers · Integral groups and their p-completions
---

# Integral and $p$-local homotopy groups

## Result

For $A=\mathbb Z$ or $\mathbb Z_{(p)}$, we have

$$
\pi_j\mathrm{THH}(A)\cong
\begin{cases}
A & j=0,\\
A/nA & j=2n-1,\ n\ge 1,\\
0 & \text{otherwise}.
\end{cases}
$$ {.primary}

All products of positive-degree classes vanish, as does the circle operator $\sigma$ on homotopy.

With respect to an integral generator and its image, localization at $p$ in degree $2n-1$ is the quotient map

$$
\mathbb Z/n\longrightarrow \mathbb Z_{(p)}/n\mathbb Z_{(p)}
\cong\mathbb Z/p^{v_p(n)}.
$$

The first nonzero positive group after localization is therefore $\mathbb Z/p$ in degree $2p-1$. In all positive degrees the $p$-local groups agree with those of [$\mathrm{THH}(\mathbb Z_p)$ after $p$-completion](#reference/thh-p-adic-integers?at=thh-zp-p-complete).

## Details

### Explanation {.explanation}

Bökstedt computes $\mathrm{THH}(\mathbb Z)$ as a product of Eilenberg–MacLane spectra. Since localization at $p$ is smashing, we can localize each term of the cyclic bar construction for $\mathbb Z$ to obtain the cyclic bar construction for $\mathbb Z_{(p)}$.

If $a$ and $b$ have positive odd degree, then $ab$ and $\sigma(a)$ vanish since both have positive even degree. This accounts for all positive-degree classes, and on $\pi_0$ the operator $\sigma$ takes values in $\pi_1=0$.

### Example. Degree 23

Since $23=2\cdot 12-1$, the integral group is $\mathbb Z/12$. It localizes to $\mathbb Z/4$ at $p=2$, to $\mathbb Z/3$ at $p=3$, and to zero at every other prime.

## Sources

- [Bökstedt · The topological Hochschild homology of $\mathbb Z$ and $\mathbb Z/p$ (preprint, 1985)](https://pi.math.cornell.edu/~dmehrle/notes/references/bokstedt2.pdf#page=3) — Theorem 1.1(b), p. 3, for the integral calculation.
- [Bhatt, Morrow, and Scholze · Topological Hochschild homology and integral $p$-adic Hodge theory (2019)](https://arxiv.org/pdf/1802.03261#page=15) — Lemma 2.5 and footnote 8.
