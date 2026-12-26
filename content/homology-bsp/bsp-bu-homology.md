---
title: Maps between $BU$ and $B\mathrm{Sp}$ in homology
kind: Homology
browse: maps
objects:
  - bsp
  - bu
  - e-bsp
  - e-bu
  - hp
  - cochains-bu
  - cochains-bsp
  - ku-periodic
aliases:
  - BSp -> BU
  - BSp to BU homology
  - E_*(BSp) to E_*(BU)
  - BSp image in BU
  - BSp BU change of homology generators
  - The inclusion $BSp\to BU$ · Pushforward of the polynomial generators in $E$-homology
  - BSp -> BSU
  - maps from BSp to BSU
  - BSp to BSU homology
  - symplectic inclusion
  - BSU(2) to BSU homology
  - Laures Theorem 4.3
  - The inclusion $BSp\to BSU$ · Pushforward in $E$-homology
  - BSp → BSU · Pushforward in E-homology
  - BU -> BSp
  - BU to BSp homology
  - quaternionification
  - symplectification
  - extension of scalars from complex to quaternionic bundles
  - $BU\to BSp$ · Extension of scalars
  - BU → BSp · Extension of scalars
  - $BSp(n)\to BU(2n)$ · The underlying complex bundle on $\mathrm{KU}_0$
  - Maximal torus BT^n to BSp(n) on complex oriented homology
  - BSp → BU · Polynomial generators in E-homology
related:
  - bsp-general-homology
  - bu-general-homology
  - bsp-bu-cohomology
  - bsu-homology
  - bsu-finite-rank-homology
  - cp-hp-quaternionification
  - bsp-general-cohomology
  - bsp-characteristic-pairing
arrows:
  - from: bsp
    to: bu
    role: named
  - from: e-bsp
    to: e-bu
    role: named
  - from: bu
    to: bsp
    role: named
  - from: e-bu
    to: e-bsp
    role: named
  - from: cochains-bsp
    to: cochains-bu
    role: named
names:
  - BSp to BU on homology
  - Underlying complex bundle on BSp homology
  - BU to BSp on homology
  - Quaternionification of complex bundles on homology
  - name: BSp(n) to BU(2n) on KU-homology
    heading: Example. $\mathrm{KU}$-homology
index:
  - formal inverse
  - quaternionic line bundle
  - Whitney sum
  - term: quaternionification
    principal: true
  - Chern roots
  - maximal torus
---

# Maps between $BU$ and $B\mathrm{Sp}$

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum with formal group law $F$. On $\mathbb{CP}^\infty$ and $\mathbb{HP}^\infty$ take $x=c_1^E(L)$ and $q_E=-c_2^E(\mathcal H)$ for the tautological lines, with $\mathcal H$ regarded as a complex two-plane. Write $b_j$ and $a_i$ for the stabilized images of the classes dual to $x^j$ and $q_E^i$, respectively.

To describe quaternionification $h$ and the forgetful map $f$, put $y=[-1]_F(x)$ and form the series $B(x)=\sum_{j\ge0}b_jx^j$ and $A(v)=\sum_{i\ge0}a_iv^i$, with $b_0=a_0=1$. Applying $h_*$ and $f_*$ to the coefficients gives

$$
\begin{aligned}
h\colon BU&\longrightarrow B\mathrm{Sp}\\
h_*\colon E_*[b_1,b_2,\ldots]&\longrightarrow E_*[a_1,a_2,\ldots]\\
B(x)&\longmapsto A(-xy),\\[4pt]
f\colon B\mathrm{Sp}&\longrightarrow BU\\
f_*\colon E_*[a_1,a_2,\ldots]&\longrightarrow E_*[b_1,b_2,\ldots]\\
A(-xy)&\longmapsto B(x)B(y).
\end{aligned}
$$ {.primary}

Since $-xy=x^2+O(x^3)$, the coefficient of $x^{2i}$ in the second identity determines $f_*(a_i)$ recursively from the lower indices. The map $h_*$ is surjective and $f_*$ is injective. Under stabilization the same descriptions apply to $BU(n)\to B\mathrm{Sp}(n)$ and $B\mathrm{Sp}(n)\to BU(2n)$.

## Details

### The composite on $E_*(B\mathrm{Sp})$ {.paragraph}

Forgetting and then quaternionifying gives $h_* f_*A(v)=A(v)^2$. In particular,

$$
h_* f_* a_i=\sum_{j+k=i} a_j a_k.
$$

### Explanation {.explanation}

On $\mathbb{CP}^\infty$ the [quaternionified line](#reference/cohomology-bsp?at=bsp-bu-cohomology) has complex roots $x$ and $y$, so $h^*q_E=-xy$. It follows by duality that the coefficient of $a_i$ in $h_*b_j$ is $[x^j](-xy)^i$. In particular, $h_*b_{2i}$ is $a_i$ plus a linear combination of the $a_k$ with $k<i$. Thus each $a_i$ is in the image already in rank one, and by block sum we obtain every product of at most $n$ such classes in rank $n$.

The composite $fh$ sends $L$ to $L\oplus L^{-1}$. On the series $B(x)$ the diagonal of $\mathbb{CP}^\infty$ gives $B(x)\otimes B(x)$, and inversion on the second factor replaces its $x$ by $y$. Taking the Whitney sum therefore gives $f_*A(-xy)=B(x)B(y)$. The map $f_*$ is injective since $f^*$ is surjective and the [coefficient pairing](#reference/homology-bsp?at=bsp-characteristic-pairing) detects every homology class.

Applying $h_*$ once more sends both $B(x)$ and $B(y)$ to $A(-xy)$, since $[-1]_F(y)=x$. This proves the formula for $h_* f_*A(v)$ after the injective substitution $v=-xy$.

### Example. $\mathrm{KU}$-homology

For the Bott class $u\in\pi_2\mathrm{KU}$ represented by $[L]-1$ on $\mathbb{CP}^1$, take $x=u^{-1}([L]-1)$. Then $y=-x/(1+ux)$ and $-xy=x^2-ux^3+O(x^4)$. Comparing the coefficients of $x^3$ and $x^2$, respectively, gives

$$
h_*(b_3)=-u a_1,\qquad
f_*(a_1)=2b_2-b_1^2+u b_1.
$$

In [ordinary homology](#reference/homology-bsp?at=bsp-integral-maps), $y=-x$ and $h_*(b_3)=0$.

## Sources

- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — Formulas (1.3)–(1.4), p. 2 of the author’s version, for the map on lines. The formulas for $f_*$ and the composite here follow from the line splitting.
- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf#page=8) — §4, Proposition 4.2 and the first formula of Theorem 4.3, pp. 8–9 of this version. Our $a_i$ is $(-1)^i z_i$.
- [Lurie · Complex-Oriented Cohomology Theories (2010)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf#page=4) — Lecture 4, p. 4, for the basis in each complex rank.
