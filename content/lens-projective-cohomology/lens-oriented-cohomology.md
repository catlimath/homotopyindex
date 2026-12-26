---
kind: Cohomology
aliases:
  - $\mathrm{KU}$-cohomology of $L^{2d-1}(m)$
  - Complex $K$-theory of $L^{2d-1}(m)$
  - KU of lens spaces
  - K-theory of finite lens spaces
  - K^0 and K^1 of a lens space
  - K-theoretic Gysin sequence for lens spaces
  - Examples. $\mathrm{KU}$-cohomology of $L^3(m)$ and $L^5(4)$
  - Examples. Complex $K$-theory of $L^3(m)$ and $L^5(4)$
  - KU of L(4;1,1,1)
  - KU of L^5(4)
  - K-theory of the three dimensional lens space L(m,1)
  - K-theory lens space Z/8 and Z/2
  - $\mathrm{KO}$-cohomology of $L^{2d-1}(m)$ for an odd prime $m$
  - $\mathrm{KO}$-cohomology of $L^{2d-1}(p)$ and complexification on $p$-primary torsion
  - Real $K$-groups of $L^{2d-1}(p)$ and complexification on $p$-primary torsion
  - KO of an odd prime lens space
  - KO^j(L^{2d-1}(p))
  - KU additive groups of lens spaces at prime order
  - $\mathrm{KO}$-cohomology of $L^{2d-1}(p)$ at odd primes
  - $\mathrm{KO}$-cohomology of $L^{2d-1}(m)$ at odd primes
  - Complexification on the odd-primary cohomology of $L^{2d-1}(m)$ for an odd prime $m$
  - complexification for odd prime lens spaces
  - Complexification on the odd-primary cohomology of $L^{2d-1}(p)$
  - Complexification on the odd-primary cohomology of $L^{2d-1}(m)$
objects:
  - lens-spaces
  - ku-periodic
  - real-projective
related:
  - real-projective-ko-groups
  - lens-oriented-homology
names:
  - Complex oriented cohomology of lens spaces
  - E^*(L^{2d-1}(m))
index:
  - Gysin sequence
  - equivariant Thom isomorphism
  - tautological line bundle
  - augmentation ideal
title: Complex-oriented cohomology of finite lens spaces
---

# Complex-oriented cohomology of finite lens spaces

## Result

Let $L=L^{2d-1}(m)$ be the quotient of $S^{2d-1}$ by scalar multiplication by $C_m$, where $d,m\ge1$. The projection $\pi\colon L\to\mathbb{CP}^{d-1}$ sends each orbit to the complex line it spans.

For a complex-oriented theory $E$ with even coefficients, write $F$ for its formal group law and $z=c_1^E(\pi^*\lambda)$ for the first Chern class of the pullback of the tautological line. If multiplication by $m$ is injective on $E^*$, then

$$
E^*(L)\cong
\frac{E^*[z,w]}{(z^d,[m]_F(z),zw,w^2)},
\qquad |z|=2,\quad |w|=2d-1.
$$ {.primary}

Here $w$ is the pullback of the suspended unit, up to sign, along the collapse $L\to S^{2d-1}$ of the $(2d-2)$-skeleton.

When $m=2$ we have $L=\mathbb{RP}^{2d-1}$ and $z=c_1^E(\gamma\otimes\mathbb C)$ for the real tautological line $\gamma$. Restricting to $\mathbb{RP}^{2d-2}$ kills $w$ and gives

$$
E^*(\mathbb{RP}^{2d-2})\cong E^*[z]/(z^d,[2]_F(z)).
$$

## Details

### Coefficients with $m$-torsion {.paragraph}

Put $t=c_1^E(\lambda)$, so $A=E^*(\mathbb{CP}^{d-1})=E^*[t]/(t^d)$, and let $e=[m]_F(t)$. Even when $m$ acts with a kernel, pullback along $\pi$ gives the same even ring. To find the odd classes, we can integrate along the circle fibers of $\pi$.

$$
\begin{aligned}
E^{2*}(L)&\cong A/(e),\\
E^{2j+1}(L)&\xrightarrow[\cong]{\pi_!}
\{a\in A^{2j}:ea=0\}.
\end{aligned}
$$

We choose the sign of $w$ so that $\pi_!w=t^{d-1}$. As before, restriction from $\mathbb{RP}^{2d-1}$ to $\mathbb{RP}^{2d-2}$ leaves the even ring unchanged and quotients the odd part by $E^*w$. In general the calculation above gives no formula for products of two odd classes.

### Explanation {.explanation}

The map $[v]\mapsto v^{\otimes m}$ exhibits $L$ as the unit circle bundle of $\lambda^{\otimes m}$. Its first Chern class is $c_1^E(\lambda^{\otimes m})=[m]_F(t)$. Under the Thom isomorphism the map from relative to absolute cohomology of the disk bundle is multiplication by $e$. Since $A$ is even, the even and odd groups of $L$ are the cokernel and the shifted kernel of this map. When $m$ acts injectively, comparison of lowest powers of $t$ in $ea=(mt+\cdots)a$ shows that $ea=0$ exactly when $a$ is a multiple of $t^{d-1}$.

Over the open top cell of the base, the bundle is trivial. Integrating the suspended unit supported on a small disk in the top cell of $L$ therefore gives $\pm t^{d-1}$. Taking the coefficient of $t^{d-1}$ in $\pi_!$ splits off $E^*w$, so the cofiber sequence for the top cell gives the stated quotient on restriction. Both $zw$ and $w^2$ vanish since their skeletal filtrations exceed the dimension of $L$.

### Example. Integral cohomology

Since $[m]_F(z)=mz$, each $z^j$ for $1\le j<d$ generates a copy of $\mathbb Z/m$ in degree $2j$. All odd groups below the top cell vanish. In particular, for $d>1$ the last power $z^{d-1}$ still generates $\mathbb Z/2$ on $\mathbb{RP}^{2d-2}$.

## Sources

- [González and Wilson · The BP-theory of 2-fold products of real projective spaces (2008)](https://math.jhu.edu/~wsw/papers2/math/49-jesus-bp-G1W-2008.pdf) — Theorems 1.3–1.5 and §2, pp. 183–185, for $\mathrm{BP}$ at $p=2$ on real projective spaces and lens spaces of $2$-power order. The general formulas and specializations follow from the circle bundle above.
- [Johnson and Wilson · The Brown–Peterson homology of elementary p-groups (1985)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-epg.pdf) — §2, p. 431, (2.2)–(2.6), for the corresponding calculation on $BC_p$.
