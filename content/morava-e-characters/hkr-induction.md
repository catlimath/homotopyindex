---
title: 'The character formula for transfer from a subgroup of a finite group in $E_n$-cohomology'
group: 'Characters, transfers and change of height'
keywords: generalized character theory HKR induced characters transfer restriction conjugacy classes
objects: [en]
alsoIn: [homology]
legacy: proposal
aliases:
  - 'The character formula for transfer from a subgroup of a finite group in Morava $E$-theory'
names:
  - HKR transfer
  - HKR restriction formula
  - HKR induction formula
  - Morava E character of a transfer
  - name: HKR character of the index p transfer in C_(p^2) times C_p
    heading: Example. $A=C_{p^2}\times C_p$
  - name: HKR character of the transfer of one for Sigma 4
    heading: Example. $\Sigma_4$ at $p=2$
index:
  - term: character induction formula
    principal: true
  - generalized characters
  - term: transfer homomorphism
    principal: true
---

# Restriction and transfer

## Result

Restriction of a class in $E_n^0(BG)$ corresponds to precomposition of its character. For a homomorphism $u\colon H\to G$ of finite groups and a continuous $\beta\colon\mathbb Z_p^n\to H$,
$$\chi_H((Bu)^*x)(\beta)=\chi_G(x)(u\circ\beta).$$ {.computation}

For a subgroup $H\subseteq G$, the character of a transfer is a sum over the cosets fixed by every element of the tuple. If $y\in E_n^0(BH)$ and $\alpha\colon\mathbb Z_p^n\to G$ is continuous, then
$$\chi_G(\operatorname{Tr}_H^G y)(\alpha)=
\sum_{gH\in(G/H)^{\operatorname{im}\alpha}}\chi_H(y)(g^{-1}\alpha g).$$ {.primary}
In particular, $\chi_G(\operatorname{Tr}_H^G1)(\alpha)=|(G/H)^{\operatorname{im}\alpha}|$.

## Details

### Abelian groups {.paragraph}

For $G$ abelian, either all cosets are fixed or none are. Hence
$$\chi_G(\operatorname{Tr}_H^G y)(\alpha)=
\begin{cases}
[G:H]\chi_H(y)(\alpha)&\operatorname{im}\alpha\subseteq H,\\
0&\text{otherwise}.
\end{cases}$$ {.computation}


### Example. $A=C_{p^2}\times C_p$

Let $q\colon A\to C_p$ be reduction of the first coordinate modulo $p$ and $H=\ker q=pC_{p^2}\times C_p$. For the [generator $z$ on $BC_p$](#reference/morava-e-characters?at=hkr-cyclic), the character of $(Bq)^*z$ vanishes precisely when $\operatorname{im}\alpha\subseteq H$. The normalized transfer in $E_n^0(BA)[1/p]$ picks out precisely these $p^{2n}$ of the $p^{3n}$ factors.
$$\chi_A\left(\frac{1}{p}\operatorname{Tr}_H^A(1)\right)(\alpha)=
\begin{cases}1&\operatorname{im}\alpha\subseteq H,\\0&\text{otherwise}.\end{cases}$$

See also the [transfer quotient for iterated free loops](#reference/morava-e-free-loops?at=en-free-loop-transfer).

### Example. $\Sigma_4$ at $p=2$

Take $n=2$ and $H=\Sigma_2\times\Sigma_2$, the stabilizer of $\{1,2\}$. The cosets are the six two-element subsets of $\{1,2,3,4\}$. Put $g=(12)(34)$ and $h=(13)(24)$. The only subsets fixed by $g$ are $\{1,2\}$ and $\{3,4\}$, and $h$ interchanges them. Thus for $x=\operatorname{Tr}_H^{\Sigma_4}(1)$,
$$\chi_{\Sigma_4}(x)(g,1)=2,\qquad \chi_{\Sigma_4}(x)(g,h)=0.$$

## Sources

- [Hopkins–Kuhn–Ravenel, Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §1.3 and Theorem D, p. 558; proof in §6.5, pp. 586–588.
- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — Example 6.16 for the transfer of $1$. The two examples follow by counting fixed cosets.
