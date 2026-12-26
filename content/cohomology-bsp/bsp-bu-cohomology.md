---
title: Pullbacks between the cohomology rings of $BU$ and $B\mathrm{Sp}$
kind: Cohomology
browse: maps
objects:
  - bsp
  - bu
  - cochains-bsp
  - cochains-bu
  - ku-periodic
aliases:
  - BSp -> BU
  - BSp -> BSU
  - BSp to BU Chern classes
  - BSp to BSU cohomology
  - underlying complex bundle of a quaternionic bundle
  - $BSp\to BSU\to BU$ · Pullback of Chern classes
  - quaternionification BU to BSp cohomology
  - extension of scalars pullback symplectic classes
  - symplectification
  - Quaternionification $BU\to BSp$ on cohomology
  - $BSp(n)\to BU(2n)$ on $K^0$
  - $BSp(n)\to BU(2n)$ on $\mathrm{KU}^0$
  - BSp → BSU → BU · Pullback of Chern classes
related:
  - bsp-general-cohomology
  - bsp-bu-homology
  - cp-hp-span-cohomology
  - bu-general-cohomology
  - ku-bu-n-representation
arrows:
  - from: bsp
    to: bu
    role: named
  - from: cochains-bu
    to: cochains-bsp
    role: named
  - from: bu
    to: bsp
    role: named
  - from: cochains-bsp
    to: cochains-bu
    role: named
names:
  - BSp to BU pullback in cohomology
  - Chern classes of quaternionic bundles
  - Pullback of complex oriented Chern classes from BU(2n) to BSp(n)
  - Restriction of odd and even integral Chern classes to BSp
  - Restriction of KU Chern classes from BU to BSp
  - pullback of symplectic classes under BU to BSp
  - quaternionification on cohomology
  - name: restriction from BU(2n) to BSp(n) in K theory
    heading: Example. $\mathrm{KU}$-cohomology
index:
  - term: symplectic characteristic classes
    principal: true
  - formal inverse
  - Chern roots
  - restriction to a maximal torus
  - term: quaternionification
    principal: true
  - symplectic characteristic classes
---

# Maps to and from $BU$

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum with formal group law $F$, and write $R=E^*(*)$ and $c_i=c_i^E$. For a complex line $L_j$ put $x_j=c_1(L_j)$ and $y_j=c_1(L_j^{-1})=[-1]_F(x_j)$. On a sum of quaternionic lines $\mathcal H_j$ the [symplectic classes](#reference/cohomology-bsp?at=bsp-general-cohomology) are $q_i=e_i(v_1,\ldots,v_n)$, where $v_j=-c_2(\mathcal H_j)$.

Quaternionification $h(W)=W\otimes_{\mathbb C}\mathbb H$ and the forgetful map $f(V)=V_{\mathbb C}$ induce the pullbacks

$$
\begin{aligned}
h\colon BU(n)&\longrightarrow B\mathrm{Sp}(n)\\
h^*\colon R[[q_1,\ldots,q_n]]&\longrightarrow R[[c_1,\ldots,c_n]]\\
q_i&\longmapsto e_i(-x_1y_1,\ldots,-x_ny_n),\\[4pt]
f\colon B\mathrm{Sp}(n)&\longrightarrow BU(2n)\\
f^*\colon R[[c_1,\ldots,c_{2n}]]&\longrightarrow R[[q_1,\ldots,q_n]]\\
c_k&\longmapsto [T^k]\prod_{j=1}^n(1+x_jT)(1+y_jT).
\end{aligned}
$$ {.primary}

In the formula for $h^*$ the $x_j$ are the Chern roots on $BU(n)$, so $c_i=e_i(x_1,\ldots,x_n)$. For $f^*$ we take the coefficient of $T^k$ after restriction to a maximal torus of $\mathrm{Sp}(n)$, where $v_j=-x_jy_j$. Both in finite rank and stably, $h^*$ is injective and $f^*$ is surjective. See the [maps in homology](#reference/homology-bsp?at=bsp-bu-homology).

## Details

### Chern classes of the underlying complex bundle {.paragraph}

The determinant $L\otimes L^{-1}$ has first Chern class $x+_F y=0$, but $c_1(L\oplus L^{-1})=x+y$ need not vanish. With $q_j$ of weight $j$, the even Chern classes satisfy

$$
(-1)^i f^*c_{2i}=q_i+\text{terms of weight greater than }i.
$$

Whenever $[-1]_F(x)=-x$, the higher terms and all the odd Chern classes vanish. The [ordinary formulas for both pullbacks](#reference/cohomology-bsp?at=bsp-ordinary-characteristic-classes) then apply to the completed rings as well.

### Explanation {.explanation}

Both formulas follow from $f(h(L))\cong L\oplus L^{-1}$. In particular, $h^*$ substitutes $-x_jy_j$ for $v_j$ in a symmetric series. Since each $-x_jy_j$ begins with $x_j^2$, this substitution is injective.

For a single quaternionic line, $x+y$ comes from a reduced class on $\mathbb{HP}^\infty$, so it is a series in $v=-xy$ with no constant term. Thus in $\prod_j(1+(x_j+y_j)T-v_jT^2)$ both the linear and quadratic terms of each factor have weight at least one. To obtain a term in $T^{2i}$ of weight $i$ we must take $i$ quadratic terms. Summing over all such choices gives $(-1)^i q_i$.

To lift a series along $f^*$ we can therefore replace each $q_i$ by $(-1)^i c_{2i}$ in the terms of lowest weight and repeat on the difference between the given series and the pullback of this approximation. At each step the error has strictly higher weight. The corrections converge since replacing the $q_i$ in a monomial of weight $j$ gives a monomial of weight $2j$ when we give $c_k$ weight $k$.

### Example. $\mathrm{KU}$-cohomology

Take $x=u^{-1}([L]-1)$ for the tautological complex line $L$, with Bott class $u\in\pi_2\mathrm{KU}$ represented by $[L]-1$ on $\mathbb{CP}^1$. Then $x+_F y=x+y+uxy$, so $y=-x/(1+ux)$ and $x+y=uv$. Each pair contributes $1+v(uT-T^2)$ to the total Chern class, so in quaternionic rank two we get

$$
f^*c_1=u q_1,\qquad f^*c_2=-q_1+u^2q_2.
$$

## Sources

- [Peterson · Report on E-theory conjectures seminar (2013)](https://chromotopy.org/latex/misc/mit-ethy.pdf#page=26) — §§9.1 and 9.4, pp. 22–23 and 26, for direct sum and the formal inverse pair.
- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf#page=8) — §4, Proposition 4.1 and the discussion following it, pp. 8–9 of this version. Laures takes $c_2^E$ as the line coordinate. The higher-rank formulas follow here by splitting.
- [Lurie · Complex-Oriented Cohomology Theories (2010)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf#page=4) — Lecture 4, p. 4, for $E^*(BU(n))$ and its description by symmetric series.
