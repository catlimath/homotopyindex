---
title: The 3-local Weierstrass Hopf algebroid reduced to Z_(3)[a_2, a_4] with r^3 + a_2 r^2 + a_4 r = 0
kind: Cooperations
objects:
  - tmf-connective
aliases:
  - 3-local elliptic curve Hopf algebroid
  - Weierstrass Hopf algebroid at p = 3
  - Z_(3)[a2,a4] Hopf algebroid
  - elliptic spectral sequence at 3
  - cohomology of F_3[r]/(r^3)
related: [weierstrass-hopf-algebroid, tmf-alpha-beta-three, g24-homotopy-three]
names:
  - 3-local elliptic Hopf algebroid in a2 and a4
  - reduced Weierstrass Hopf algebroid at 3
  - name: beta and the a2-adic Bockstein at 3
    heading: Example. The class $\beta$ and the $a_2$-adic Bockstein
index:
  - change-of-rings theorem
  - invariant ideal
  - Massey product
  - Weierstrass equation
---

# A rank-three presentation for $\mathrm{tmf}$ at $p=3$

## Result

At $p=3$, the equations $y^2=x^3+a_2x^2+a_4x$ and translations $x\mapsto x+r$ give a smaller presentation of the [Weierstrass Hopf algebroid](#reference/weierstrass-hopf-algebroids?at=weierstrass-hopf-algebroid) up to equivalence.
$$
\begin{aligned}
A&=\mathbb Z_{(3)}[a_2,a_4],\\
\Gamma&=A[r]/(r^3+a_2r^2+a_4r),\\
|a_2|&=|r|=4,\qquad |a_4|=8.
\end{aligned}
$$ {.primary}
The left unit is inclusion, and $\Gamma$ is free over $A$ on $1,r,r^2$. The right unit and coproduct are
$$
\begin{aligned}
\eta_R(a_2)&=a_2+3r,\\
\eta_R(a_4)&=a_4+2a_2r+3r^2,\\
\psi(r)&=r\otimes1+1\otimes r.
\end{aligned}
$$ {.computation}
The counit sets $r=0$, and inversion exchanges the units and sends $r$ to $-r$.

## Details

### Explanation {.explanation}

Completing the square eliminates $a_1$ and $a_3$. Strict changes between such equations have $s=t=0$.

As in the [quadratic calculation for $\mathrm{ko}$](#reference/weierstrass-hopf-algebroids?at=bo-quadratic-hopf-algebroid), adjoining a root and translating it to zero eliminates the constant term. Here the monic cubic gives a faithfully flat extension of rank three. Further translations preserve $a_6=0$ precisely when $r^3+a_2r^2+a_4r=0$.

### Example. A class of order three

Since $\eta_R(a_2)=a_2+3r$, the reduction of $a_2$ modulo $3$ is invariant and its Bockstein is
$$
\alpha=\left[\frac{\eta_R(a_2)-a_2}{3}\right]
      =[r]\in E_2^{1,4}.
$$
Here $r$ is primitive and the only boundaries in internal degree four are multiples of $3r$, so $\alpha$ has order three. Up to sign it detects the image of $\alpha_1\in\pi_3\mathbb S_{(3)}$.

### Example. The class $\beta$ and the $a_2$-adic Bockstein

Since $r$ is primitive, the reduced coproduct of $r^2$ is $2r\otimes r$. Thus $\alpha^2=0$, and the triple Massey product gives
$$
\beta=\pm\langle\alpha,\alpha,\alpha\rangle\in E_2^{2,12}.
$$

Modulo $I=(3,a_2)$, the coefficient $a_4$ is invariant. The relation becomes $r^3=-a_4r$, but the coproduct on $1,r,r^2$ is independent of $a_4$. The quotient Hopf algebroid has cohomology
$$
H^{*,*}(A/I,\Gamma/I)
=\mathbb F_3[a_4,\bar\beta]\otimes\Lambda(\bar\alpha),
$$
where the bars indicate reduction modulo $I$. Setting $a_4=0$ gives the cuspidal case $r^3=0$. Modulo $3$ alone, $\eta_R(a_4)-a_4=2a_2r$, so the $a_2$-adic Bockstein spectral sequence starts with $d_1(a_4)=2a_2\bar\alpha$.

### Example. The discriminant

Setting $a_1=a_3=a_6=0$ in the Weierstrass formula gives
$$
\Delta=16a_4^2(a_2^2-4a_4).
$$
Although $\Delta$ is invariant, its class in filtration zero supports the Adams–Novikov differential $d_5(\Delta)=\pm\alpha\beta^2$, where $\beta$ detects the image of $\beta_1$.

## Sources

- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://arxiv.org/pdf/math/0311328#page=8) — Lemma 4.1, (5.1) and the two Bockstein calculations following it in §5, and (6.1). The discriminant formula is the specialization of §3
- [Mathew · The homology of tmf (preprint, 2015)](https://arxiv.org/pdf/1305.6100#page=17) — §4.6, Proposition 4.11
