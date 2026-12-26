---
title: '$\pi_*((KU_p^\wedge)^{tC_p})$ for the trivial action, before and after $K(1)$-localization'
group: Stabilizer groups and local spheres
keywords: 'Tate construction complex K theory KU BCp Euler class blueshift trivial action K(1)'
objects: [ku-periodic, ku-p-complete, kn, bcp]
alsoIn: [groups]
legacy: proposal
names:
  - Inverting $z$ in $E^*(BC_p)$
  - Tate fixed points for the trivial C_p action
  - Tate construction of a complex oriented spectrum with trivial C_p action
  - name: Tate of Morava K theory
    heading: Example. Morava $K$-theory
  - name: Tate construction of Morava K theory with trivial C_p action
    heading: Example. Morava $K$-theory
  - Euler class inversion in the Tate construction
  - Image and kernel of the norm for a trivial cyclic action
  - Inverting z in the cohomology of BCp
  - Tate cohomology of complex oriented spectra
  - Tate fixed points of KU for the trivial action
  - name: Tate construction of p complete KU with trivial cyclic action
    heading: Example. $\mathrm{KU}_p^\wedge$
  - name: homotopy groups of the C_p Tate construction on p-completed KU
    heading: Example. $\mathrm{KU}_p^\wedge$
index:
  - term: Tate construction
    principal: true
  - chromatic blueshift
  - Tate vanishing
  - Euler class
  - cyclotomic polynomial
---

# $E^{tC_p}$ for the trivial action

## Result

Let $E$ be a complex-oriented ring spectrum with trivial $C_p$-action. Write $z\in E^2(BC_p)$ for the restriction of $t=c_1^E(L)$ along $BC_p\to BS^1\simeq\mathbb{CP}^\infty$, where $L$ is the tautological line bundle.

