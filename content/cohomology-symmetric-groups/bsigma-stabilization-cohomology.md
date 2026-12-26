---
kind: Cohomology
objects: [bsigma, hf, hz]
aliases: ['stabilization on cohomology of symmetric groups', 'restriction from Sigma_(m+1) to Sigma_m', 'Nakaoka cohomological stability']
arrows:
  - {from: bsigma, to: bsigma, role: named}
related: [bsigma-homology-stability, bsigma-mod-two-cup]
names:
  - restriction from Sigma_(m+1) to Sigma_m
  - symmetric group cohomological stability
index:
  - term: homological stability
    principal: true
  - Kronecker pairing
---

# Stabilization $B\Sigma_m\to B\Sigma_{m+1}$ on cohomology

## Scope

Let $\iota_m\colon B\Sigma_m\to B\Sigma_{m+1}$ be the inclusion fixing the last letter. Write $*$ for block sum and $[1]\in H_0(B\Sigma_1;\mathbb F_p)$ for the point class. In the Dyer–Lashof basis [at $p=2$](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) or [at odd primes](#reference/homology-symmetric-groups?at=bsigma-mod-odd-dyer-lashof), let $M^\vee$ be the Kronecker dual of $M\in H_d(B\Sigma_{m+1};\mathbb F_p)$.

## Result

For every prime $p$, restriction is the surjection

$$\begin{aligned}
\iota_m^*\colon H^d(B\Sigma_{m+1};\mathbb F_p)&\longrightarrow H^d(B\Sigma_m;\mathbb F_p)\\
M^\vee&\longmapsto
\begin{cases}N^\vee,&M=N*[1],\\0,&[1]\text{ does not divide }M.\end{cases}
\end{aligned}$$ {.primary}

In particular restriction is an isomorphism in every degree when $p\nmid m+1$.

With integral coefficients,

$$\iota_m^*\colon H^d(B\Sigma_{m+1};\mathbb Z)\xrightarrow{\ \cong\ }H^d(B\Sigma_m;\mathbb Z)\qquad(2d\le m).$$

## Details

### Explanation {.explanation}

[Stabilization in homology](#reference/homology-symmetric-groups?at=bsigma-homology-stability) multiplies by $[1]$. Dualizing gives the formula over $\mathbb F_p$. The integral range follows from the universal coefficient sequence and Nakaoka’s isomorphisms in degrees $d$ and $d-1$.

## Sources

- [Guerra–Salvatore–Sinha · Cohomology rings of extended powers and of free infinite loop spaces (2024)](https://arxiv.org/abs/2304.06435v2) — §3, Theorem 3.2 (Cohen–Lada–May) and the paragraphs after Definition 3.5: take $X=S^0$ in the free graded-commutative homology algebra and pair the map adjoining one point with the dual basis.
- [Kerz · The complex of words and Nakaoka stability (2005)](https://arxiv.org/abs/math/0410261v2) — §1, Theorem 2 (Nakaoka), with $n=m+1$: integral homology stability in the range $2d\le m$.
