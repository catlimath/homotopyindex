---
title: H^*(BO(n); Z) and H^*(BSO(n); Z) · Pontryagin lattice and order-2 torsion
kind: Cohomology
browse: homology
objects:
  - bo
  - bso
  - hz
aliases:
  - H^*(BO(n); Z)
  - H^*(BSO(n); Z)
  - H^*(BO; Z)
  - H^*(BSO; Z)
  - integral cohomology of BO(n)
  - integral cohomology of BSO(n)
  - torsion in H^*(BO(n); Z)
  - integral Pontryagin classes
  - integral Stiefel-Whitney classes
  - H^*(BSO(3); Z)
  - $H^*(BO(n);\mathbb Z)$ and $H^*(BSO(n);\mathbb Z)$ · Pontryagin lattice and order-2 torsion
  - generating function for torsion ranks in integral cohomology of BO(n) and BSO(n)
  - integral cohomology ring and torsion series of BSO(3)
related:
  - bo-bso-integral-homology
  - bo-mod-two-cohomology
  - bo-away-two-cohomology
  - so-group-integral-cohomology
  - bspin-integral-cohomology
names:
  - 2-torsion in the cohomology of orthogonal classifying spaces
  - integral cohomology of BO(n)
  - integral cohomology of BSO(n)
  - mod 2 reduction of Pontryagin and Euler classes of universal real bundles
  - integral Stiefel–Whitney classes as Bocksteins in H^*(BSO(n);Z)
index:
  - Bockstein homomorphism
  - Stiefel–Whitney class
  - Euler class
  - Pontryagin class
---

# Integral cohomology and the Bockstein

## Result

For $X=BO$, $BSO$, $BO(n)$, or $BSO(n)$, let $\beta$ be the integral Bockstein for multiplication by $2$ and $\rho$ reduction mod $2$. With $n\geq1$ and $m=\lfloor n/2\rfloor$, we have the additive decomposition

$$
\begin{gathered}
H^*(X;\mathbb Z)=A\oplus\operatorname{im}\beta,\\
A=\begin{cases}
\mathbb Z[p_1,p_2,\ldots] & X=BO,\ BSO,\\
\mathbb Z[p_1,\ldots,p_m] & X=BO(n),\ BSO(2m+1),\\
\mathbb Z[p_1,\ldots,p_{m-1},e_{2m}] & X=BSO(2m).
\end{cases}
\end{gathered}
$$ {.primary}

