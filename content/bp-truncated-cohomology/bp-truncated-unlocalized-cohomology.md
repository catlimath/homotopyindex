---
title: 'Cohomology of BP⟨n⟩ with unlocalized integer coefficients'
kind: Cohomology
objects: [bp-truncated, hz]
aliases:
  - 'H^*(BP<n>;Z)'
  - 'unlocalized integral cohomology of BP<n>'
  - 'H^*(HZ_(p);Z)'
related: [bp-truncated-integral-cohomology, bp-truncated-integral-homology, bp-integral-cohomology]
names:
  - H^*(BP⟨n⟩; Z)
  - integral cohomology of BP⟨n⟩
  - rational cohomology of truncated Brown Peterson spectra
index:
  - Ext^1(Z_(p), Z)
  - universal coefficient theorem
---

# Cohomology with integral and rational coefficients

## Result

Let $\mathrm{BP}\langle n\rangle$ be the uncompleted $p$-local truncation for $n\ge0$. Write
$$H_j(\mathrm{BP}\langle n\rangle;\mathbb Z)\cong\mathbb Z_{(p)}^{r_j}\oplus(\mathbb Z/p)^{b_j}$$
as in the [integral homology calculation](#reference/bp-truncated-homology?at=bp-truncated-integral-homology), with $r_j=b_j=0$ for $j<0$. With $\ell$ ranging over primes and $\mathbb Z$ embedded diagonally, put

$$D_p=\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z_{(p)},\mathbb Z)\cong
\Bigl(\prod_{\ell\ne p}\mathbb Z_\ell\Bigr)\Big/\mathbb Z.$$
Then, as abelian groups,
$$\begin{aligned}
H^d(\mathrm{BP}\langle n\rangle;\mathbb Z)&\cong D_p^{r_{d-1}}\oplus(\mathbb Z/p)^{b_{d-1}},\\
H^d(\mathrm{BP}\langle n\rangle;\mathbb Q)&\cong\mathbb Q^{r_d}.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The universal coefficient sequence with target $\mathbb Z$ has zero Hom term since $\operatorname{Hom}(\mathbb Z_{(p)},\mathbb Z)=0$. Each free $\mathbb Z_{(p)}$-summand in degree $d-1$ contributes [the same Ext group as for $\mathrm{BP}$](#reference/brown-peterson-cohomology?at=bp-integral-cohomology). Each finite cyclic summand contributes a cyclic group of the same order.

### Example

For $\mathrm{ku}_{(2)}$ we obtain
$$H^7(\mathrm{ku}_{(2)};\mathbb Z)\cong D_2\oplus\mathbb Z/2,\qquad
H^7(\mathrm{ku}_{(2)};\mathbb Z_{(2)})\cong\mathbb Z/2.$$

## Sources

- [Angeltveit–Lind · Uniqueness of BP⟨n⟩ (preprint, 2015)](https://arxiv.org/pdf/1501.01448v1) — Lemma 3.3 with $i=0$ for vanishing of odd Bockstein cohomology. The exponent statement follows by universal coefficients.

- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195v2) — §5.2 and Proposition 5.3 for the coefficient ring and the mod-$p$ dimensions with $m=n+1$.
- [Elmendorf–Kriz–Mandell–May · Rings, Modules, and Algebras in Stable Homotopy Theory (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/EKMM.pdf) — IV.4, Theorem 4.5 and the following paragraph, p. 93, for the universal coefficient theorem.
- [Hatcher · Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) — Example 3F.10, pp. 313–314, for the Prüfer group calculation. The diagonal quotient follows from $\mathbb Z_{(p)}/\mathbb Z\cong\bigoplus_{\ell\ne p}\mathbb Z[\ell^{-1}]/\mathbb Z$.
- [Weibel · An Introduction to Homological Algebra (1994)](https://math.mit.edu/~hrm/palestine/weibel/03-tor_and_ext.pdf) — §3.3, Calculation 3.3.2 and Example 3.3.3, pp. 73–74 (cyclic torsion and Prüfer groups in Ext). The displayed cohomology groups are the resulting universal coefficient calculation.
