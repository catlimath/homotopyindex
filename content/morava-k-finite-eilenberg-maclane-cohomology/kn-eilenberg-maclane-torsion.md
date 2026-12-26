---
kind: Cohomology
objects:
  - kn
  - em-spaces
names:
  - Exterior powers of p-divisible groups in Morava K theory
  - Inclusion and reduction in K(n)-cohomology of Eilenberg Mac Lane spaces
title: The $p$-divisible group and changes of coefficients
---

# The $p$-divisible group and changes of coefficients

## Result

Let $K$ be a two-periodic Morava $K$-theory associated to a one-dimensional formal group $\mathbb G$ of height $1\le n<\infty$ over a perfect field $k$ of characteristic $p$. For $1\le q\le n$ the formal group $\mathbb G_q$ below is connected and $p$-divisible. For each $r\ge 1$ the [integral Bockstein](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-bockstein-cohomology) $\delta_r$ identifies the scheme associated to $K(\mathbb Z/p^r,q)$ with the $p^r$-torsion subgroup of $\mathbb G_q$.

$$
\begin{aligned}
\mathbb G_q&=\operatorname{Spf}K^0(K(\mathbb Z,q+1)),\\
\operatorname{Spec}K^0(K(\mathbb Z/p^r,q))&\cong \mathbb G_q[p^r],\\
\dim\mathbb G_q&=\binom{n-1}{q-1},\qquad
\operatorname{ht}\mathbb G_q=\binom nq .
\end{aligned}
$$ {.primary}

In particular, $\mathbb G_1=\mathbb G$ and $\mathbb G_n$ is one-dimensional of height one. The dimension of $K^0(K(\mathbb Z/p^r,q))$ over $k$ is $p^{r\binom nq}$, which in the [$2(p^n-1)$-periodic convention](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-finite-abelian-eilenberg-maclane) is the rank of the full graded cohomology over $K(n)^*$.

## Details

### Exterior powers {.paragraph}

Write $M$ for the covariant Dieudonné lattice of $\mathbb G$, with the convention $\dim_k(M/VM)=1$. Under the identification of the $p^r$-torsion above, the iterated ordinary cup product $(B\mathbb Z/p^r)^q\to K(\mathbb Z/p^r,q)$ realizes $\mathbb G_q$ as an exterior power in the following sense.

$$
M(\mathbb G_q)\cong \bigwedge\nolimits^q_{W(k)} M,\qquad
V_q=\bigwedge\nolimits^q V,\qquad F_q=pV_q^{-1}.
$$ {.computation}

Although we form $V_q^{-1}$ after inverting $p$, the operator $pV_q^{-1}$ preserves the lattice. Reducing this lattice modulo $p^r$ gives the Dieudonné module of $\mathbb G_q[p^r]$. The Cartier dual of this subgroup is $\operatorname{Spec} K_0(K(\mathbb Z/p^r,q))$.

### Inclusion and reduction {.paragraph}

Write $X_r=K(\mathbb Z/p^r,q)$ and $Y=K(\mathbb Z,q+1)$. The inclusion $1\mapsto p$ and reduction modulo $p^r$ induce the following maps on spaces and on torsion subgroups.

$$
\begin{aligned}
i\colon X_r&\longrightarrow X_{r+1}
&\mathbb G_q[p^r]&\hookrightarrow\mathbb G_q[p^{r+1}],\\
\rho\colon X_{r+1}&\longrightarrow X_r
&\mathbb G_q[p^{r+1}]&\xrightarrow{[p]}\mathbb G_q[p^r].
\end{aligned}
$$

Thus for any $x\in K^0(Y)$,

$$
\begin{aligned}
i^*(\delta_{r+1}^*x)&=\delta_r^*x,\\
\rho^*(\delta_r^*x)&=\delta_{r+1}^*([p]^*x).
\end{aligned}
$$

The same pullback formulas hold in graded $K(n)$-cohomology. For $[p]^*$ in coordinates, see the [formula for multiplication by $(-1)^{q-1}p$](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-multiplication) and the role of inversion at $p=2$.

Taking the inverse limit along the restrictions $i^*$ recovers the cohomology of $Y$ via the Bocksteins $\delta_r$.

$$
K^0(Y)\cong K^0(K(\mathbb Q_p/\mathbb Z_p,q))
\cong\varprojlim_r K^0(X_r).
$$

### Explanation {.explanation}

By naturality of the connecting homomorphism, $\delta_{r+1}i=\delta_r$ and $\delta_r\rho=[p]\delta_{r+1}$. In the colimit along the inclusions $i$, the coefficient groups have union $\mathbb Z[1/p]/\mathbb Z\cong\mathbb Q_p/\mathbb Z_p$, and the $\delta_r$ are the restrictions of the connecting map for $\mathbb Z\to\mathbb Z[1/p]\to\mathbb Z[1/p]/\mathbb Z$. Its fibre $K(\mathbb Z[1/p],q)$ is mod-$p$ acyclic, so this map induces an equivalence on $p$-completed suspension spectra.

Since the restrictions $i^*$ are surjective, the derived limit vanishes. Equivalently, we can recover the power series ring by completing at the ideals defining the torsion subgroups, which are cofinal with the powers of the augmentation ideal.

## Sources

- [Hopkins and Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory (2013)](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Proposition 2.1.23 and Construction 2.4.6 through Theorem 2.4.10 for cohomology and the exterior power. Corollary 3.3.3 and Theorem 3.5.1 concern the Cartier dual.
- [Peterson · Coalgebraic Formal Curve Spectra and the Annular Tower (2019)](https://arxiv.org/pdf/1904.10849) — Theorem 3.3.1 for odd primes and the two one-dimensional cases (pp. 18–19). Footnote 14 points to the all-prime result.
- [Ravenel and Wilson · The Morava K-Theories of Eilenberg-MacLane Spaces and the Conner-Floyd Conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Proposition 11.4 and Corollaries 12.2 and 13.1 for odd primes.
