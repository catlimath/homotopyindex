---
title: 'p-local integral cohomology groups of BP⟨n⟩'
kind: Cohomology
browse: homology
objects: [bp-truncated, hz]
aliases:
  - 'integral cohomology of BP<n>'
  - 'H^*(BP<n>;Z_(p))'
  - 'p-local integral cohomology groups of HZ_(p)'
  - '2-local integral cohomology groups of ku'
related: [bp-truncated-integral-homology, bp-truncated-cohomology-module, bp-truncated-unlocalized-cohomology]
names:
  - H^*(BP⟨n⟩; Z_(p))
  - p local ordinary cohomology of BP⟨n⟩
index:
  - universal coefficient theorem
  - p-primary torsion
---

# Cohomology with $p$-local coefficients

## Result

Let $\mathrm{BP}\langle n\rangle$ be the uncompleted $p$-local truncation for $n\ge0$. Write $r_j$ and $b_j$ for the multiplicities in [integral homology](#reference/bp-truncated-homology?at=bp-truncated-integral-homology),
$$H_j(\mathrm{BP}\langle n\rangle;\mathbb Z)\cong\mathbb Z_{(p)}^{r_j}\oplus(\mathbb Z/p)^{b_j},\qquad r_j=b_j=0\ \text{for }j<0.$$
For $d\ge0$ there is a noncanonical isomorphism

$$H^d(\mathrm{BP}\langle n\rangle;\mathbb Z_{(p)})\cong\mathbb Z_{(p)}^{r_d}\oplus(\mathbb Z/p)^{b_{d-1}}.$$ {.primary}

## Details

### Explanation {.explanation}

The universal coefficient sequence splits over $\mathbb Z_{(p)}$. The free part comes from the dual of homology in degree $d$. Each torsion summand in degree $d-1$ contributes $\operatorname{Ext}^1_{\mathbb Z_{(p)}}(\mathbb Z/p,\mathbb Z_{(p)})\cong\mathbb Z/p$.

### Examples

At $p=2$, $\mathrm{BP}\langle0\rangle\simeq\mathbb Z_{(2)}$. The first torsion groups are
$$H^3(\mathbb Z_{(2)};\mathbb Z_{(2)})\cong\mathbb Z/2,\qquad
H^7(\mathrm{ku}_{(2)};\mathbb Z_{(2)})\cong\mathbb Z/2.$$

## Sources

- [Angeltveit–Lind · Uniqueness of BP⟨n⟩ (preprint, 2015)](https://arxiv.org/pdf/1501.01448v1) — Lemma 3.3 with $i=0$ for vanishing of odd Bockstein cohomology. The exponent statement follows by universal coefficients.

- [Elmendorf–Kriz–Mandell–May · Rings, Modules, and Algebras in Stable Homotopy Theory (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/EKMM.pdf) — IV.4, Theorem 4.5 and the following paragraph, p. 93, for the universal coefficient theorem.
- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195v2) — §5.2 and Proposition 5.3 for the coefficient ring and the mod-$p$ dimensions with $m=n+1$.
