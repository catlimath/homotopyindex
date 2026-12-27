---
kind: Coefficients
objects:
  - bp
  - en
arrows:
  - from: bp
    to: en
    role: named
related:
  - bp-hazewinkel
  - johnson-wilson-coefficients
names:
  - p-typical FGL of Morava E-theory
  - BP to Morava E on Hazewinkel generators
  - BP to E_n
  - Morava E orientation
  - Image of v2 in Morava E at height two
  - Lubin–Tate formal group p-series
  - Morava E p-series
aliases:
  - The map $\mathrm{BP}_*\to (E_n)_*$ on Hazewinkel generators
  - The $p$-series in Araki coordinates
  - The $p$-series of the universal deformation in a $p$-typical coordinate, and its height after reduction
index:
  - p-series
  - Lubin–Tate deformation
  - Honda formal group
  - p-typical formal group law
  - height of a formal group
crossReferenceTitle: Morava $E$-theory $E_n$ · Images of the Hazewinkel generators
title: Images of the Hazewinkel generators
---

# Images of the Hazewinkel generators

## Result

Let $E=E_n$ be Morava $E$-theory for the Honda formal group of height $1\le n<\infty$ over $\mathbb F_{p^n}$. With the standard $p$-typical deformation and compatible choices of the parameters $u_i$ and the unit $u\in\pi_{-2}E$, the orientation induces the map
$$
\begin{aligned}
\mathrm{BP}_* &\longrightarrow E_*\\
\mathbb Z_{(p)}[v_1,v_2,\ldots] &\longrightarrow E_0[u^{\pm1}]\\
v_i &\longmapsto u_i u^{1-p^i} \quad (1\le i<n),\\
v_n &\longmapsto u^{1-p^n},\\
v_i &\longmapsto 0 \quad (i>n).
\end{aligned}
$$ {.primary}

Here $E_0=W(\mathbb F_{p^n})[[u_1,\ldots,u_{n-1}]]$ and $|v_i|=2(p^i-1)$. If we use the degree-two generator $b=u^{-1}$, the factor $u^{1-p^i}$ becomes $b^{p^i-1}$.

## Details

### Height ideals {.paragraph}

For $1\le i<n$ the image of $v_i$ differs from $u_i$ by a unit, so for $1\le r\le n$ we have
$$
(p,v_1,\ldots,v_{r-1})E_*=(p,u_1,\ldots,u_{r-1})E_*.
$$
In particular, for $r=n$ this is the maximal homogeneous ideal of $E_*$. Since $v_n$ maps to a unit and the higher $v_i$ map to zero, the coefficient map factors through the Johnson–Wilson ring $E(n)_*=\mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}]$.

### Generators in the $p$-series {.paragraph}

Some authors use $v_i$ for the Araki generators. For the same formal group law $F$, write $a_i$ for their images in the expansion
$$
[p]_F(t)=pt+_F a_1t^p+_F a_2t^{p^2}+_F\cdots.
$$
In $E_*$ we have $a_i\equiv v_i\pmod p$. Before reduction the first coefficient is $a_1=(1-p^{p-1})v_1$.

### Explanation {.explanation}

If $\ell_1$ is the coefficient of $t^p$ in $\log_F(t)$, the Hazewinkel convention gives $v_1=p\ell_1$. Applying $\log_F$ to the displayed expansion and comparing coefficients of $t^p$ gives $p\ell_1=p^p\ell_1+a_1$.

### Example. Height two at $p=2$

Here $v_1$ maps to $u_1u^{-1}$ and $v_2$ to $u^{-3}$, so $a_1=-u_1u^{-1}$. Modulo $2$ the sign disappears, but $v_1$ survives. To obtain the graded residue field we must also divide out by $v_1$.
$$
\begin{aligned}
E_*/(2)&\cong\mathbb F_4[[u_1]][u^{\pm1}],\\
E_*/(2,v_1)&\cong\mathbb F_4[u^{\pm1}].
\end{aligned}
$$

## Sources

- [Devinatz · Homotopy groups of homotopy fixed point spectra associated to $E_n$ (2007)](https://arxiv.org/pdf/0903.4290) — pp. 131–132, the coefficient map $r$ and the ideal $I_n$. The lower ideals and height-two example follow by substitution.
- [Strickland · Morava E-theory of symmetric groups (1998)](https://arxiv.org/pdf/math/9801125#page=3) — §2, p. 3 of the linked version, with the degree-two generator called $u$.
- [Rognes · Chromatic Homotopy Theory, Chapter 11, Morava K- and E-Theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/gamle-undervisningsressurser/varen-2023/documents/mat9580v23morava.pdf#page=7) — Definition 3.2 for the Johnson–Wilson ring.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=374) — (A2.2.1)–(A2.2.4), including the two formulas for $\ell_1$ and the congruence modulo $p$.
- [Goerss, Henn, Mahowald, and Rezk · On Hopkins’ Picard groups for the prime 3 and chromatic level 2 (2015)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/ghmr2.pdf#page=3) — §2.1, the first $p$-series before (2.1), for the Araki convention.
