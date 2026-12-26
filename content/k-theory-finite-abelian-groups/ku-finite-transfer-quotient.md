---
title: '$\mathrm{KU}$-cohomology of $BG$ modulo transfers from all proper subgroups'
kind: Cohomology
objects: [finite-abelian, ba-finite, bcp, ku-periodic]
alsoIn: [maps]
aliases:
  - 'Complex $K$-theory of $BG$ modulo transfers from all proper subgroups'
  - 'KU transfer quotient of finite groups'
  - 'p-completed K-theory proper subgroup transfers'
  - 'non-induced representations in K theory'
  - 'cyclotomic or truncated polynomial transfer quotient'
related: [ku-bg-finite-completion, ku-b-finite-abelian, en-abelian-transfer]
names:
  - KU-cohomology of BG modulo transfers
  - Proper subgroup transfer quotient of KU^0(BG)
index:
  - term: transfer ideal
    principal: true
  - induction of characters
  - cyclotomic integers
  - augmentation ideal
---

# $\mathrm{KU}^0(BG)$ modulo transfers from all proper subgroups

## Result

Let $G$ be finite. For $E=\mathrm{KU}$ or $\mathrm{KU}_\ell^\wedge$, let
$$I_E(G)=\sum_{H<G}\operatorname{im}\left(E^0(BH)\xrightarrow{\operatorname{Tr}_H^G}E^0(BG)\right).$$

Write $Q(G)=\mathrm{KU}^0(BG)/I_{\mathrm{KU}}(G)$. For a noncyclic group of order a power of the prime $q$, write $G^{\mathrm{ab}}=\prod_{i=1}^r C_{q^{k_i}}$, with $r\ge2$ and $k_i\ge1$, and set $d_i=q^{k_i-1}$. Then
$$Q(G)\cong\begin{cases}
\mathbb Z,&G=1,\\
0,&|G|\text{ has at least two prime divisors},\\
\mathbb Z_q[\zeta_{q^k}],&G=C_{q^k},\ k\ge1,\\
\mathbb F_q[T_1,\ldots,T_r]/(T_1^{d_1},\ldots,T_r^{d_r})^{q-1},&G\text{ a noncyclic }q\text{-group}.
\end{cases}$$ {.primary}
In the cyclic row a chosen generating line character maps to the primitive root $\zeta_{q^k}$. The ring is free of rank $q^{k-1}(q-1)$ over $\mathbb Z_q$. In the noncyclic row $T_i=[\chi_i]-1$ in degree zero, where $\chi_i$ is the inflation of a generating character of the $i$th cyclic factor of $G^{\mathrm{ab}}$. The $(q-1)$st power is a power of the **whole ideal**, so mixed products can vanish. The dimension over $\mathbb F_q$ is
$$\dim_{\mathbb F_q}Q(G)=q^{\sum_i(k_i-1)}\binom{r+q-2}{r}.$$ {.computation}
For $\ell$-completed coefficients,
$$\frac{(\mathrm{KU}_\ell^\wedge)^0(BG)}{I_{\mathrm{KU}_\ell^\wedge}(G)}
\cong\begin{cases}
\mathbb Z_\ell&G=1,\\
Q(G)&G\text{ a nontrivial }\ell\text{-group},\\
0&\text{otherwise}.
\end{cases}$$ {.computation}

## Details

### Why the completion matters {.explanation}

The map from complex representations to bundles on $BG$ carries induction to cohomological transfer. Put $J=\ker(\dim:R_{\mathbb C}(G)\to\mathbb Z)$. The $J$-adic topology on each $R_{\mathbb C}(H)$ induced by restriction agrees with its own augmentation-ideal topology. Completing the sum of induction maps is exact because these are finite modules over the Noetherian ring $R_{\mathbb C}(G)$. The cokernel of the transfers in $\mathrm{KU}^0(BG)$ is therefore the $J$-adic completion of the representation-ring quotient.

For cyclic $q$-groups the representation-ring quotient is $\mathbb Z[\zeta_{q^k}]$, and $J$ maps to $(\zeta_{q^k}-1)$. This completion is $\mathbb Z_q[\zeta_{q^k}]$. For noncyclic $q$-groups all nonlinear irreducible representations are induced, and inflation from $G^{\mathrm{ab}}$ gives an isomorphism on the quotients. The image of $J$ is now the nilpotent ideal $(T_i)$ in the displayed finite algebra, so completion does not change it. For the abelianization itself the generators of the induced ideal are sums $1+\lambda+\cdots+\lambda^{q-1}$ for order-$q$ characters $\lambda$.

If $|G|$ has at least two prime divisors, the indices of the proper Sylow subgroups have greatest common divisor $1$. An integral linear combination of their transfers of $1$ has augmentation $1$. On the connected space $BG$ an $E$-cohomology class of unit augmentation is a unit, so $I_{\mathrm{KU}}(G)$ is the whole ring. For $\ell$-completed coefficients a single transfer suffices if a Sylow $\ell$-subgroup is proper. For an $\ell$-group, $(\mathrm{KU}^{\wedge}_\ell)^0(BG)=\mathbb Z_\ell\otimes R_{\mathbb C}(G)$ compatibly with induction, giving the same nontrivial-group rows.

### Examples

For $G=C_9\times C_3$ one obtains $\mathbb F_3[T,U]/(T^6,T^3U,U^2)$ of dimension $9$. For the dihedral group $D_8$ of order eight, or the quaternion group $Q_8$, the abelianization is $C_2^2$ and the quotient is $\mathbb F_2$. For $C_6$ the integral quotient of $\mathrm{KU}^0(BC_6)$ is zero, although the uncompleted complex representation ring modulo inductions from proper subgroups is $\mathbb Z[\zeta_6]$.

For abelian $\ell$-groups compare the [height-one transfer quotient](#reference/morava-e-abelian?at=en-abelian-level).

## Sources

- [Atiyah · Characters and cohomology of finite groups (1961)](https://www.numdam.org/item/PMIHES_1961__9__23_0.pdf) — Proposition (3.16), p. 34, for exact completion; Theorem (6.1), p. 41, for the subgroup topology; §7, p. 46, and Theorem (7.2) for direct images and completion.
- [Atiyah–Segal · Equivariant $K$-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — Propositions 4.1–4.2, pp. 9–10, for representable $\mathrm{KU}$-cohomology of $BG$.
- [Barthel–Stapleton · Transfer ideals and torsion in the Morava $E$-theory of abelian groups (2020)](https://arxiv.org/pdf/2002.12639v1) — §2, p. 2, for completed $\mathrm{KU}$-cohomology of a finite $p$-group; (2.2), Lemmas 2.3–2.4 and Proposition 2.5, pp. 2–3, for the abelian transfers and the nonzero characteristic-$p$ quotient.
- [Dimmock · Non-Induced Representations in Characteristic Zero (preprint, 2026)](https://arxiv.org/pdf/2610.33086v1) — §2, Theorem 3 (Srihari) for cyclic groups; (1), Propositions 6, 8, Lemmas 7, 9, and Theorem 11(2), pp. 5–10, for the abelian ring and dimension; §3, Lemmas 12, 14 and Corollary 15, pp. 10–12, for inflation from the abelianization. Applied to complex representations before completing.