On homotopy groups, the map $E^{hC_p}\to E^{tC_p}$ inverts $z$. Suppose $E$ is homotopy commutative with formal group law $F$. If $[p]_F(z)$ is a nonzerodivisor in $E_*[[z]]$, the [calculation of $E^*(BC_p)$](#reference/cohomology-bcp?at=bcp-general-cohomology) gives
$$\begin{aligned}
\pi_*(E^{hC_p})\cong E^*(BC_p)&\longrightarrow\pi_*(E^{tC_p})\\
E_*[[z]]/([p]_F(z))&\longrightarrow E_*((z))/([p]_F(z)),
\end{aligned}$$ {.primary}
where $E_*((z))=E_*[[z]][z^{-1}]$.

In general, the cofiber sequence for the norm gives the exact sequence
$$E_q(BC_p)\xrightarrow{\mathrm{Nm}}E^{-q}(BC_p)
\longrightarrow\bigl(E^*(BC_p)[z^{-1}]\bigr)^{-q}
\xrightarrow{\partial} E_{q-1}(BC_p)\xrightarrow{\mathrm{Nm}} E^{1-q}(BC_p).$$

In particular, $x\in E^*(BC_p)$ is a norm if and only if $z^m x=0$ for some $m\ge1$. The kernel of the norm on $E_{q-1}(BC_p)$ consists of the boundaries of the fractions $a/z^m$ with $a\in E^{2m-q}(BC_p)$. Two fractions have the same boundary precisely when their difference comes from $E^{-q}(BC_p)$.

## Details

### Explanation {.explanation}

Let $V=\mathbb C$ with $C_p\subset S^1$ acting by multiplication. Its unit spheres $S(mV)$ are free $C_p$-spaces with union $EC_p$. In the cofiber sequence
$$E\otimes\Sigma^\infty_+ S(mV)\longrightarrow E\longrightarrow E\otimes S^{mV},$$
the first term is built from finitely many free orbits of $E$, so its norm is an equivalence. On taking homotopy fixed points, the Thom isomorphism identifies the second map with multiplication by $z^m$. In degree $q$ this gives
$$E_q(S(mV)/C_p)\longrightarrow E^{-q}(BC_p)\xrightarrow{z^m} E^{2m-q}(BC_p).$$
The first map is induced by $S(mV)/C_p\to BC_p$ followed by the norm. On the right the transition maps multiply by $z$, so $a\in E^{2m-q}(BC_p)$ represents $a/z^m$ in the colimit. On the left the colimit gives the norm on $E_q(BC_p)$.

### Example. Morava $K$-theory

Let $C_p$ act trivially on $K(n)$, with $n\ge1$. In the usual coordinate the $p$-series is $v_n z^{p^n}$ with $v_n$ a unit, so $z^{p^n}=0$ in $K(n)^*(BC_p)$. Every class is a norm. In fact,
$$K(n)^{tC_p}\simeq0,\qquad
\mathrm{Nm}\colon K(n)_q(BC_p)\xrightarrow{\ \cong\ }K(n)^{-q}(BC_p).$$

### Example. $\mathrm{KU}_p^\wedge$

For the trivial $C_p$-action on $\mathrm{KU}_p^\wedge$, inverting $z$ gives a field in degree zero. Let $u\in\pi_2\mathrm{KU}$ be the Bott class, $L$ the restriction of the tautological line bundle to $BC_p$, and $\zeta_p$ a primitive $p$th root of unity. For the orientation $z=u^{-1}([L]-1)$ the [degree-zero coordinate](#reference/cohomology-bcp?at=bcp-ku-cohomology) is $w=uz=[L]-1$. In this coordinate the localization map is
$$\begin{aligned}
\pi_*\bigl((\mathrm{KU}_p^\wedge)^{hC_p}\bigr)
&\longrightarrow\pi_*\bigl((\mathrm{KU}_p^\wedge)^{tC_p}\bigr)\\
\bigl(\mathbb Z_p[[w]]/((1+w)^p-1)\bigr)[u^{\pm1}]
&\longrightarrow \mathbb Q_p(\zeta_p)[u^{\pm1}]\\
[L]&\longmapsto \zeta_p\\
u&\longmapsto u.
\end{aligned}$$
The image of the norm in degree zero is the $\mathbb Z_p$-span of the regular representation $1+[L]+\cdots+[L]^{p-1}$. The Tate spectrum in this example [vanishes after $K(1)$-localization](#reference/chromatic-tate-fixed-points?at=kn-tate-finite&heading=Example.+The+trivial+action+on+%24%5Cmathrm%7BKU%7D_p%5E%5Cwedge%24).

### Explanation {.explanation}

The relation $(1+w)^p-1=w\Phi_p(1+w)$ reduces after inversion to the cyclotomic relation $\Phi_p(1+w)=0$. The quotient $\mathbb Z_p[[w]]/(\Phi_p(1+w))$ is $\mathbb Z_p[\zeta_p]$, with $w=\zeta_p-1$ a uniformizer. Inverting it gives $\mathbb Q_p(\zeta_p)$. The kernel of evaluation is generated by $\Phi_p(1+w)$, and $w\Phi_p(1+w)=0$, so its elements are precisely the $\mathbb Z_p$-multiples of $\Phi_p(1+w)$.

## Sources

- [Greenlees–May · Generalized Tate cohomology (1995)](https://www.math.uchicago.edu/~may/PAPERS/Tate.pdf#page=103) — Corollary 16.3 and (16.4)–(16.6), Euler class localization.
- [Ando–Morava–Sadofsky · Completions of Z/(p)-Tate cohomology of periodic spectra (1998)](https://arxiv.org/pdf/math/9808141#page=6) — §2, Lemma 2.1 and (2.2), Laurent series presentation.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=15) — Example I.2.3(iii) for periodic complex $K$-theory. The displayed map for $p$-complete coefficients and the $K(n)$ calculation are specializations of Euler class localization.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=24) — Lemma I.3.8(i)–(ii). The finite sphere calculation follows by naturality of the norm and the Thom isomorphism. The descriptions of the image and kernel follow by exactness.
- [Hopkins–Kuhn–Ravenel · Morava K-theories of classifying spaces and generalized characters for finite groups (1991)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/barc.pdf#page=8) — (2.2) and Proposition 2.3 for the $p$-series and $K(n)^*(BC_p)$.
