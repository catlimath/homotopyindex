---
kind: Cohomology
objects:
  - so-group
  - hz
aliases:
  - H^*(SO(n); Z)
  - H_*(SO(n); Z)
  - integral cohomology of SO(n)
  - torsion in H^*(SO(n); Z)
  - H^*(SO(3); Z)
  - H^*(SO(5); Z)
  - H^*(SO; Z)
  - $H^*(SO(n);\mathbb Z)$ · Free part and order-2 torsion
  - H^*(SO(n); Z) · Free part and order-2 torsion
related:
  - so-group-mod-two-cohomology
  - bo-bso-integral-cohomology
family:
  space: so-group
  theory: hz
  variance: Cohomology
  primes: all
  degrees: all
names:
  - integral cohomology groups of SO(n)
  - torsion in the cohomology of the special orthogonal group
  - integral Bockstein and mod 2 reduction of torsion in cohomology of SO(n)
  - integral cohomology groups of SO(5) by degree
index:
  - integral Bockstein
  - Steenrod squares
  - Poincaré series
title: Integral cohomology of $SO(n)$
---

# Integral cohomology of $SO(n)$

## Result

For $n\ge 2$ every nonzero torsion class in $H^*(SO(n);\mathbb Z)$ has order two. Write $T$ for the torsion ideal and $\rho$ for reduction modulo $2$ into $A=H^*(SO(n);\mathbb F_2)$. With $|a_i|=4i-1$ and $|b|=n-1$, we have

$$
\begin{aligned}
H^*(SO(n);\mathbb Z)/T
 &\cong \Lambda_{\mathbb Z}(a_i\mid 1\le i<n/2)
 \otimes_{\mathbb Z}
 \begin{cases}
 \Lambda_{\mathbb Z}(b)& n\text{ even},\\
 \mathbb Z& n\text{ odd},
 \end{cases}\\
\rho\colon T&\xrightarrow{\ \cong\ }
\operatorname{im}(\mathrm{Sq}^1\colon A\to A).
\end{aligned}
$$ {.primary}

We can choose integral lifts of the exterior generators, denoted by the same letters, whose reductions in the [mod-2 generators](#reference/ordinary-classical-groups?at=so-group-mod-two-cohomology) $u_j=\sigma w_{j+1}$ are

$$
\rho a_i=u_{4i-1}+u_{2i-1}u_{2i},
\qquad \rho b=u_{n-1}\quad(n\text{ even}).
$$

Here $u_j=0$ for $j\ge n$.

## Details

### Integral products {.paragraph}

The ordered squarefree monomials in the lifts span an additive complement to $T$. For integral classes $x,y$, let $z$ be the linear combination of these monomials representing their product in the exterior quotient. Then $xy=z+t$, where $t$ is the unique torsion class satisfying

$$
\rho t=(\rho x)(\rho y)-\rho z.
$$

All the terms on the right can be computed using $u_j^2=u_{2j}$ in $A$, where $\mathrm{Sq}^1u_j=j u_{j+1}$.

### Explanation {.explanation}

The image of the integral Bockstein $\beta$ consists of all the classes killed by $2$, hence is precisely $T$. Since $\rho\beta=\mathrm{Sq}^1$, reduction maps $T$ onto the image of $\mathrm{Sq}^1$. Reduction is injective on $T$, since a nonzero torsion class divisible by $2$ would require a class of order four.

### Example. A nonzero odd square on $SO(5)$

The square of $a_1$ vanishes in the exterior quotient, but integrally it is a nonzero torsion class. Indeed, $\rho a_1=u_3+u_1u_2$, so

$$
\rho(a_1^2)=u_6+u_2u_4=u_2u_4=\mathrm{Sq}^1(u_1u_4)\ne 0.
$$

Thus $a_1^2=\beta(u_1u_4)$, where $\beta$ is the integral Bockstein. This also obstructs lifting $a_1$ to complex cobordism, since $\mathrm{Sq}^3(\rho a_1)=\rho(a_1^2)$ whereas all odd squares vanish on $H^*(\mathrm{MU};\mathbb F_2)$, which is concentrated in even degrees.

## Sources

- [M. Čadek, M. Mimura, and J. Vanžura · The cohomology rings of real Stiefel manifolds with integer coefficients (2003)](https://jasoncantarella.com/downloads/integral_homology.pdf) — Theorem 2.3, Appendix 2.4, and Theorem 2.9 with $k=n-1$. The product rule follows from these results.
- [E. Kaspersen and G. Quick · On the cokernel of the Thom morphism for compact Lie groups (2023)](https://arxiv.org/pdf/2306.16874) — §3.1.1 and Proposition 3.1 for the degree-three obstruction.
