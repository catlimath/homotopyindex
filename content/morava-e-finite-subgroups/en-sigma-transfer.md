---
title: 'The rank of $E_n$-cohomology of finite symmetric groups modulo Young transfers'
kind: Cohomology
group: Classifying spaces and power operations
keywords: Morava E theory symmetric group transfer ideal Strickland subgroups formal group rank non-prime-power
objects: [bsigma, en]
aliases:
  - 'The rank of Morava E-cohomology of finite symmetric groups modulo Young transfers'
related: [en-symmetric-groups-additive, en-symmetric-groups-completed-dual, en-sym-prime-full-ring]
legacy: proposal
names:
  - Transfer ideal in Morava E theory of symmetric groups
  - Young transfer ideal in E_n^0(BΣ_m)
  - E_n^0(BΣ_m) modulo transfers
  - Strickland finite subgroup scheme
  - Young transfer quotient for E_n-cohomology of symmetric groups
index:
  - term: finite subgroups of a formal group
    principal: true
  - term: transfer ideal
    principal: true
  - Young subgroup
---

# $E_n^0(B\Sigma_m)$ modulo Young transfers

## Result

Let $E=E_n$ be Morava $E$-theory at $p$ with formal group $\mathbb G$. For $m\ge0$, let
$$I_m=\sum_{0<i<m}\operatorname{im}\Bigl(\operatorname{Tr}\colon E^0\bigl(B(\Sigma_i\times\Sigma_{m-i})\bigr)\longrightarrow E^0(B\Sigma_m)\Bigr).$$

Write $\operatorname{Sub}_{p^k}(\mathbb G)$ for the scheme of subgroups of order $p^k$ in $\mathbb G$. Then
$$E^0(B\Sigma_m)/I_m\cong
\begin{cases}
\mathcal O(\operatorname{Sub}_{p^k}(\mathbb G))&m=p^k,\ k\ge1,\\
0&m\ge2\text{ and }m\text{ is not a power of }p,\\
E_0&m=0,1.
\end{cases}$$ {.primary}

For $k\ge1$ the quotient is finite free over $E_0$, with
$$\operatorname{rank}_{E_0}\bigl(E^0(B\Sigma_{p^k})/I_{p^k}\bigr)
=\prod_{j=1}^{n-1}\frac{p^{k+j}-1}{p^j-1}.$$ {.computation}

## Details

### Why other arities give zero {.explanation}

Suppose $m\ge2$ is not a power of $p$. Write $m=p^r u$ with $p\nmid u$ and $u>1$. Take $i=p^r<m$. In $\mathbb F_p[t]$ the coefficient of $t^i$ in $(1+t)^m=(1+t^i)^u$ is $u\ne0$. Thus $\binom mi$ is prime to $p$. The transfer of $1$ from $\Sigma_i\times\Sigma_{m-i}$ restricts at the basepoint to this subgroup index, a unit in $E_0$. Strickland’s full cohomology ring is local; its residue homomorphism is augmentation followed by reduction in $E_0$. This transfer is therefore already a unit in $E^0(B\Sigma_m)$, so $I_m$ is the whole ring.

### Example. Height two at $p=2$

For $m=2,3,4$ the quotient has rank $3,0,7$, respectively. Compare the [full ring at $m=2$](#reference/cohomology-symmetric-groups?at=en-sym-prime-full-ring) with the [cubic presentation of the quotient](#reference/height-two-power-operations?at=e2-p2-power).

## Sources

- [Strickland · Morava E-theory of symmetric groups](https://arxiv.org/pdf/math/9801125) — Definition 3.1 and Theorem 3.2 (p. 3), for subgroup counts and locality of the full ring; Definition 8.4 and Theorem 8.6 (p. 12), and Theorem 9.2 (p. 15), for the prime-power transfer quotient. Lemma 8.10 (p. 12) proves vanishing at positive arities not a power of $p$: the double-coset formula identifies the augmentation of the transfer with the subgroup index.
