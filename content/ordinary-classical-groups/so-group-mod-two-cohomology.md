---
kind: Cohomology
objects:
  - so-group
  - hf
aliases:
  - H^*(SO(n); F_2)
  - H^*(SO(n); Z/2)
  - mod 2 cohomology of SO(n)
  - mod 2 cohomology of the rotation group
  - H^*(SO; F_2)
  - H^*(RP^3; F_2)
  - $H^*(SO(n);\mathbb F_2)$ · Truncated polynomial algebra
  - H^*(SO(n); F_2) · Truncated polynomial algebra
  - $H^*(SO(n);R)$ with $\tfrac12\in R$ · Exterior algebra
  - H^*(SO(n); Z[1/2]) · Exterior algebra
  - H^*(SO(n); Z[1/2])
  - H^*(SO(n); Q)
  - rational cohomology of SO(n)
  - cohomology of SO(n) away from 2
  - H^*(SO(n); F_p) for odd p
  - H^*(Spin(n); Q)
related:
  - bo-mod-two-cohomology
  - bo-away-two-cohomology
  - unitary-group-cohomology
family:
  space: so-group
  theory: hf
  variance: Cohomology
  primes:
    - 2
  degrees: all
names:
  - H^*(SO;F_2)
  - mod 2 cohomology of SO(n)
  - mod 2 Poincaré polynomial of SO(n)
  - Steenrod squares on the suspended Stiefel–Whitney classes of SO(n)
  - mod 2 homology Pontryagin ring of SO(n)
  - odd primary cohomology of SO(n)
  - name: cohomology of the special orthogonal group away from 2
    heading: After inverting $2$
  - name: cohomology of the spin group Spin(n) away from 2 via the double cover of SO(n)
    heading: After inverting $2$
index:
  - Steenrod squares
  - cohomology suspension
  - primitive elements
  - Poincaré series
  - Pontryagin class
  - Euler class
  - spin double cover
title: $SO(n)$ modulo $2$ and away from $2$
---

# $SO(n)$ modulo $2$ and away from $2$

## Result

For $n\ge 2$ and $1\le j<n$ let $u_j=\sigma w_{j+1}$ be the suspension of the Stiefel–Whitney class along $\Sigma SO(n)\to BSO(n)$. These classes are primitive of degree $j$, and with $u_j=0$ for $j\ge n$ we have

$$
\begin{aligned}
H^*(SO(n);\mathbb F_2)
 &\cong \mathbb F_2[u_1,\ldots,u_{n-1}]
 /(u_j^2-u_{2j}\mid 1\le j<n),\\
\mathrm{Sq}^r u_j&=\binom jr u_{j+r}.
\end{aligned}
$$ {.primary}

The squarefree monomials in $u_1,\ldots,u_{n-1}$ form a basis. Equivalently, the ring is a tensor product of truncated polynomial algebras, one for each odd $j<n$, with $u_j^{2^s}=0$ for the least $s$ such that $2^sj\ge n$.

## Details

### After inverting $2$ {.paragraph}

Over a commutative ring $A$ in which $2$ is invertible, the suspensions of the Pontryagin classes $p_i$ and, in even rank, the Euler class $e$ are primitive exterior generators.

$$
\begin{aligned}
H^*(SO(2m+1);A)&\cong\Lambda_A(\sigma p_i\mid 1\le i\le m),\\
H^*(SO(2m);A)&\cong\Lambda_A(\sigma p_i\mid 1\le i<m)
 \otimes_A\Lambda_A(\sigma e).
\end{aligned}
$$

Since $|\sigma p_i|=4i-1$ and $|\sigma e|=2m-1$, there are two independent generators $\sigma p_{m/2}$ and $\sigma e$ in degree $2m-1$ when $m$ is even.

### Stabilization {.paragraph}

Under $SO(n)\subset SO(n+1)$ each $u_j$ and $\sigma p_i$ restricts to the class of the same name when present, and to zero otherwise. In particular, although $p_m$ restricts from $BSO(2m+1)$ to $e^2$ on $BSO(2m)$, its suspension restricts to zero. The Euler class itself restricts to zero on $BSO(2m-1)$ since the bundle acquires a trivial summand, so $\sigma e$ also restricts to zero.

These restrictions stabilize in each degree. Thus for $SO=\operatorname{colim}_n SO(n)$ we have $H^*(SO;\mathbb F_2)=\mathbb F_2[u_1,u_3,u_5,\ldots]$ and $H^*(SO;A)=\Lambda_A(\sigma p_i\mid i\ge 1)$.

### Explanation {.explanation}

For $r\le j$ the Wu formula gives $\mathrm{Sq}^r w_{j+1}=\binom jr w_{j+1+r}$ modulo products of positive-degree classes. Applying cohomology suspension gives the formula for $\mathrm{Sq}^r u_j$, since suspension commutes with Steenrod squares and kills these products. Taking $r=j$ gives $u_j^2=u_{2j}$. Thus writing the exponents of the odd-indexed generators in binary converts their monomials into squarefree monomials in all the $u_j$.

### Example. $SO(3)$

Since $u_2=u_1^2$ and $u_4=0$, we recover $H^*(SO(3);\mathbb F_2)=\mathbb F_2[u_1]/(u_1^4)$ from the presentation, as expected from $SO(3)\cong\mathbb{RP}^3$. After inverting $2$ the exterior algebra has just one generator $\sigma p_1$ in degree three.

## Sources

- [R. R. Bruner, M. Catanzaro, and J. P. May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/CHAR/charclasses.pdf) — Corollary 5.5, Theorem 6.3, Corollary 6.6, Theorem 7.1, and Corollary 7.5 for the suspensions, Wu formula, and Hopf algebras.
- [M. Čadek, M. Mimura, and J. Vanžura · The cohomology rings of real Stiefel manifolds with integer coefficients (2003)](https://jasoncantarella.com/downloads/integral_homology.pdf) — Proposition 2.1 and Corollary 2.2 for the mod-2 operations and relations on $V_{n,n-1}=SO(n)$.
