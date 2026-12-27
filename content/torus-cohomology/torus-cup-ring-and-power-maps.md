---
kind: Cohomology
objects:
  - torus
  - sphere
  - hz
  - ku-periodic
aliases:
  - E^*(T^r)
  - H^*(T^n;Z)
  - KU^*(T^n)
  - circle multiplication pullback in generalized cohomology
  - cohomology of tori
  - cohomology of the torus
  - cohomology ring of the torus
  - $E^*(T^r)\cong\Lambda_{E^*}(x_1,\ldots,x_r)$ and pullback by an integer matrix
related:
  - torus-pontryagin-ring
names:
  - cup product in E^*(T^r)
index:
  - stable Hopf map
  - stable splitting
  - primitive elements
title: Cup product and coproduct
---

# Cup product and coproduct

## Result

Let $E$ be a homotopy commutative ring spectrum. Orient $S^1$ counterclockwise and write $x\in\widetilde E^1(S^1)$ for the suspension of $1\in E^0$. Pulling $x$ back along the coordinate projections of $T^r=(S^1)^r$ gives the generators $x_i$ of the exterior algebra

$$
E^*(T^r)\cong\Lambda_{E^*}(x_1,\ldots,x_r),\qquad |x_i|=1.
$$ {.primary}

In particular, $x_i^2=0$ even in characteristic two. Write $x_I=x_{i_1}\cdots x_{i_k}$ for $I=\{i_1<\cdots<i_k\}$ and put $x_\varnothing=1$. For any space $X$ the external product gives

$$
E^q(T^r\times X)\cong
\bigoplus_{I\subseteq\{1,\ldots,r\}} x_I\otimes E^{q-|I|}(X).
$$

## Details

### Explanation {.explanation}

The identity element of the circle splits the collapse map to a point, so $\Sigma^\infty_+ S^1\simeq\mathbb S\oplus\Sigma\mathbb S$. Smashing $r$ copies of this splitting gives a sphere for each subset $I$, with projection onto that sphere representing $x_I$ under the unit of $E$. We get the same decomposition with coefficients in $E^*(X)$ by smashing with $\Sigma^\infty_+ X$. Finally, $x^2=0$ since the reduced diagonal $S^1\to S^1\wedge S^1$ is null.

### Group multiplication {.paragraph}

For complex-oriented $E$ the $x_i$ are primitive, just as in ordinary cohomology. In general the coproduct depends on the image $\eta_E\in E^{-1}=\pi_1 E$ of the stable Hopf map. Under the external product isomorphism, multiplication induces

$$
\begin{aligned}
\mu\colon T^r\times T^r&\longrightarrow T^r\\
\mu^*\colon E^*(T^r)&\longrightarrow E^*(T^r)\otimes_{E^*}E^*(T^r)\\
x_i&\longmapsto x_i\otimes 1+1\otimes x_i+\eta_E(x_i\otimes x_i).
\end{aligned}
$$

Thus $x_i$ is primitive precisely when $\eta_E=0$, which also holds whenever $2$ is invertible in $E^0$. Inversion always sends $x_i$ to $-x_i$.

### Explanation {.explanation}

Circle multiplication restricts to the identity on each axis of $S^1\times S^1$. On the remaining reduced summand $\Sigma^2\mathbb S$, the component into $\Sigma\mathbb S$ is the Hopf construction on circle multiplication, namely $\eta$. This accounts for both the quadratic term in $\mu^*x$ and the [square of the circle generator under the Pontryagin product](#reference/torus-homology-cohomology?at=torus-pontryagin-ring). The sign of the quadratic term is immaterial since $2\eta=0$. Inversion has degree $-1$ on each circle.

If $E$ is complex-oriented, the suspended unit on $\mathbb{CP}^1$ extends over $\mathbb{CP}^2$. Its composite with the attaching map $\eta$ of the $4$-cell is therefore null, so $\eta_E=0$.

## Sources

- [Carlsson, Douglas, and Dundas · Higher topological cyclic homology and the Segal conjecture for tori (2011)](https://arxiv.org/pdf/0803.2745#page=12) — §3.2, p. 12 of the preprint. The cohomology ring follows from the stable splitting and the coproduct from Lemma 3.1 by applying $E$-cohomology.
