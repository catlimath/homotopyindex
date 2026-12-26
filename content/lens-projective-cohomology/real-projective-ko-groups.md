---
kind: Cohomology
objects:
  - real-projective
  - ko-periodic
  - ku-periodic
aliases:
  - Real $K$-cohomology groups of $\mathbb{RP}^m$ in all degrees
  - KO groups of finite real projective spaces in all degrees
  - KO^j(RP^m)
  - reduced real K-theory of finite real projective space
  - $\mathrm{KO}$-cohomology of $\mathbb{RP}^m$ in degree zero
  - Real $K$-theory in degree zero of $\mathbb{RP}^m$
  - KO of RP^n
  - real K-theory of real projective spaces
  - order of the canonical real line bundle in KO
  - Adams phi function
  - KO^0(RP^4)
  - KO^0(RP^8)
  - $\mathrm{KO}$-cohomology groups of $\mathbb{RP}^m$ in all degrees
  - $\mathrm{KO}$-cohomology groups of $\mathbb{RP}^n$ in all degrees
  - $\mathrm{KU}$-cohomology of finite real projective spaces
  - Complex $K$-theory of finite real projective spaces
  - KU of RP^n
  - K theory of even-dimensional real projective space
  - K theory of odd-dimensional real projective space
  - KU^0(RP^6)
  - KU^1(RP^7)
related:
  - ko-b-elementary-two
  - ku-ko-coefficients
  - lens-oriented-cohomology
  - lens-oriented-homology
names:
  - KO-cohomology of finite real projective space
  - Order of the reduced tautological line in KO^0(RP^n)
  - Complex K-theory of finite real projective space
  - KU^*(RP^n)
  - KO^0 of real projective space
  - KU^0 of real projective space
index:
  - term: tautological real line bundle
    principal: true
  - Bott periodicity
  - 2-primary torsion
  - skeletal filtration
title: $\mathrm{KO}^0$ and $\mathrm{KU}^0$ of $\mathbb{RP}^n$
---

# $\mathrm{KO}^0$ and $\mathrm{KU}^0$ of $\mathbb{RP}^n$

## Result

For the tautological real line $\gamma$ on $X=\mathbb{RP}^n$, put $y=[\gamma]-1$ and $u=1-[\gamma\otimes\mathbb C]$. Let $\phi(n)$ count the integers $1\le i\le n$ congruent to $0,1,2$, or $4$ modulo $8$. Then

$$
\begin{aligned}
\widetilde{\mathrm{KO}}^0(X)&\cong\mathbb Z/2^{\phi(n)}\{y\},&
y^2&=-2y,\\
\widetilde{\mathrm{KU}}^0(X)&\cong\mathbb Z/2^{\lfloor n/2\rfloor}\{u\},&
u^2&=2u.
\end{aligned}
$$ {.primary}

Complexification sends $y$ to $-u$. The least positive number of copies of $\gamma$ whose direct sum is stably trivial is $2^{\phi(n)}$. Thus the desuspended Thom spectrum $\Sigma^{-k} X^{k\gamma}$ depends only on $k$ modulo $2^{\phi(n)}$ (James periodicity).

## Details

### Explanation {.explanation}

Both product formulas follow from $\gamma^{\otimes 2}\cong 1$. For the complex order let $\ell=\gamma\otimes\mathbb C$. With Bott class $\beta\in\mathrm{KU}^{-2}$, take $z=c_1^{\mathrm{KU}}(\ell)=\beta^{-1}(1-[\ell^\vee])$. Since $\ell$ is self-dual, $u=\beta z$. In the [finite lens space calculation](#reference/lens-projective-cohomology?at=lens-oriented-cohomology) the truncation $u^{\lfloor n/2\rfloor+1}=0$ becomes $2^{\lfloor n/2\rfloor}u=0$.

Adams credits Bott and Shapiro with the calculation of the additive group $\widetilde{\mathrm{KO}}^0(X)$. A sum of $k$ copies of $\gamma$ is stably trivial exactly when $ky=0$. Adding such a stably trivial summand to a bundle suspends its Thom spectrum by the rank of the summand.

### Example. Four-dimensional real projective space

On $\mathbb{RP}^4$ the integers counted are $1,2,4$, so the real class has order eight. Its complexification has order four.

## Sources

- [Adams · Vector fields on spheres (1962)](https://www.math.ens.psl.eu/~benoist/refs/Adams.pdf#page=23) — §7, Theorems 7.3 and 7.4, pp. 622–626, with $m=0$.
- [Debray et al. · The Smith fiber sequence and invertible field theories (2024)](https://sanathdevalapurkar.github.io/files/anomaly-obstruction.pdf#page=27) — preprint, Example 6.24, pp. 27–28, for James periodicity.
