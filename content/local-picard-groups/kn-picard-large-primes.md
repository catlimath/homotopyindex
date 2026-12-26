---
kind: Picard groups
browse: functors
objects: [kn, en, sphere]
aliases:
  - 'Picard group of K(n)-local spectra at large primes'
  - 'Hopkins Picard group at a generic prime'
  - 'Pic_2 at primes at least five'
related: [kn-algebraic-picard, k2-picard-full-three, k2-exotic-picard-two]
names:
  - Determinant twist in the large-prime Picard group
  - K(n)-local Picard group at large primes
index:
  - determinant sphere
  - Morava module
  - p-adic suspension
  - exotic invertible spectra
---

# Invertible spectra at large primes

## Result

For $n\ge2$ and $2p-2>\max\{n^2-1,2n\}$, the Morava module determines an invertible $K(n)$-local spectrum up to equivalence. In fact,
$$\operatorname{Pic}_n\xrightarrow[\varepsilon]{\sim}\operatorname{Pic}^{\mathrm{alg}}_n\cong\mathbb Z_p^2\times\mathbb Z/(2p^n-2).$$ {.primary}
Let $E=E_n$ and let $\mathbb S\langle\det\rangle$ be the determinant sphere. The [algebraic generators](#reference/local-picard-groups?at=kn-algebraic-picard) are the images of the following two classes.
$$\begin{aligned}
\Sigma L_{K(n)}\mathbb S&\longmapsto\Sigma E_*,\\
\mathbb S\langle\det\rangle^{\otimes(p-1)}&\longmapsto E_*\langle\det^{p-1}\rangle.
\end{aligned}$$

For example, at height two the [Gross–Hopkins dualizing spectrum](#reference/gross-hopkins-duality?at=gross-hopkins-dualizing-sphere) $I_2$ and $\Sigma^2\mathbb S\langle\det\rangle$ both have Morava module $\Sigma^2 E_*\langle\det\rangle$. Hence $I_2\simeq\Sigma^2\mathbb S\langle\det\rangle$ for $p\ge5$.

## Sources

- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group](https://arxiv.org/html/2407.20958v2) — Proposition 2.2.7 (range for the comparison), §2.3 (determinant sphere), Theorem 2.4.3 and Corollary 2.4.4 (group and generators).
