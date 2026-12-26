---
kind: Hopf rings
objects:
  - ku-zero-space
  - bu
  - ku-periodic
names:
  - Tensor product of virtual bundles of rank zero
  - Circle product in reduced BU homology
title: Tensor product in rank zero
---

# Tensor product in rank zero

## Result

Let $E$ be complex oriented with formal group law $s+_E t$. Write $*$ for Whitney sum and $\circ$ for tensor product. Translating the [rank-one classes](#reference/ku-zero-space-hopf-ring?at=ku-zero-space-hopf-ring) $z_i$ of the universal line $L$ to rank zero gives the classes $\bar z_i=z_i*[-1]\in E_{2i}(BU)$ of the virtual bundle $L-1$.

Put $\bar z(t)=\sum_{i\ge0}\bar z_it^i$. Its constant term $\bar z_0=[0]$ is the $*$-unit, so the following quotient is defined in the $*$-algebra of power series.

$$
\begin{aligned}
E_*(BU)&=E_*[\bar z_1,\bar z_2,\ldots],\\
\bar z(s)\circ\bar z(t)&=
\frac{\bar z(s+_E t)}{\bar z(s)*\bar z(t)}.
\end{aligned}
$$ {.primary}

Since $[-1]$ is grouplike, the coproduct is again given by $\Delta\bar z_n=\sum_{i+j=n}\bar z_i\otimes\bar z_j$. For the convention $1-L$ the series is $w(t)=\bar z(t)^{*-1}$, and the quotient reverses.

$$
w(s)\circ w(t)=\frac{w(s)*w(t)}{w(s+_E t)}.
$$

## Details

### Explanation {.explanation}

For two lines $L$ and $M$ we have the identity of virtual bundles

$$
(L-1)(M-1)=(L\otimes M-1)-(L-1)-(M-1).
$$

The series for $L\otimes M-1$ is $\bar z(s+_E t)$. Subtracting $L-1$ and $M-1$ amounts to multiplying this series by the $*$-inverses of $\bar z(s)$ and $\bar z(t)$, respectively. Since $(1-L)(1-M)=(L-1)(M-1)$, replacing $\bar z$ by $w^{*-1}$ on the right gives the formula for $w$.

### Example. The circle square in degree four

If $s+_E t=s+t+a^E_{11}st+\cdots$, then comparing coefficients of $st$ in ranks one and zero gives

$$
\begin{aligned}
z_1\circ z_1&=2z_2+a^E_{11}z_1,\\
\bar z_1\circ\bar z_1&=2\bar z_2+a^E_{11}\bar z_1-\bar z_1*\bar z_1.
\end{aligned}
$$

In mod-$2$ homology the first square vanishes and the second is $\bar z_1*\bar z_1$.

## Sources

- [Cowen Morton and Strickland · The Hopf Rings for KO and KU (2000)](https://arxiv.org/pdf/math/0011125#page=18) — §7, pp. 18–19, for the two families in mod-$2$ homology, indexed there by degree.
- [Ando, Hopkins, and Strickland · Elliptic spectra, the Witten genus and the theorem of the cube (2001)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf#page=16) — Equation (2.24), Proposition 2.27, and Proposition 4.1 use $1-L$. The quotient above follows from the virtual bundle identity with $L-1$.
