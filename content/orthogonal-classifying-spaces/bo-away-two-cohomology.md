---
title: H^*(BO(n); Z[1/2]) · Pontryagin classes
kind: Cohomology
browse: homology
objects:
  - bo
  - bso
aliases:
  - H^*(BO(n); Z[1/2])
  - H^*(BO(n); Q)
  - rational cohomology of BO(n)
  - H^*(BO; Q)
  - cohomology of BO away from 2
  - H^*(BO(n); F_p) for odd p
  - $H^*(BO(n);R)$ with $\tfrac12\in R$ · Pontryagin classes
  - H^*(BSO(n); Z[1/2])
  - H^*(BSO(n); Q)
  - rational cohomology of BSO(n)
  - H^*(BSO; Q)
  - Euler class squared is top Pontryagin class
  - H^*(BSO(n); F_p) for odd p
  - $H^*(BSO(n);R)$ with $\tfrac12\in R$ · Pontryagin and Euler classes
  - H^*(BSO(n); Z[1/2]) · Pontryagin and Euler classes
related: [bo-away-two-homology, bo-mod-two-cohomology, bspin-rational-cohomology, so-group-mod-two-cohomology]
names:
  - Pontryagin classes on BO with 2 inverted
  - cohomology of BO(n) away from 2
  - restriction of Pontryagin classes to the maximal torus in SO(n) with 2 inverted
  - Whitney sum formula for Pontryagin classes in H^*(BO;Z[1/2])
  - Euler class in the cohomology of BSO(2m)
  - cohomology of BSO(n) away from 2
  - restriction of the Euler class to the maximal torus of SO(2m) away from 2
  - image of stable Pontryagin classes in cohomology of BSO(2m) away from 2
  - Euler class under Whitney sum of oriented even-dimensional real bundles
index:
  - Whitney sum
  - complexification
  - maximal torus
  - Euler class
  - term: Euler class
    principal: true
---

# Pontryagin and Euler classes away from $2$

## Result

For any commutative $\mathbb Z[1/2]$-algebra $R$ (for instance $\mathbb Q$ or $\mathbb F_p$ for $p$ odd) and $n\geq1$, we have

$$
\begin{aligned}
H^*(BO;R)&\cong H^*(BSO;R)=R[p_1,p_2,\ldots],\\
H^*(BO(n);R)&=R[p_1,\ldots,p_{\lfloor n/2\rfloor}],\\
H^*(BSO(2m+1);R)&=R[p_1,\ldots,p_m],\\
H^*(BSO(2m);R)&=R[p_1,\ldots,p_{m-1},e_{2m}],\qquad p_m=e_{2m}^2 .
\end{aligned}
$$ {.primary}

We use the convention $p_i(\xi)=(-1)^ic_{2i}(\xi\otimes_{\mathbb R}\mathbb C)$ for the Pontryagin class in degree $4i$. The Euler class $e_n$ of the universal oriented $n$-plane bundle lies in degree $n$ and vanishes for odd $n$ over $R$.

## Details

### Orientation, stabilization, and Whitney sum {.paragraph}

Forgetting orientation and adding a trivial line both preserve the $p_i$, with $p_i=0$ in ranks below $2i$. Since $p_m=e_{2m}^2$ on $BSO(2m)$, restriction from either $BO(2m)$ or $BSO(2m+1)$ has image $R[p_1,\ldots,p_{m-1},e_{2m}^2]$. The Euler class pulls back to zero upon adding a trivial line.

With $p_0=1$, the pullback of $p_k$ under block sum is $\sum_{i+j=k}p_i\otimes p_j$. For oriented bundles of ranks $a$ and $b$, the pullback of $e_{a+b}$ is $e_a\otimes e_b$. The [integral sum formula](#reference/orthogonal-classifying-spaces?at=bo-bso-integral-cohomology) for $p_k$ also involves torsion classes.

### Splitting into oriented planes {.paragraph}

In both $BO(n)$ and $BSO(n)$ a class is determined by its restriction to a sum of $m=\lfloor n/2\rfloor$ oriented planes, with a trivial line added if $n$ is odd. Regard each plane as a complex line and write $t_j$ for its Euler class, the first Chern class on the $j$th factor of $(\mathbb{CP}^\infty)^m$. Then

$$
\begin{aligned}
\sum_{i=0}^m p_i u^i &\longmapsto \prod_{j=1}^m (1+t_j^2u),\\
e_{2m} &\longmapsto t_1\cdots t_m\qquad\text{in oriented rank }2m .
\end{aligned}
$$

### Reduced powers {.paragraph}

At an odd prime $p$, the total reduced power $\sum_{r\geq0}\mathcal P^r z^r$ on mod $p$ cohomology is given in these coordinates by substituting $t_j+t_j^p z$ for each $t_j$. The mod $p$ Bockstein vanishes.

### Explanation {.explanation}

The complexification of the $j$th plane is the sum of a line and its conjugate, with total Chern class $(1+t_j)(1-t_j)=1-t_j^2$. Thus $p_i$ restricts to the $i$th elementary symmetric polynomial in the $t_j^2$. These polynomials are algebraically independent, so restriction is injective on the Pontryagin subring.

In oriented even rank, since $e_{2m}^2=p_m$, every class has a unique expression $f(p)+e_{2m}g(p)$ with $p=(p_1,\ldots,p_m)$. The monomials in the restriction of $f(p)$ have only even exponents, while those in the restriction of $e_{2m}g(p)$ have only odd exponents. Hence the two summands cannot cancel, and restriction is still injective. We can therefore compute reduced powers on the planes, where the substitution follows from the Cartan formula and $\mathcal P^1 t_j=t_j^p$.

### Example. $\mathcal P^1p_1$ in rank $4$ at $p=3$

In $H^*(BSO(4);\mathbb F_3)$, $p_1$ restricts to $t_1^2+t_2^2$, so $\mathcal P^1p_1$ restricts to $2(t_1^4+t_2^4)$. Writing this in terms of the Pontryagin classes gives

$$
\mathcal P^1p_1=2(p_1^2-2p_2)=-p_1^2-e_4^2.
$$

## Sources

- [Miller · Algebraic Topology II (2020)](https://ocw.mit.edu/courses/18-906-algebraic-topology-ii-spring-2020/e8a061a73ca1a451df8809c7a7fbc846_MIT18_906S20_notes.pdf) — Lecture 36, Definition 36.3 through Theorem 36.5 and the computation of $H^*(BO(n);R)$ following it.
- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — Theorem 15.3, Lemma 15.4, Corollary 15.8, and Theorem 15.9.
- [Kishimoto and Tsutaya · Samelson products in $p$-regular $SO(2n)$ and its homotopy normality (2015)](https://arxiv.org/pdf/1405.0337) — proofs of Lemmas 3.1–3.2 for torus restriction and $\mathcal P^1$. The total power rule follows by Cartan.
