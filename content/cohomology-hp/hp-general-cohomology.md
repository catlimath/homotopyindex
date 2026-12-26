---
title: E^*(HP∞) · Quaternionic line class
kind: Cohomology
browse: homology
objects:
  - hp
  - cochains-hp
  - ko-periodic
aliases:
  - E^*(HP∞)
  - E^*HP^infty
  - cohomology of HP infinity
  - cohomology of HP^n
  - quaternionic projective cohomology ring
  - $E^*(\mathbb{HP}^\infty)$ · Quaternionic line class
  - KO cohomology of quaternionic projective space
  - KO^*(HP^m)
  - KO cohomology of BSp(1)
  - $\mathrm{KO}^*(\mathbb{HP}^m)$ · The quaternionic cells
related:
  - hp-general-homology
  - cp-hp-quaternionification
  - bsp-general-cohomology
  - ku-ko-coefficients
family:
  space: hp
  theory: general
  variance: Cohomology
  degrees: all
  primes: all
names:
  - complex oriented cohomology ring of HP^m
  - integral cohomology ring of quaternionic projective space
  - quaternionic line class in E^*(HP∞)
  - KO cohomology groups of HP^n
  - real K theory of quaternionic projective space
index:
  - quaternionic line bundle
  - second Chern class
  - projective bundle theorem
  - cell attachment
  - module splitting
---

# Cohomology rings

## Result

Let $E$ be a homotopy commutative ring spectrum and write $E^d=\pi_{-d}E$. A quaternionic orientation of $E$ is a class $q_E\in\widetilde E^4(\mathbb{HP}^\infty)$ whose restriction to $\mathbb{HP}^1\simeq S^4$ is the suspended unit. We choose the sign of this equivalence so that in integral cohomology the suspended unit is $q=-c_2(\mathcal H)$, where we regard the tautological quaternionic line $\mathcal H$ as a complex two-plane.

If $E$ is complex-oriented we can take $q_E=-c_2^E(\mathcal H)$. For any quaternionic orientation and $m\geq 0$ we have
$$
\begin{aligned}
E^*(\mathbb{HP}^m)&\cong E^*[q_E]/(q_E^{m+1}),\\
E^*(\mathbb{HP}^\infty)&\cong E^*[[q_E]],\qquad |q_E|=4.
\end{aligned}
$$ {.primary}

Restriction to the $4m$-skeleton $\mathbb{HP}^m$ truncates the series after $q_E^m$. For a class $a$ of degree $d$ the coefficient of $q_E^i$ is $\langle a,\gamma_i\rangle\in E^{d-4i}$, where $\gamma_i$ is the [dual homology class](#reference/homology-hp?at=hp-general-homology).

Both $\mathrm{KO}$ and $\mathrm{MSp}$ admit quaternionic orientations.

## Details

### Explanation {.explanation}

To see that $1,q,\ldots,q^m$ form an integral basis, consider the unit sphere bundle of $\mathcal H$ over $\mathbb{HP}^m$. Since its total space is $S^{4m+3}$, the Gysin sequence gives an isomorphism $H^{k-4}\to H^k$ by multiplication by the Euler class $c_2(\mathcal H)=-q$ for $1\leq k\leq 4m$.

Thus the multiplicative Atiyah–Hirzebruch spectral sequence for $E^*(\mathbb{HP}^m)$ has $E_2$-page $E^*[q]/(q^{m+1})$. For $m\geq 1$ the generator $q$ survives because $q_E$ restricts to the suspended unit on $\mathbb{HP}^1$. Since the coefficients come from a point, they survive as well, so there are no differentials. It follows that $1,q_E,\ldots,q_E^m$ lift a basis of the associated graded module, while $q_E^{m+1}$ vanishes because its filtration exceeds $4m$.

In particular, restriction from one skeleton to the preceding one is surjective in every degree. The $\lim^1$ term in the Milnor exact sequence therefore vanishes, and taking the inverse limit of these truncated polynomial rings gives the power series ring above.

### Ordinary cohomology {.paragraph}

With coefficients in a commutative ring $R$ and $q=-c_2(\mathcal H)$ we obtain
$$
\begin{aligned}
H^*(\mathbb{HP}^m;R)&\cong R[q]/(q^{m+1}),\\
H^*(\mathbb{HP}^\infty;R)&\cong R[q],\qquad |q|=4.
\end{aligned}
$$ {.computation}

With the orientation coming from its complex structure, the underlying real bundle of $\mathcal H$ has integral Euler class $-q$ and first Pontryagin class $2q$.

### Explanation {.explanation}

Since $R$ is concentrated in degree zero, a homogeneous series in $q$ has at most one nonzero term. The Euler class is $c_2(\mathcal H)$, and as $\mathcal H$ has structure group $\mathrm{SU}(2)$ we have $c_1(\mathcal H)=0$, so $p_1=c_1^2-2c_2=2q$.

## Sources

- [Connell · Characteristic classes (1970)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-14/issue-3/Characteristic-classes/10.1215/ijm/1256053086.pdf#page=7) — Theorem 4.1, Lemma 4.2, and Theorems 4.5–4.6, pp. 502–506. The spectral sequence argument here gives the same bases.
- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — (1.2) and (2.1), pp. 2–3 of the author’s version, for the sign and the universal symplectic orientation.
- [Tiozzo · Differentiable structures on the 7-sphere (2009)](https://www.math.toronto.edu/tiozzo/docs/exotic.pdf#page=11) — Proposition 4.1 and Corollary 4.2, pp. 11–12, with $e=-q$.
