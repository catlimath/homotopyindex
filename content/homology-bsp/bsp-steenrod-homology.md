---
kind: Homology
objects:
  - bsp
  - hf
index:
  - dual Steenrod operations
names:
  - dual Steenrod squares on BSp
  - dual reduced powers on BSp
title: Dual Steenrod operations on the homology of $B\mathrm{Sp}$
---

# Dual Steenrod operations

## Result

In the mod-$p$ homology of $B\mathrm{Sp}$ or $B\mathrm{Sp}(n)$, write $a_j$ for the image of the class dual to $(-c_2)^j$ on $\mathbb{HP}^\infty$. The right action $\theta_*z=z\cdot\theta$ satisfies $\langle \alpha,\theta_*z\rangle=\langle\theta\alpha,z\rangle$. For $r\ge 0$ the dual Steenrod squares and reduced powers act by

$$
\begin{aligned}
\mathrm{Sq}^{4r}_* a_j&=\binom{j-r}{r}a_{j-r}
&& (p=2),\\
P^r_* a_j&=\binom{2j-r(p-1)}{r}a_{j-r(p-1)/2}
&& (p\text{ odd}).
\end{aligned}
$$ {.primary}

We take a term to be zero if the subscript on $a$ is negative. All other squares and all Bocksteins vanish. For products of the $a_j$, the Cartan formula applies in the stable ring and restricts to the [finite-rank subcoalgebras](#reference/homology-bsp?at=bsp-general-homology).

## Details

### Explanation {.explanation}

By naturality it suffices to compute on $\mathbb{HP}^\infty$, where we write $v=-c_2$. The coefficient of $a_k$ in the total dual operation on $a_j$ is the coefficient of $v^j$ in the [total operation](#reference/cohomology-bsp?at=bsp-steenrod-cohomology) on $v^k$. At $p=2$ the term in $v^k(1+v)^k$ corresponding to $\mathrm{Sq}^{4r}$ is $\binom{k}{r}v^{k+r}$. At odd primes the term in $v^k(1+v^{(p-1)/2})^{2k}$ corresponding to $P^r$ is $\binom{2k}{r}v^{k+r(p-1)/2}$. In each case we obtain the formula by setting the exponent equal to $j$ and solving for $k$.

### Example. Degree eight

At $p=2$ we have $\mathrm{Sq}^{4}_*a_2=a_1$, whereas $\mathrm{Sq}^{4}_*(a_1^2)=0$ by the Cartan formula. At $p=3$ the first reduced power gives $P^1_*a_2=2a_1$.

## Sources

- [Bruner, Catanzaro, and May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=52) — Chapter IV, Lemma 4.1, p. 52. The formulas here follow by dualizing the action on powers of $v=x^2$ after restriction to $BU(1)$.
- [Strickland · Bott Periodicity and Hopf Rings (1992)](https://strickland1.org/research/thesis.pdf#page=27) — Equations (2.8.1) and (2.8.4), p. 27, for the mod-$2$ action with $d=4$.
