---
kind: Cohomology
objects:
  - cp
  - hp
  - cochains-cp
  - cochains-hp
aliases:
  - CP infinity to HP infinity cohomology
  - quaternionic span pullback
  - twistor fibration Chern class
  - Quaternionic span $\mathbb{CP}^\infty\to\mathbb{HP}^\infty$ on cohomology
arrows:
  - from: cp
    to: hp
    role: named
  - from: cochains-hp
    to: cochains-cp
    role: named
related:
  - cp-hp-quaternionification
  - bsp-bu-cohomology
  - cp-general-cohomology
names:
  - cohomology restriction from HP infinity to CP infinity
  - quaternionic line class under quaternionic span
  - name: Adams operations on KU of quaternionic projective space
    heading: Example. Adams operations in $\mathrm{KU}$-cohomology
index:
  - term: quaternionification
    principal: true
  - formal inverse
  - quaternionic line bundle
  - second Chern class
title: Restriction to complex projective space
---

# Restriction to complex projective space

## Result

For $m\geq 0$ the twistor map $j_m\colon\mathbb{CP}^{2m+1}\to\mathbb{HP}^m$ sends a complex line in $\mathbb H^{m+1}$ to its quaternionic span. The colimit of the $j_m$ is the map $j_\infty$ induced by the inclusion of the maximal torus $\mathrm U(1)\subset\mathrm{Sp}(1)$.

Let $E$ be a complex-oriented homotopy commutative ring spectrum with formal group law $F$. Write $q_E=-c_2^E(\mathcal H)$, regarding the tautological quaternionic line $\mathcal H$ as a complex two-plane. For the tautological complex line $L$ put $x=c_1^E(L)$ and $y=c_1^E(L^{-1})=[-1]_F(x)$. Then
$$
\begin{aligned}
j_m^*\colon E^*(\mathbb{HP}^m)&\longrightarrow E^*(\mathbb{CP}^{2m+1})\\
E^*[q_E]/(q_E^{m+1})&\longrightarrow E^*[x]/(x^{2m+2})\\
q_E&\longmapsto -xy=-x[-1]_F(x),\\[4pt]
j_\infty^*\colon E^*(\mathbb{HP}^\infty)&\longrightarrow E^*(\mathbb{CP}^\infty)\\
E^*[[q_E]]&\longrightarrow E^*[[x]]\\
q_E&\longmapsto -xy=-x[-1]_F(x).
\end{aligned}
$$ {.primary}

In ordinary cohomology, and more generally whenever $[-1]_F(x)=-x$, the class $q_E$ restricts to $x^2$. For any $F$ both maps are injective, and in each case the target is free over the source with basis $1,x$. The corresponding [maps on homology](#reference/homology-hp?at=cp-hp-quaternionification) are surjective.

## Details

### Explanation {.explanation}

For either map $j$ the complex bundle $j^*\mathcal H$ splits as $L\oplus L^{-1}$. Thus its Chern roots $x,y$ satisfy $x+_F y=0$, while its second Chern class is their ordinary product $xy$.

The series $-x[-1]_F(x)$ begins with $x^2$. In particular, the coefficient of $x^2$ on $\mathbb{CP}^3$ is $1$, so $q_E$ restricts to the suspended unit on $\mathbb{HP}^1$ with the sign given by $j_1^*(-c_2(\mathcal H))=x^2$ in integral cohomology. For $m=0$ the pullback is zero since $x^2=0$ on $\mathbb{CP}^1$.

For $0\leq i\leq m$ the leading terms of $j_m^*(q_E^i)$ and $xj_m^*(q_E^i)$ are $x^{2i}$ and $x^{2i+1}$. Taken in this order, these classes give a triangular change of basis from $1,x,\ldots,x^{2m+1}$ with ones on the diagonal. Thus every class can be written uniquely as $j_m^*a+xj_m^*b$, and passing to the inverse limit gives the same decomposition over $E^*[[q_E]]$.

### Inversion {.paragraph}

If $E^*$ has no $2$-torsion, the image of either restriction map consists precisely of the classes fixed by $x\mapsto[-1]_F(x)$. In ordinary $\mathbb F_2$-cohomology even $x$ is fixed, although it lies outside the image.

### Explanation {.explanation}

Inversion interchanges the two Chern roots, so it fixes $j^*q_E=-xy$. Writing a class as $a+xb$ with $a,b$ in the image, we see that it is invariant precisely when $(x-[-1]_F(x))b=0$. If $b\ne 0$ its lowest term has the form $cx^{2i}$ with $c\ne 0$ and, in the finite case, $i\leq m$. In the absence of $2$-torsion the product then has a nonzero term $2cx^{2i+1}$, which survives even in the quotient by $x^{2m+2}$. Hence $b=0$ for every invariant class.

### Example. Adams operations in $\mathrm{KU}$-cohomology

Take the Bott class $u\in\pi_2\mathrm{KU}$ represented by $[L]-1$ on $\mathbb{CP}^1$. In the coordinate $x=u^{-1}([L]-1)$ we have $[-1]_F(x)=-x/(1+ux)$, so for either map $j$ we obtain
$$
j^*q_{\mathrm{KU}}=\frac{x^2}{1+ux},\qquad
z=u^2q_{\mathrm{KU}}=[\mathcal H]-2.
$$

Indeed, both expressions for $z$ restrict to $[L]+[L]^{-1}-2$. Since $\psi^2$ squares line bundles, we can compute it on $z$ by writing $j^*(\psi^2 z)=[L]^2+[L]^{-2}-2=(j^*z+2)^2-4$. It follows by injectivity that $\psi^2 z=4z+z^2$.

## Sources

- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — Theorem 1.1(a) and the calculation before (1.2) for $j_\infty^*$, and §3, p. 7 of the author’s version, for the $\mathrm{KU}$-coordinate.
- [Devalapurkar · Topological Hochschild homology, truncated Brown-Peterson spectra, and a topological Sen operator (2023)](https://arxiv.org/pdf/2303.17344#page=79) — Preprint, proof of Proposition A.12, (62), pp. 79–80, for the finite fibration and invariants at $m=2$. The general invariant calculation above follows from the two-element basis.
- [Feder and Gitler · Mappings of quaternionic projective spaces (1973)](https://www.boletin.math.org.mx/pdf/2/18/BSMM%282%29.18.33-37.pdf#page=2) — Proof of Lemma 2.2, just before (2.3), p. 34, for $\psi^2$.
