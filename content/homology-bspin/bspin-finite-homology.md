---
kind: Homology
objects:
  - bspin
  - hf
  - hz
  - bso
related:
  - bspin-finite-mod-two-cohomology
  - bspin-mod-two-homology
  - bspin-rational-cohomology
  - bspin-rational-homology
aliases:
  - H_*(BSpin(n); F_2)
  - mod 2 homology of BSpin(n)
  - rational homology of BSpin(n)
  - finite rank spin homology stabilization
  - $H_*(B\mathrm{Spin}(n))$ mod $2$ and away from $2$
  - BSpin(n) to BSO(n) on homology
  - finite spin covering homology pushforward
  - Quillen restriction transpose
  - spin exponent in BSO homology
  - $B\mathrm{Spin}(n)\to BSO(n)$ · Pushforward in ordinary homology
names:
  - Homology of BSpin(n)
  - Mod 2 homology of BSpin(n)
  - name: stabilization of BSpin(n) in homology
    heading: Stabilization
index:
  - divided power coalgebra
  - Stiefel–Whitney class
  - Pontryagin class
  - Euler class
arrows:
  - from: bspin
    to: bso
    role: named
title: Mod $2$ homology of $B\mathrm{Spin}(n)$
---

# Mod $2$ homology of $B\mathrm{Spin}(n)$

## Result

For $n\ge3$ the Poincaré series of the mod $2$ homology is

$$
\sum_{d\ge0}\dim_{\mathbb F_2}H_d(B\mathrm{Spin}(n);\mathbb F_2)t^d
 =
\frac{\prod_{i=0}^{h-1}(1-t^{2^i+1})}
 {(1-t^{2^h})\prod_{j=2}^n(1-t^j)}.
$$ {.primary}

Here $z=z_{2^h}$ is the top Stiefel–Whitney class of a chosen spin or half-spin representation of real dimension $2^h$. We take the real form in real type and the underlying real representation in complex and quaternionic types. To find $h$, write $n=8a+b$ with $1\le b\le8$. As $b$ runs from $1$ to $8$, the values of $h-4a$ are $0,1,2,2,3,3,3,3$, respectively.

## Details

### Diagonal coalgebra {.paragraph}

Since Whitney sum changes the rank, in fixed rank we consider the coalgebra given by the diagonal. Write $w_i$ for the Stiefel–Whitney classes of the vector representation, with $w_i=0$ for $i>n$. The relations start with $v_0=w_2$ and satisfy $v_{i+1}=\mathrm{Sq}^{2^i}v_i$, computed by the [Wu formula](#reference/cohomology-bspin?at=bspin-mod-two-cohomology). Let

$$
A_n=\mathbb F_2[w_2,\ldots,w_n]/(v_0,\ldots,v_{h-1}).
$$

Then as coalgebras we have

$$
\begin{aligned}
H_*(B\mathrm{Spin}(n);\mathbb F_2)
 &\cong A_n^\vee\otimes\mathbb F_2\{\gamma_0,\gamma_1,\ldots\},\\
|\gamma_j|&=j2^h,\qquad
\Delta\gamma_j=\sum_{a+b=j}\gamma_a\otimes\gamma_b.
\end{aligned}
$$ {.computation}

The class $\gamma_j$ is dual to $z^j$ and pairs trivially with every monomial involving a positive-degree vector class. On the graded dual $A_n^\vee$ the coproduct is dual to multiplication in $A_n$. Thus for any choice of monomial basis the coefficient of $U^\vee\otimes V^\vee$ in $\Delta M^\vee$ is the coefficient of $M$ in $UV$ after reduction by the relations.

### Stabilization {.paragraph}

The kernel of stabilization to $H_*(B\mathrm{Spin};\mathbb F_2)$ is $A_n^\vee\otimes\mathbb F_2\{\gamma_1,\gamma_2,\ldots\}$. In degrees below $n$ stabilization is an isomorphism. Each $\gamma_j$ is the image of the class of degree $j2^h$ in $H_*(BC_2;\mathbb F_2)$ under the inclusion of the kernel of $\mathrm{Spin}(n)\to\mathrm{SO}(n)$.

### Explanation {.explanation}

By [Quillen’s theorem](#reference/cohomology-bspin?at=bspin-finite-mod-two-cohomology) the cohomology ring is $A_n\otimes\mathbb F_2[z]$. Each relation $v_i$ is a nonzero divisor modulo its predecessors, so imposing it multiplies the Poincaré series by $1-t^{2^i+1}$. The factor $\mathbb F_2[z]$ contributes $1/(1-t^{2^h})$ to the series, and dualizing its multiplication gives the coproduct on the $\gamma_j$.

Stable cohomology restricts onto the factor $A_n$, so its annihilator in homology consists precisely of the summands with $j>0$. On $BC_2$ the positive-degree vector classes vanish and $z$ restricts to $t^{2^h}$, where $t$ generates $H^1(BC_2;\mathbb F_2)$. Thus in degree $j2^h$ the only basis monomial restricting nontrivially is $z^j$.

### Example. Stabilizing rank eight

In $H_8(B\mathrm{Spin}(8);\mathbb F_2)$ the basis dual to $w_4^2,w_8,z_8$ maps to $x_8,x_4^2,0$, respectively, in [$H_*(B\mathrm{Spin};\mathbb F_2)$](#reference/homology-bspin?at=bspin-mod-two-homology).

### Example. The relation in rank ten

In rank ten we have $A_{10}=\mathbb F_2[w_4,w_6,w_7,w_8,w_{10}]/(w_7w_{10})$. The basis monomials are those that do not contain both $w_7$ and $w_{10}$. Since $w_7w_{10}=0$, the term $w_7^\vee\otimes w_{10}^\vee$ never occurs in a diagonal.

### Ranks one and two {.paragraph}

For $B\mathrm{Spin}(1)=BC_2$ and $B\mathrm{Spin}(2)=BS^1$ the same formula for $\Delta\gamma_j$ holds, with a single basis class $\gamma_j$ in degree $j$ and $2j$, respectively.

## Sources

- [M. Kameko and M. Mimura · On the Rothenberg–Steenrod spectral sequence for the mod 2 cohomology of classifying spaces of spinor groups (2008)](https://arxiv.org/pdf/0904.0800) — Theorem 1.1. The series here follows from the degrees of the regular sequence.
- [M. Mimura and T. Nishimoto · On the Stiefel–Whitney classes of the representations associated with Spin(15) (2007)](https://msp.org/gtm/2007/11/gtm-2007-11-007s.pdf#page=7) — Theorem 2.4 and pp. 147–149. The coalgebra and stabilization statements follow by graded duality.
