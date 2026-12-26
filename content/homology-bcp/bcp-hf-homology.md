---
title: 'H_*(BC_{p^r};\mathbb F_p)'
display: '$H_*(BC_{p^r};\mathbb F_p)$'
kind: Homology
objects: [bcp, e-bcp, hf]
aliases:
  - 'mod p homology of BCp'
  - 'H_*(BC_p;F_p)'
  - 'Mod-p Pontryagin algebra of BCp'
  - 'mod p homology BCp multiplication'
  - 'Pontryagin ring BCp divided power algebra'
  - 'Pontryagin algebra of RP infinity'
family: {space: bcp, theory: hf, variance: Homology, primes: all, degrees: all}
names:
  - mod 2 homology of BC_4
  - 'H_*(BC_p;\mathbb F_p)'
  - 'Mod-$p$ homology $H_*(BC_p;\mathbb F_p)$ and its Pontryagin product'
  - 'mod p homology of BC_p'
  - 'mod p homology of BC_{p^r}'
  - mod 2 homology of BC2 and its Pontryagin ring
  - mod p homology of the cyclic group C_p
index:
  - term: divided power algebra
    principal: true
  - primitive elements
  - periodic resolution
---

# Mod-$p$ homology $H_*(BC_{p^r};\mathbb F_p)$ and its Pontryagin product

## Answer

For every $i\ge0$, $H_i(BC_{p^r};\mathbb F_p)\cong\mathbb F_p$.

## Result

For every $i\ge0$, $H_i(BC_{p^r};\mathbb F_p)\cong\mathbb F_p$. With the Pontryagin product induced by addition on $C_{p^r}$, we have
$$\begin{gathered}
H_*(BC_{p^r};\mathbb F_p)\cong
\begin{cases}
\Lambda(e)\otimes\Gamma(b)&p^r>2,\\
\Gamma(e)&p^r=2,
\end{cases}\\
|e|=1,\qquad |b|=2.
\end{gathered}$$ {.primary}

Here $\Gamma(x)$ denotes the divided power algebra over $\mathbb F_p$ on $x=b$ for $p^r>2$ and $x=e$ for $p^r=2$. Its basis consists of the divided powers $\gamma_i(x)$ for $i\ge0$, with $\gamma_0(x)=1$, $\gamma_1(x)=x$ and
$$\gamma_i(x)\gamma_j(x)=\binom{i+j}{i}\gamma_{i+j}(x),\qquad |\gamma_i(x)|=i|x|.$$

The divided powers of index $p^k$ give the presentation
$$\Gamma(x)\cong\bigotimes_{k\ge0}\mathbb F_p[y_k]/(y_k^p),\qquad y_k=\gamma_{p^k}(x).$$

Let $s\in H^1(BC_{p^r};\mathbb F_p)$ be reduction modulo $p$ and let $z=c_1(L)\bmod p$ for a faithful character line $L$. Writing $(-)^\vee$ for the basis dual to the [cup monomials](#reference/cohomology-bcp?at=bcp-hf-cohomology), we take
$$\begin{aligned}
\gamma_i(b)&=(z^i)^\vee && (p^r>2),\\
e\gamma_i(b)&=(sz^i)^\vee && (p^r>2),\\
\gamma_i(e)&=(s^i)^\vee && (p^r=2).
\end{aligned}$$

The diagonal $\Delta\colon BC_{p^r}\to BC_{p^r}\times BC_{p^r}$ induces the coproduct
$$\begin{aligned}
\Delta_*\gamma_k(x)&=\sum_{i+j=k}\gamma_i(x)\otimes\gamma_j(x),\\
\Delta_*e&=e\otimes1+1\otimes e.
\end{aligned}$$

## Details

### Why the cohomology calculation gives this product {.explanation}

Addition on $C_{p^r}$ pulls $s$ back to $s\otimes1+1\otimes s$. The pullback of $L$ is the tensor product of its two pullbacks along the projections, so $z$ is also primitive. Expanding powers by the binomial theorem and dualizing gives the divided power multiplication. The coproduct is dual to cup product and preserves Pontryagin products.

In the product of two divided powers, the binomial coefficient is nonzero modulo $p$ exactly when adding the indices in base $p$ involves no carries. Indeed, for $m=\sum_k m_k p^k$ we have
$$(1+X)^m=\prod_k(1+X^{p^k})^{m_k}\quad\text{in }\mathbb F_p[X].$$
Thus $y_k^p=0$ and each monomial $\prod_k y_k^{m_k}$ with $0\le m_k<p$ is a nonzero multiple of $\gamma_m(x)$.

## Sources

- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — §6.2, Calculation 6.2.1 and Theorem 6.2.2: the periodic resolution of a cyclic group.
- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the discussion on p. 5: the cyclic-group cup-product rings and the Bockstein. The Pontryagin product here follows by pulling back along addition and dualizing.
