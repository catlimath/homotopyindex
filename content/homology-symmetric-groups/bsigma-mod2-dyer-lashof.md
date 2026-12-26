---
title: 'H_*(BΣ_m;F_2) in Dyer–Lashof generators'
display: '$H_*(B\Sigma_m;\mathbb F_2)$ in Dyer–Lashof generators'
kind: Homology
objects: [bsigma, hf]
aliases:
  - 'mod 2 homology of symmetric groups'
  - 'H_*(B Sigma_m;F_2)'
  - 'H_*(BS_n;F_2)'
  - 'homology of B Sigma_n mod 2'
  - 'Nakaoka basis'
  - 'Dyer-Lashof operations on symmetric groups'
  - 'Kudo-Araki operations symmetric groups'
related: [bsigma-mod-two-cup, bsigma-block-sum-cohomology, bsigma-mod-odd-dyer-lashof, bsigma-homology-stability, en-symmetric-groups-additive]
family: {space: bsigma, theory: hf, variance: Homology, primes: [2], degrees: all}
names:
  - Dyer–Lashof generators of H_*(BΣ_m;F_2)
  - Mod 2 homology of symmetric groups
  - Nakaoka basis for symmetric group homology
  - Nakaoka basis at 2
  - name: lower index Dyer Lashof operations in the Nakaoka basis at 2
    heading: Upper and lower Dyer–Lashof indices
  - name: Dyer Lashof bases of the mod two homology of symmetric groups in weights two four and eight
    heading: Examples. Weights $2$, $3$, $4$, and $8$
  - name: Mod 2 Poincaré series of BΣ_4
    heading: Examples. Poincaré series for $B\Sigma_4$ and $B\Sigma_6$
  - name: Mod 2 Poincaré series of BΣ_6
    heading: Examples. Poincaré series for $B\Sigma_4$ and $B\Sigma_6$
index:
  - Poincaré series
  - term: admissible monomials
    principal: true
  - excess
  - Kudo–Araki operations
  - block sum
---

# $H_*(B\Sigma_m;\mathbb F_2)$ under block sum

## Result

Let $[1]\in H_0(B\Sigma_1;\mathbb F_2)$ be the point class. Write $Q^J[1]=Q^{j_1}\cdots Q^{j_k}[1]$ in upper-indexed Dyer–Lashof operations. Under the product $*$ induced by block sum $B\Sigma_a\times B\Sigma_b\to B\Sigma_{a+b}$,
$$\bigoplus_{m\ge0}H_*(B\Sigma_m;\mathbb F_2)
\cong\mathbb F_2\bigl[\,[1],\ Q^J[1]\mid J\text{ admissible},\ e(J)>0\,\bigr].$$ {.primary}

For $J=(j_1,\ldots,j_k)$ with $k\ge1$,
$$\begin{gathered}
J\text{ admissible}\iff j_t\le 2j_{t+1}\quad(1\le t<k),\\
e(J)=j_1-\sum_{t=2}^kj_t,\\
\operatorname{wt}(Q^J[1])=2^k,\qquad |Q^J[1]|=\sum_{t=1}^kj_t.
\end{gathered}$$

The monomials of weight $m$ and degree $d$ form a basis of $H_d(B\Sigma_m;\mathbb F_2)$. Both gradings add under block sum, and $[1]$ has weight one and degree zero.

## Details

### Upper and lower Dyer–Lashof indices

Giusti–Salvatore–Sinha write $q_ix=Q^{i+|x|}x$. For $q_{i_1}\cdots q_{i_k}[1]=Q^J[1]$ the change of indices is
$$j_t=i_t+\sum_{s>t}2^{s-t-1}i_s,\qquad i_1=e(J),\qquad i_{t+1}-i_t=2j_{t+1}-j_t.$$ {.computation}

The polynomial generators other than $[1]$ correspond to $1\le i_1\le\cdots\le i_k$.

### Examples. Weights $2$, $3$, $4$, and $8$

For $m=2,3$, a basis of $H_*(B\Sigma_m;\mathbb F_2)$ consists of $[1]^m$ and $[1]^{m-2}*Q^i[1]$ for $i\ge1$.

A basis of $H_*(B\Sigma_4;\mathbb F_2)$ is given by
$$\begin{aligned}
&[1]^4,\\
&[1]^2*Q^i[1]&&i\ge1,\\
&Q^a[1]*Q^b[1]&&1\le a\le b,\\
&Q^aQ^b[1]&&1\le b<a\le 2b.
\end{aligned}$$

The first polynomial generators of weights $4$ and $8$ are $Q^2 Q^1[1]$ in degree $3$ and $Q^4 Q^2 Q^1[1]$ in degree $7$, respectively.

### Examples. Poincaré series for $B\Sigma_4$ and $B\Sigma_6$

$$\begin{aligned}
\sum_{d\ge0}\dim_{\mathbb F_2} H_d(B\Sigma_4;\mathbb F_2)\,t^d
&=\frac{1+t^2}{(1-t)(1-t^3)},\\
\sum_{d\ge0}\dim_{\mathbb F_2} H_d(B\Sigma_6;\mathbb F_2)\,t^d
&=\frac{1-t^6}{(1-t)(1-t^2)(1-t^3)^2}.
\end{aligned}$$

## Sources

- [Giusti–Salvatore–Sinha · The mod-two cohomology rings of symmetric groups](https://arxiv.org/pdf/0909.3292v3) — arXiv v3 (abstract page title: Mod-two cohomology of symmetric groups as a Hopf ring), §4: Definition 4.1 (the algebra of the q_i, admissible and strongly admissible sequences), Definition 4.2 (grading, q_0 squaring, Cartan formula) and Theorem 4.3 (polynomial algebra on ι and the q_I ι, I strongly admissible, with the degree formula); Proposition 5.6 for the additive count by partitions into powers of two; §6, opening paragraphs, for B Σ_{2k+1} versus B Σ_{2k} and the rings for Σ_4 and Σ_6.
- [Nakaoka · Homology of the infinite symmetric group](https://doi.org/10.2307/1970333) — Ann. of Math. 73 (1961), 229–257: the source cited by Giusti–Salvatore–Sinha for their Theorem 4.3 (their reference [21]); used here through that reformulation, and locators in the original were not checked.