Here $A$ is a polynomial subring and $\operatorname{im}\beta$ is the torsion ideal. Every torsion class is killed by $2$ and determined by its reduction, which we can compute using [the derivation $\mathrm{Sq}^1$](#reference/orthogonal-classifying-spaces?at=bo-wu-formula) on $H^*(X;\mathbb F_2)$.

$$
\begin{aligned}
\rho\colon\operatorname{im}\beta&\xrightarrow{\ \cong\ }\operatorname{im}\mathrm{Sq}^1,\\
\beta x&\longmapsto \mathrm{Sq}^1 x,\\
\mathrm{Sq}^1w_i&=w_1w_i+(i-1)w_{i+1}.
\end{aligned}
$$ {.computation}

The last formula holds for $i\geq1$, with $w_1=0$ on oriented bundles and $w_i=0$ above the rank. A mod $2$ class on $X$ lifts integrally if and only if it lies in $\ker\mathrm{Sq}^1$.

Since any product with a torsion factor is again torsion, we can compute it by multiplying the reductions of its factors, using $\rho p_i=w_{2i}^2$ and $\rho e_n=w_n$. The [number of torsion summands](#reference/homology-bo?at=bo-bso-integral-homology) in each degree can also be found by counting monomials.

## Details

### Integral Stiefel–Whitney and Euler classes {.paragraph}

For $i\geq1$, the odd integral Stiefel–Whitney class $W_{2i+1}=\beta w_{2i}$ reduces to $w_{2i+1}+w_1w_{2i}$, hence to $w_{2i+1}$ on oriented bundles.

The Euler class $e_n$ of an oriented $n$-plane bundle has degree $n$. With the convention $p_i(\xi)=(-1)^ic_{2i}(\xi\otimes_{\mathbb R}\mathbb C)$ for the Pontryagin class in degree $4i$, we have

$$
e_{2m}^2=p_m,\qquad e_{2m+1}=\beta w_{2m}.
$$

In particular, $e_1=\beta w_0=0$ since $w_0=1$. Adding a trivial line preserves the Pontryagin classes and makes the Euler class zero. On torsion we can read off all pullbacks from the [mod $2$ restrictions](#reference/orthogonal-classifying-spaces?at=bo-mod-two-cohomology), since the Bockstein commutes with pullback.

### Whitney sum including torsion {.paragraph}

For real bundles $\xi$ and $\eta$ over the same base, $p_k(\xi\oplus\eta)$ differs from $\sum_{i+j=k}p_i(\xi)p_j(\eta)$ by a sum of products of odd Chern classes of the two complexifications.

$$
\begin{aligned}
r_{2i}(\xi)&=p_i(\xi),\qquad p_0=1,\\
r_{2i+1}(\xi)&=c_{2i+1}(\xi\otimes_{\mathbb R}\mathbb C)
              =\beta(w_{2i}(\xi)w_{2i+1}(\xi)),\\
p_k(\xi\oplus\eta)&=\sum_{a+b=2k}r_a(\xi)r_b(\eta).
\end{aligned}
$$

If $\xi$ and $\eta$ are oriented, then $e(\xi\oplus\eta)=e(\xi)e(\eta)$ for the direct sum orientation.

### Explanation {.explanation}

Brown’s computation gives the polynomial subring $A$ and shows that multiplication by $2$ kills all the torsion. In the coefficient sequence for multiplication by $2$ this means that $\operatorname{im}\beta$ is precisely the torsion subgroup and that $\rho$ is injective on it. In particular, the obstruction $\beta x$ to lifting $x$ vanishes if and only if $\rho\beta x=\mathrm{Sq}^1 x$ vanishes. The finite-rank computations stabilize in each degree.

To see why the odd Chern classes have the indicated form, consider the complexification of the universal real bundle. It is isomorphic to its conjugate, so $2c_{2i+1}=0$. Since $c_{2i+1}$ reduces to $w_{2i+1}^2=\mathrm{Sq}^1(w_{2i}w_{2i+1})$, injectivity on torsion gives $c_{2i+1}=\beta(w_{2i}w_{2i+1})$. The formula for an arbitrary bundle follows by pullback. In the Whitney sum formula for Chern classes the signs on products of two odd Chern classes are immaterial, as $2$ kills each such product.

### Example. Two real lines

Let $L$ and $M$ be the two tautological lines on $\mathbb{RP}^\infty\times\mathbb{RP}^\infty$, with $x=w_1(L)$ and $y=w_1(M)$. Since $p_1(L)=p_1(M)=0$, only the product of the first Chern classes contributes to $p_1(L\oplus M)=\beta(x)\beta(y)$. Its reduction $x^2y^2$ is nonzero.

### Example. $BSO(4)$

Here $\mathrm{Sq}^1w_2=w_3$ and $\mathrm{Sq}^1$ vanishes on $w_3$ and $w_4$, so its image is $w_3\mathbb F_2[w_2^2,w_3,w_4]$. Since $w_2^2$, $w_3$, and $w_4$ lift to $p_1$, $W_3=\beta w_2$, and $e_4$, respectively, we obtain

$$
H^*(BSO(4);\mathbb Z)=\mathbb Z[p_1,e_4,W_3]/(2W_3).
$$

In particular $W_3^2$ is nonzero, since it reduces to $w_3^2$.

## Sources

- [Brown · The cohomology of $BSO_n$ and $BO_n$ with integer coefficients (1982)](https://doi.org/10.1090/S0002-9939-1982-0652459-1) — Theorems 1.5–1.6, Lemmas 2.2 and 2.4, and the Whitney sum calculation on pp. 287–288. The description via $\operatorname{im}\mathrm{Sq}^1$ follows from Lemma 2.2.
- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — Corollary 15.8 and Problems 15-A–D, especially 15-D for odd Chern and Euler classes.
- [Albanese and Milivojević · Obstructions to almost complex structures following Massey (2026)](https://ems.press/content/serial-article-files/52039) — §1, p. 1, for the notation $W_{2i+1}=\beta w_{2i}$.
