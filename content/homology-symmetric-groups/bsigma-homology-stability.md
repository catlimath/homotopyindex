---
title: 'Homology stability for B Σ_m → B Σ_{m+1}'
display: 'Homology stability $B\Sigma_m\to B\Sigma_{m+1}$'
kind: Maps
objects: [bsigma, hf, hz]
aliases:
  - 'Nakaoka stability'
  - 'homological stability symmetric groups'
  - 'H_d(Sigma_m) to H_d(Sigma_{m+1})'
  - 'stable range symmetric groups'
arrows:
  - {from: bsigma, to: bsigma, role: named}
related: [bsigma-stabilization-cohomology, bsigma-mod2-dyer-lashof, bsigma-mod-odd-dyer-lashof]
names:
  - Homological stability of symmetric groups
  - Stabilization maps in BΣ_m homology
index:
  - term: homological stability
    principal: true
  - Dyer–Lashof operations
  - stable range
---

# Stabilization $H_d(B\Sigma_m)\to H_d(B\Sigma_{m+1})$

## Scope

Let $\iota_m\colon B\Sigma_m\to B\Sigma_{m+1}$ be the inclusion fixing the last letter, for $m\ge0$. Write $*$ for block sum and $[1]$ for the point class of $B\Sigma_1$.

## Result

For every prime $p$, stabilization on unreduced mod-$p$ homology is

$$\begin{aligned}
(\iota_m)_*\colon H_d(B\Sigma_m;\mathbb F_p)&\longrightarrow H_d(B\Sigma_{m+1};\mathbb F_p)\\
x&\longmapsto x*[1].
\end{aligned}$$

It is injective in every degree. Its cokernel has basis the monomials of weight $m+1$ and degree $d$ with no factor $[1]$. In particular, it is an isomorphism in all degrees if and only if $p\nmid m+1$.

With integral coefficients, Nakaoka’s theorem gives

$$(\iota_m)_*\colon H_d(B\Sigma_m;\mathbb Z)\xrightarrow{\ \cong\ } H_d(B\Sigma_{m+1};\mathbb Z)\qquad(2d\le m).$$

The same range holds mod $2$ and is sharp there: for $d\ge1$, $(Q^1[1])^{*d}\in H_d(B\Sigma_{2d};\mathbb F_2)$ is not in the image from $B\Sigma_{2d-1}$.

## Details

### Basis calculation {.explanation}

In the Dyer–Lashof basis at [$2$](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) or an [odd prime](#reference/homology-symmetric-groups?at=bsigma-mod-odd-dyer-lashof), $[1]$ is a polynomial generator of weight $1$; every other generator has weight divisible by $p$. Thus a monomial of weight $m+1$ must contain $[1]$ if $p\nmid m+1$. If $m+1=pr$, the nonzero class $(Q^1[1])^{*r}$ has no factor $[1]$ in this basis. At $p=2$, each generator of weight $2^k>1$ has degree at least $2^k-1\ge2^{k-1}$. Hence a monomial of weight $m+1$ without $[1]$ has degree at least $(m+1)/2$.

## Sources

- [Kerz · The complex of words and Nakaoka stability (2005)](https://arxiv.org/abs/math/0410261v2) — §1, Theorem 2 and its proof: the integral isomorphism $H_d(\Sigma_{n-1})\cong H_d(\Sigma_n)$ for $d<n/2$, with $n=m+1$.
- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Definition 2.1, p. 16; Theorem 4.1 and the $CS^0$ example, p. 40; (1)–(2), p. 42. The mod-$p$ image and cokernel follow from multiplication by the weight-one generator in this basis.
- [Giusti–Salvatore–Sinha · The mod-two cohomology rings of symmetric groups](https://arxiv.org/pdf/0909.3292v3) — §4, Theorem 4.3, for the mod-$2$ basis and degrees used in the sharpness statement.
