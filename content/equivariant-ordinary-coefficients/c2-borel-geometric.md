---
kind: Coefficients
objects:
  - c2-bredon
names:
  - Borel cohomology of a point for C2
  - name: homotopy groups of geometric fixed points of C2-equivariant HZ
    heading: Geometric fixed points
  - name: geometric fixed points of equivariant H F2 for C2
    heading: Geometric fixed points
title: Borel cohomology and geometric fixed points
---

# Borel cohomology and geometric fixed points

## Result

Let $\sigma$ be the sign representation and $\rho=a_\sigma$ its Euler class. Pullback along $EC_2\to *$ inverts the orientation $x=u_{2\sigma}$ with integral coefficients and $\tau=u_\sigma$ with mod-two coefficients, giving

$$
\begin{aligned}
H^{*,*}_{C_2}(EC_2;\underline{\mathbb Z})
&\cong \mathbb Z[\rho,x^{\pm1}]/(2\rho),\\
H^{*,*}_{C_2}(EC_2;\underline{\mathbb F}_2)
&\cong \mathbb F_2[\rho,\tau^{\pm1}].
\end{aligned}
$$ {.primary}

Here $|\rho|=(1,1)$, $|x|=(0,2)$, and $|\tau|=(0,1)$, where $(p,q)$ denotes cohomological degree $(p-q)+q\sigma$. In weight zero we recover the ordinary cohomology of $BC_2$, with integral generator $\rho^2/x$ in degree two and mod-two generator $\rho/\tau$ in degree one.

The [integral class](#reference/equivariant-ordinary-coefficients?at=c2-integral-coefficients) $2/x^n$ pulls back to $2x^{-n}$ for $n\ge1$, while the classes with numerator $\mu$ and all classes in the [mod-two negative cone](#reference/equivariant-ordinary-coefficients?at=c2-mod-two-coefficients) pull back to zero.

## Details

### Geometric fixed points {.paragraph}

For the geometric fixed points we invert $\rho$ and take the integer-graded homotopy groups, obtaining

$$
\begin{aligned}
\pi_*\Phi^{C_2}H\underline{\mathbb Z}
&\cong \mathbb F_2[x/\rho^2],& |x/\rho^2|&=2,\\
\pi_*\Phi^{C_2}H\underline{\mathbb F}_2
&\cong \mathbb F_2[\tau/\rho],& |\tau/\rho|&=1.
\end{aligned}
$$ {.computation}

Reduction sends the integral generator to $(\tau/\rho)^2$.

### Explanation {.explanation}

In bidegree $(p,q)$, Borel cohomology is the group cohomology of $C_2$ in degree $p$, where the generator acts on the coefficients by $(-1)^q$. Thus the usual periodic resolution for $C_2$ gives the groups in each weight. Multiplication by the orientation identifies weights differing by two integrally and by one mod two. Together with the Euler class of the sign line, this gives the ring presentations and the maps from the cohomology of a point.

For geometric fixed points, smashing with $\widetilde EC_2\simeq S^{\infty\sigma}$ inverts $\rho$. Since every class of negative weight is $\rho$-torsion, as is $2$ integrally, we obtain $\mathbb F_2[\rho^{\pm1},x]$ and $\mathbb F_2[\rho^{\pm1},\tau]$. In weight zero the generators $x/\rho^2$ and $\tau/\rho$ have cohomological degrees $-2$ and $-1$, hence homotopy degrees $2$ and $1$, respectively.

## Sources

- [Dugger · An Atiyah–Hirzebruch spectral sequence for $KR$-theory (2003)](https://arxiv.org/pdf/math/0304099#page=25) — Proposition 7.4 and Appendix B.2 for the integral Borel comparison.
- [Behrens and Wilson · A $C_2$-equivariant analog of Mahowald’s Thom spectrum theorem (2018)](https://arxiv.org/pdf/1707.02582v3#page=4) — §2, pp. 3–4, especially (2.5), for the mod-two localizations.
- [Hill, Hopkins, and Ravenel · On the non-existence of elements of Kervaire invariant one (2015)](https://arxiv.org/pdf/0908.3724#page=42) — Examples 3.15–3.17 and Proposition 3.18 for the integral geometric fixed points. The reduction formula follows from $r(x)=\tau^2$.
