---
kind: Homology
objects:
  - bspin
  - hz
index:
  - Bockstein
  - Pontryagin product
names:
  - integral homology of BSpin
  - integral homology of BSpin(n)
  - torsion in spin homology
title: Integral homology of $B\mathrm{Spin}$ and $B\mathrm{Spin}(n)$
---

# Integral homology and the stable product

## Result

For $X=B\mathrm{Spin}$ or $B\mathrm{Spin}(n)$, let $m_d=\dim_{\mathbb F_2}H_d(X;\mathbb F_2)$ and $b_d=\dim_{\mathbb Q}H_d(X;\mathbb Q)$. Then the number $t_d$ of $\mathbb Z/2$ summands in integral homology can be computed recursively from the mod $2$ and rational dimensions.

$$
\begin{aligned}
H_d(X;\mathbb Z)&\cong\mathbb Z^{b_d}\oplus(\mathbb Z/2)^{t_d},\\
t_d&=m_d-b_d-t_{d-1},\qquad t_{-1}=0 .
\end{aligned}
$$ {.primary}

We can read off $m_d$ from the [stable polynomial algebra](#reference/homology-bspin?at=bspin-mod-two-homology) or the [finite-rank series](#reference/homology-bspin?at=bspin-finite-homology), and compute $b_d$ by counting [Pontryagin and Euler monomials](#reference/homology-bspin?at=bspin-rational-homology) of degree $d$. Alternatively, to find the torsion in a single degree we can use

$$
t_d=\operatorname{rank}\big(\mathrm{Sq}^1:H^d(X;\mathbb F_2)\to H^{d+1}(X;\mathbb F_2)\big).
$$

The same number $t_d$ counts the $\mathbb Z/2$ summands in $H^{d+1}(X;\mathbb Z)$.

## Details

### Explanation {.explanation}

By the universal coefficient theorem the torsion in $H_d(X;\mathbb Z)$ has the same elementary divisors as the torsion in $H^{d+1}(X;\mathbb Z)$, all equal to two by Kono’s theorem. Applying universal coefficients again in mod $2$ homology gives $m_d=b_d+t_d+t_{d-1}$, where $b_d+t_d$ is the dimension of the tensor product term and $t_{d-1}$ that of the Tor term.

For the second formula, the integral cohomology Bockstein maps onto all the torsion in degree $d+1$. Since reduction is injective on this subgroup, composing the Bockstein with reduction gives an operation of the same rank, namely $\mathrm{Sq}^1$.

### Example. The first stable groups

For $B\mathrm{Spin}$ in degrees $4,6,7,8$ the mod $2$ dimensions are $1,1,1,2$ and the rational ranks are $1,0,0,2$. Since $\mathrm{Sq}^1 w_6=w_7$, we obtain

$$
H_4=\mathbb Z,\qquad H_6=\mathbb Z/2,\qquad
H_7=0,\qquad H_8=\mathbb Z^2 ,
$$

with $H_1=H_2=H_3=H_5=0$. The mod $2$ class in degree seven comes from the Tor term for $H_6$.

### Detection of products on $B\mathrm{Spin}$ {.paragraph}

For $X=B\mathrm{Spin}$, forgetting the spin structure embeds $H_*(B\mathrm{Spin};\mathbb Z)$ as a subring of $H_*(B\mathrm{SO};\mathbb Z)$. We can also compute integral products from the rational and mod $2$ products, since rationalization and reduction together give a ring injection

$$
H_*(X;\mathbb Z)
 \hookrightarrow H_*(X;\mathbb Q)\times H_*(X;\mathbb F_2).
$$ {.computation}

Since both target rings are polynomial over fields, the integral homology ring is reduced. On the torsion ideal, reduction mod $2$ is injective with image $\operatorname{im}\mathrm{Sq}^1_*$, where $\mathrm{Sq}^1_*$ is dual to $\mathrm{Sq}^1$. Thus if either factor is torsion, the mod $2$ product alone determines the integral product.

A homogeneous pair $(q,u)$ comes from an integral homology class if and only if for every [integral cohomology class](#reference/cohomology-bspin?at=bspin-integral-ring) $a$ of the same degree we have

$$
\langle a_{\mathbb Q},q\rangle\in\mathbb Z,\qquad
\langle a_{\mathbb Q},q\rangle\bmod 2=\langle \rho_2 a,u\rangle .
$$

### Explanation {.explanation}

The displayed map is injective because reduction is injective on the torsion subgroup, which is the kernel of rationalization. Since forgetting the spin structure is injective in rational and mod $2$ homology, it follows that it is also injective integrally.

The two conditions on $(q,u)$ are necessary by naturality of the Kronecker pairing. Conversely, the integral pairing is perfect on free quotients in each degree, so the first condition gives an integral lift of $q$. By the second condition its reduction differs from $u$ by a class annihilating all reductions of integral cohomology, that is, all of $\ker\mathrm{Sq}^1$.

The annihilator of $\ker\mathrm{Sq}^1$ is $\operatorname{im}\mathrm{Sq}^1_*$. Since $\mathrm{Sq}^1_*$ is the reduction of the integral homology Bockstein, this image consists precisely of the reductions of torsion classes. We can therefore add a torsion class to our lift of $q$ so that its reduction is $u$.

### Example. Squaring the first torsion class

The generator of $H_6(B\mathrm{Spin};\mathbb Z)$ reduces to $w_6^\vee$. By the Whitney sum formula $(w_6^\vee)^2=w_{12}^\vee$, so the integral square is nonzero in degree twelve. In fact all its positive powers are nonzero, since the integral ring is reduced.

## Sources

- [B. Totaro · The torsion index of the spin groups (2005)](https://www.math.ucla.edu/~totaro/papers/public_html/spin.pdf#page=6) — end of §1 after Corollary 1.4, Kono’s exponent theorem. The degree counts follow by universal coefficients.
- [A. Mathew, N. Naumann, and J. Noel · On a nilpotence conjecture of J. P. May (2015)](https://arxiv.org/pdf/1403.2023) — Figure 4.9 and Lemma 4.10 with its proof, identifying the Thom homology rings with classifying-space homology. The pairing criterion follows by integral duality.
