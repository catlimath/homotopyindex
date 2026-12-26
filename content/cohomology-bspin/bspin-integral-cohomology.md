---
kind: Cohomology
objects:
  - bspin
  - bso
  - hz
aliases:
  - H^*(BSpin; Z)
  - integral cohomology of BSpin
  - Duan stable spin characteristic classes
  - integral spin classes Q_k
  - $H^*(B\mathrm{Spin};\mathbb Z)$ · Integral spin characteristic classes
  - Duan spin characteristic classes
  - integral cohomology ring of BSpin
  - Normalization of Duan's integral spin characteristic classes at powers of two
related:
  - bspin-mod-two-cohomology
  - bspin-rational-cohomology
  - bo-bso-integral-cohomology
family:
  space: bspin
  theory: hz
  variance: Cohomology
  degrees: all
index:
  - term: fractional Pontryagin classes
    principal: true
  - Stiefel–Whitney class
  - Bockstein homomorphism
  - 2-torsion
title: Integral spin classes and torsion
---

# Integral spin classes and torsion

## Result

The first two integral spin characteristic classes $\lambda,q_2$ on $B\mathrm{Spin}$ are characterized by

$$
\begin{aligned}
2\lambda &= p_1,& \rho_2\lambda &= w_4,\\
2q_2 &= p_2-\lambda^2,& \rho_2 q_2 &= w_8 .
\end{aligned}
$$ {.primary}

Here $\rho_2$ denotes reduction mod $2$. For a spin bundle on a space with $2$-torsion, division by two may be ambiguous, so we define its classes $\lambda$ and $q_2$ by pulling back these universal classes.

The only nonzero integral cohomology groups of $B\mathrm{Spin}$ in degrees one through eight are

$$
\begin{aligned}
H^4&=\mathbb Z\{\lambda\},\\
H^7&=\mathbb Z/2\{\beta w_6\},\\
H^8&=\mathbb Z\{\lambda^2,q_2\}.
\end{aligned}
$$

Here $\beta$ is the Bockstein for $0\to\mathbb Z\xrightarrow{2}\mathbb Z\to\mathbb F_2\to0$.

## Details

### All degrees and finite ranks {.paragraph}

For $X=B\mathrm{Spin}$ or $B\mathrm{Spin}(n)$, every integral torsion class is killed by two. To compute the integral groups it therefore suffices to know the rational ranks and the action of $d=\mathrm{Sq}^1$ on $A=H^*(X;\mathbb F_2)$. We have

$$
\begin{aligned}
H^k(X;\mathbb Z)&\cong\mathbb Z^{b_k}\oplus(\mathbb Z/2)^{r_{k-1}},\\
b_k&=\dim_{\mathbb Q}H^k(X;\mathbb Q),\\
r_i&=\operatorname{rank}(d:A^i\to A^{i+1}),\qquad r_{-1}=0 .
\end{aligned}
$$ {.computation}

The rank $b_k$ is the number of [Pontryagin and Euler monomials](#reference/cohomology-bspin?at=bspin-rational-cohomology) in degree $k$. To compute $r_i$ we use the Leibniz rule with $d w_{2j}=w_{2j+1}$ and $d w_{2j+1}=0$. In rank $n\ge3$ the [spin generator](#reference/cohomology-bspin?at=bspin-finite-mod-two-cohomology) also satisfies $d z=0$. In rank one $d(t)=t^2$, while in rank two the degree-two generator lifts integrally and hence has zero differential.

A mod $2$ class lifts integrally if and only if it lies in $\ker d$. On the torsion ideal, reduction is injective with image $\operatorname{im}d$. In particular, to multiply a torsion class by an integral class $a$, we can multiply its reduction by $\rho_2 a$ in $A$. For products of arbitrary classes see the [integral ring](#reference/cohomology-bspin?at=bspin-integral-ring).

### Explanation {.explanation}

By Kono’s theorem, twice every torsion class vanishes in finite rank, and hence also stably since cohomology stabilizes in each degree. Thus the entire torsion subgroup is the image of $\beta$. Reduction is injective on this subgroup, since a torsion class divisible by two would be twice another torsion class and hence zero. It follows that $d=\rho_2\beta$ has the same kernel as $\beta$, namely the classes that lift integrally. In particular $d z=0$ because the spin representation is oriented and $z$ lifts to its Euler class.

Through degree eight the only nonzero differential on the stable monomial basis is $d w_6=w_7$. The formulas for $\lambda$ and $q_2$ show that the indicated classes in degrees four and eight give bases both after inverting two and after reduction mod $2$, hence also over $\mathbb Z$.

### Example. A degree-six class with no integral lift

Although $w_4$ lifts to $\lambda$, the class $w_6=\mathrm{Sq}^2 w_4$ has Bockstein $\beta w_6\ne0$. This accounts for the first integral torsion on $B\mathrm{Spin}$, in degree seven in cohomology and [degree six in homology](#reference/homology-bspin?at=bspin-integral-homology).

## Sources

- [D. S. Freed and M. J. Hopkins · Consistency of M-theory on nonorientable manifolds (2021)](https://arxiv.org/pdf/1908.09916) — §4.3 after (4.21) and Proposition 4.28. The class called $p$ there is $q_2$ here.
- [B. Totaro · The torsion index of the spin groups (2005)](https://www.math.ucla.edu/~totaro/papers/public_html/spin.pdf#page=6) — end of §1 after Corollary 1.4, reporting Kono’s exponent theorem. The rank and reduction formulas follow by the Bockstein argument.
