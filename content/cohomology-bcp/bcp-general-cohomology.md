---
title: 'E^*(BC_{p^r})'
display: '$E^*(BC_{p^r})$'
kind: Cohomology
objects: [bcp, cochains-bcp, mu]
aliases:
  - 'E^*(BC_p)'
  - 'E^BCp'
  - 'cochains on BCp'
  - 'MU^*(BC_p)'
  - 'MU cohomology of BCp'
  - 'complex cobordism of BCp'
related: [en-cyclic-powers]
family: {space: bcp, theory: general, variance: Cohomology, primes: all, degrees: all, includesTheories: [mu]}
names:
  - 'Complex-oriented cohomology of $BC_p$: the Euler class and the Gysin sequence'
  - 'Euler class and p series in cohomology of BC_{p^r}'
  - Euler class and p series in cohomology of BC_p
  - name: MU cohomology of BC_{p^r}
    heading: Complex bordism
  - name: MU cohomology of BC_p
    heading: Complex bordism
  - complex oriented cohomology of a cyclic group of prime order
  - name: Gysin exact sequence for E-cohomology of BC_p when the p-series is a zero divisor
    heading: The Gysin sequence
index:
  - p-series
  - term: Gysin sequence
    principal: true
  - Euler class
  - circle bundle
---

# Complex-oriented cohomology of $BC_{p^r}$

## Answer

The quotient presentation holds when $[p^r]_F(t)$ is a nonzerodivisor in $E^*[[t]]$.

## Scope

Let $C_{p^r}=\mathbb Z/p^r$ for $p$ prime and $r\ge1$. Let $E$ be a homotopy-commutative ring spectrum with complex orientation $t=c_1^E(L)\in E^2(\mathbb{CP}^\infty)$ and formal group law $F$, where $L$ is the tautological line bundle. Write $E^*=\pi_{-*}E$.

## Result

If $[p^r]_F(t)$ is a nonzerodivisor in $E^*[[t]]$, then
$$E^*(BC_{p^r})\cong E^*[[z]]/([p^r]_F(z)),\qquad |z|=2.$$ {.primary}

Here $z$ is the first Chern class of the line bundle associated to a faithful character of $C_{p^r}$. The inverse limit defining $E^*[[t]]$ is taken degreewise. The hypothesis holds whenever $E^*$ is $p$-torsion-free.

## Details

### The Gysin sequence {.paragraph}

If $[p^r]_F(t)$ is a zero divisor, the quotient still gives the image of the pullback from $\mathbb{CP}^\infty$. In general, writing $A=E^*[[t]]$ and $f=[p^r]_F(t)$, we have a short exact sequence
$$0\longrightarrow (A/(f))^q \xrightarrow{t\mapsto z} E^q(BC_{p^r}) \longrightarrow \operatorname{ann}_A(f)^{q-1}\longrightarrow 0.$$ {.computation}

The sequence alone does not determine the module extension or the cup product. For [mod-$p$ cohomology](#reference/cohomology-bcp?at=bcp-hf-cohomology), $[p^r]_F(t)=0$ and the kernel contributes a class in degree one.

### Explanation {.explanation}

The circle bundle of $L^{\otimes p^r}$ over $\mathbb{CP}^\infty$ has total space homotopy equivalent to $BC_{p^r}$. Since $c_1^E(L^{\otimes p^r})=[p^r]_F(t)$, the Gysin sequence takes the form
$$A^{q-2}\xrightarrow{\cdot f}A^q\longrightarrow E^q(BC_{p^r})\longrightarrow A^{q-1}\xrightarrow{\cdot f}A^{q+1}.$$
If multiplication by $[p^r]_F(t)$ is injective, the [character pullback](#reference/cohomology-bcp?at=bcp-line-map) is surjective with kernel $([p^r]_F(t))$.

Since $[p^r]_F(t)=p^r t+O(t^2)$, multiplication is injective if multiplication by $p$ on $E^*$ is injective.

### The mod-$p$ Bockstein {.explanation}

Let $s\in H^1(BC_{p^r};\mathbb F_p)$ be reduction modulo $p$. The Bockstein for $0\to\mathbb F_p\to\mathbb Z/p^2\to\mathbb F_p\to0$ vanishes on $s$ precisely when $s$ lifts to a character with values in $\mathbb Z/p^2$, equivalently when $r>1$. At $p=2$ we have $s^2=\beta(s)$, so only $C_2$ has a nonzero square. At odd primes graded commutativity gives $s^2=0$.

### Complex bordism {.explanation}

For the [universal formal group law](#reference/complex-bordism?at=mu-coefficients) of $\mathrm{MU}$, the coefficient ring is torsion-free and
$$\begin{aligned}
\mathrm{MU}^*(BC_{p^r})&\cong\mathrm{MU}^*[[z]]/([p^r]_F(z)),\\
[p^r]_F(t)&=p^r t-\tbinom{p^r}2[\mathbb{CP}^1]t^2+O(t^3).
\end{aligned}$$

Here $[\mathbb{CP}^1]\in\mathrm{MU}^{-2}$ has its tangential complex structure. The [Mishchenko logarithm](#reference/complex-bordism?at=mu-cpn-generators)
$$\log_F(t)=\sum_{j\ge0}[\mathbb{CP}^j]\frac{t^{j+1}}{j+1}$$
gives $a_{11}=-[\mathbb{CP}^1]$ in $t+_F y=t+y+a_{11}ty+\cdots$. Iterating the formal sum gives the quadratic coefficient $\binom{p^r}2a_{11}$.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
- [Lurie · Complex-oriented cohomology theories, Lecture 4](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Proposition 7 and Example 8: projective space, dual classes, and passage to the infinite projective space.
- [Quillen · On the formal group laws of unoriented and complex cobordism theory](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf) — Theorem 2: the universal formal group law over the Lazard ring.
- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the following discussion (p. 5): cyclic groups, ring structure, and Bockstein.
