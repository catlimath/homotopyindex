---
kind: Cohomology
objects:
  - bu-covers
  - bu
names:
  - Complex oriented cohomology of BU<6>
title: Complex-oriented cohomology through $BU\langle 6\rangle$
---

# Complex-oriented cohomology through $BU\langle 6\rangle$

## Result

Let $E$ be a homotopy commutative complex-oriented ring spectrum with formal group law $F$. With the skeletal topology we have

$$
\begin{aligned}
E^*(BU)&=E^*[[c_1,c_2,\ldots]],\\
E^*(BSU)&=E^*[[c_1,c_2,\ldots]]/(c_1^E(\det))
          \cong E^*[[c_2,c_3,\ldots]],\\
E^*(BU\langle6\rangle)&\cong E^*[[z_3,z_4,\ldots]],
\qquad |z_j|=|c_j|=2j.
\end{aligned}
$$ {.primary}

On $BU(r)$ the $c_j=c_j^E$ are the elementary symmetric functions of the Chern roots $x_i$, whereas $c_1^E(\det)=x_1+_F\cdots+_F x_r$. Since this formal sum begins with $c_1$, we can solve for $c_1$ on $BSU$. On $BU\langle6\rangle$ we can take the $z_j$ to be images of $\mathrm{MU}$-lifts of [integral polynomial generators](#reference/cohomology-bu-covers?at=bu-cover-divisibility). They need not be Chern classes.

With periodic coefficients, degree and skeletal filtration can differ. On $BU\langle6\rangle$ the [nonzero $K(n)$-class $c_2$](#reference/cohomology-bu-covers?at=bu-cover-morava-cohomology) has degree four but filtration at least $4+2(p^n-1)$, since the cover is $5$-connected and $K(n)^*$ is concentrated in multiples of $2(p^n-1)$.

## Details

### Evaluating multiplicative classes {.paragraph}

For $X_1=BU$, $X_2=BSU$, or $X_3=BU\langle 6\rangle$, a class $a\in E^0(X_k)$ is multiplicative if $a(0)=1$ and Whitney sum pulls it back to $a\otimes a$. Such a class is determined by the single power series

$$
f(x_1,\ldots,x_k)=a\left(\prod_{i=1}^k(1-L_i)\right),
\qquad x_i=c_1^E(L_i),
$$

where the $L_i$ are the tautological lines on $(\mathbb{CP}^\infty)^k$ and the product is lifted to $X_k$ using connective complex $K$-theory.

The series that occur are exactly those of total degree zero over $E^*$ that equal $1$ when any variable vanishes and, for $k=2,3$, are symmetric and satisfy the cocycle identity

$$
f(x,y,\mathbf t)f(x+_F y,z,\mathbf t)
=f(y,z,\mathbf t)f(x,y+_F z,\mathbf t),
$$

where $\mathbf t$ has length $k-2$. For an arbitrary cohomology class, it suffices to know its values on all finite Whitney sums of these products.

### Explanation {.explanation}

Since $H^*(BU\langle6\rangle;\mathbb Z)$ is polynomial on even-dimensional generators, the Atiyah–Hirzebruch spectral sequence for $\mathrm{MU}$ collapses. We can therefore lift the generators to $\mathrm{MU}$-cohomology. Their monomials lift the ordinary monomial basis and, by comparison in the skeletal filtration, are dual to a free $\mathrm{MU}_*$-basis in homology. Changing coefficients along the orientation and taking the complete dual gives the power series ring.

In the [Pontryagin ring](#reference/homology-bu-covers?at=bu-cover-oriented-homology), the coefficients of the universal series generate the algebra. Evaluating on finite Whitney sums amounts to pairing with all monomials in these coefficients. For a multiplicative class the pairing is a ring homomorphism, so we need only specify the images of the generators subject to the relations above.

### Example. The determinant in complex $K$-theory

With $u\in\pi_2\mathrm{KU}$ the Bott unit and $x(L)=u^{-1}(1-L)$, we have $x+_F y=x+y-u xy$. Thus on $BSU(2)$ the determinant relation reads $c_1=u c_2$.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf) — §4, especially Proposition 4.1, for the determinant relation.
- [Ando, Hopkins, and Strickland · Elliptic spectra, the Witten genus and the theorem of the cube (2001)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — §2.1.2, Theorem 2.31, Corollary 4.7, and Proposition 4.16, with the power series description deduced here.
- [Peterson · Formal Geometry and Bordism Operations lecture notes (2017)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/peterson-fgbo2.pdf) — Lemmas 5.2.5 and 5.2.11, Corollaries 5.2.14 and 5.4.11.
