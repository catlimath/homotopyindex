---
kind: Cohomology
objects:
  - bp
names:
  - Stable Brown Peterson cohomology operations
  - Composition of BP operations
  - BP^*(BP)
title: Stable $\mathrm{BP}$-cohomology operations
---

# Stable $\mathrm{BP}$-cohomology operations

## Result

Let $V=\pi_*\mathrm{BP}=\mathbb Z_{(p)}[v_1,v_2,\ldots]$ and $\Gamma=\mathrm{BP}_*(\mathrm{BP})=V[t_1,t_2,\ldots]$ via the left unit. If $r_R$ denotes the operation dual over $V$ to $t^R=\prod_i t_i^{r_i}$, every stable operation of degree $q$ has a unique expansion

$$
\begin{aligned}
\theta &= \sum_R a_R r_R\in\mathrm{BP}^q(\mathrm{BP}),\\
a_R&=\langle\theta,t^R\rangle\in V_{d_R-q},
\qquad d_R=|t^R|=\sum_i2r_i(p^i-1).
\end{aligned}
$$ {.primary}

Here $R$ runs over sequences of nonnegative integers with finite support, $r_R$ has degree $d_R$, and $r_0$ is the identity. Each coefficient $a_R$ can be chosen independently and acts by multiplication after $r_R$.

## Details

### Products and coefficients {.paragraph}

For $y,z\in\mathrm{BP}^*(X)$ on a space $X$ and $a\in V$, the Cartan formula and the action on coefficients via the [right unit](#reference/brown-peterson-homology?at=bp-homology-units) are

$$
\begin{aligned}
r_R(yz)&=\sum_{S+T=R}r_S(y)\,r_T(z),\\
r_R(a)&=[t^R]\,\eta_R(a).
\end{aligned}
$$

### The orientation {.paragraph}

On the standard orientation $x\in\widetilde{\mathrm{BP}}^2(\mathbb{CP}^{\infty})$ with formal group law $F$, the total operation evaluates to the compositional inverse of the [strict isomorphism](#reference/brown-peterson-homology?at=bp-oriented-homology) $\phi$,

$$
\sum_R r_R(x)t^R=\phi^{-1}(x),
\qquad
\phi(z)=z+_F t_1z^p+_F t_2z^{p^2}+_F\cdots .
$$

### Composition {.paragraph}

If $w\in\Gamma$ has [coproduct](#reference/brown-peterson-homology?at=bp-homology-coproduct) $\Delta(w)=\sum_j w'_j\otimes w''_j$, then for operations $\theta,\lambda$ viewed as left $V$-linear functionals on $\Gamma$ we have

$$
\langle\theta\circ\lambda,w\rangle
=\sum_j\left\langle\theta,\,
 w'_j\,\eta_R\!\left(\langle\lambda,w''_j\rangle\right)
\right\rangle .
$$

### Explanation {.explanation}

The Cartan formula is dual to $t^St^T=t^{S+T}$ in $\Gamma$. The total operation sends a coefficient $a$ to $\eta_R(a)$ and the orientation $x_L$ to $x_R$. Since $x_L=\phi(x_R)$, the latter is $\phi^{-1}(x_L)$.

In the composition formula, evaluating $\lambda$ on $w''_j$ gives a coefficient $a$ acting on the left of the second tensor factor. To move it to the first factor we use the relation $w'_j\otimes\eta_L(a)=w'_j\eta_R(a)\otimes1$.

### Example. The operation dual to $t_1$

For Hazewinkel generators, $\eta_R(v_1)=v_1+p t_1$, so $r_{(1)}(v_1)=p$. Since $r_{(1)}$ is a derivation by the Cartan formula,

$$
r_{(1)}(v_1 y)=p y+v_1 r_{(1)}(y).
$$

Thus the commutator of $r_{(1)}$ with multiplication by $v_1$ is multiplication by $p$. On the orientation, the coefficient of $t_1$ in $\phi^{-1}(x)$ gives $r_{(1)}(x)=-x^p\,\partial_2 F(x,0)$.

## Sources

- [Quillen · On the formal group laws of unoriented and complex cobordism theory (1969)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf#page=5) — §6, construction of the total operation and Theorem 5(i)–(iv).
- [Li · Formulas for Brown–Peterson operations (1994)](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/D6720A3E444746BF5F65D083DEA04BE9/S0008414X00048483a.pdf/div-class-title-formulas-for-brown-peterson-operations-div.pdf#page=2) — §2.2, pp. 773–774, Theorem 2.1. The composition formula above expresses the duality using the right unit.
