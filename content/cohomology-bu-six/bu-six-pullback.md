---
title: 'Restriction of $E$-Chern classes from $BSU$'
kind: Cohomology
objects: [bu-six, bsu]
related: [bu-six-homology-map, bsu-general-cohomology, bsu-cocycle-cohomology]
names:
  - 'even periodic cohomology pullback BU<6> to BSU'
  - 'Chern classes of a triple product of virtual lines'
---

# Restriction of $E$-Chern classes from $BSU$

## Result

Let $j\colon BU\langle6\rangle\to BSU$ be the cover. For even periodic $E$, fix a degree-zero coordinate on $\mathbb{CP}^\infty$. Write $\bar c_i$ for the Chern classes on $BSU$ in this coordinate and $A$ for the [symmetric $3$-cocycle algebra](#reference/homology-bu-six?at=bu-six-homology) over $E_0$.

If the coordinate is $u c_1^E(L)$ for a unit $u\in\pi_2 E$, these degree-zero classes are $u^i c_i^E$. For the three tautological lines on $(\mathbb{CP}^\infty)^3$ with coordinates $x,y,z$, put
$$Q_t(x,y,z)=
\frac{(1+(x+_E y+_E z)t)(1+xt)(1+yt)(1+zt)}
{(1+(x+_E y)t)(1+(x+_E z)t)(1+(y+_E z)t)}.$$
Write $B(x,y,z)=1+\sum_{i,j,k\ge1}b_{ijk}x^iy^jz^k$, where $b_{ijk}$ is the image of the class dual to $x^iy^jz^k$ under the map classifying $(L_1-1)(L_2-1)(L_3-1)$. The restriction is determined by
$$\begin{aligned}
j^*\colon E^0(BSU)&\longrightarrow E^0(BU\langle6\rangle)\\
E_0[[\bar c_2,\bar c_3,\ldots]]&\longrightarrow\operatorname{Hom}_{E_0}(A,E_0)\\
\bar c_i&\longmapsto f_i,\qquad i\ge2,\\
\Big\langle f_i,\prod_{r=1}^m B(x_r,y_r,z_r)\Big\rangle
&=[t^i]\prod_{r=1}^m Q_t(x_r,y_r,z_r)\qquad(m\ge1).
\end{aligned}$$ {.primary}
For the composite to $BU$, the same formula applies to $c_i$ for all $i\ge1$.

## Details

### Explanation {.explanation}

The tensor product of the three rank-zero classes $L_r-1$ expands as $L_1L_2L_3-L_1L_2-L_1L_3-L_2L_3+L_1+L_2+L_3-1$. Its total Chern class is $Q_t$. Whitney sum multiplies these classes, and the coefficients of the products of $B$ include every monomial in the homology generators.

### Example. Integral cohomology in degree six

Let $\lambda$ classify $(L_1-1)(L_2-1)(L_3-1)$ on $(\mathbb{CP}^\infty)^3$. For ordinary first Chern classes $x,y,z$ of the three lines the additive group law gives
$$\lambda^*j^*c_3=2xyz,\qquad \lambda^*u_6=xyz,\quad 2u_6=j^*c_3.$$

## Sources

- [Ando–Hopkins–Strickland · Elliptic spectra, the Witten genus and the theorem of the cube](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — Equation (2.24), Proposition 2.27, and Theorem 2.9 for the virtual bundle and detection. We use $L_i-1$ in each factor.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3, for the Chern class calculation.
