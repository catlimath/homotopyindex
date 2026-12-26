---
kind: Homology
objects:
  - real-projective
  - finite-abelian
  - en
  - kn
names:
  - Morava E-homology of elementary abelian 2-groups
  - Morava K-homology of products of infinite real projective spaces
title: $K(h)$-homology and completed $E_h$-homology of $(\mathbb{RP}^\infty)^r$
---

# $K(h)$-homology and completed $E_h$-homology of $(\mathbb{RP}^\infty)^r$

## Result

Let $V=(C_2)^r$ and $BV=(\mathbb{RP}^\infty)^r$. At $p=2$ and height $h\ge1$, write $E=E_h$ and $E_*^\vee(X)=\pi_* L_{K(h)}(E\otimes\Sigma^\infty_+X)$ for completed $E$-homology. Both $K(h)$-homology and completed $E$-homology are free of rank $2^{hr}$ over their respective coefficient rings.

$$
\begin{aligned}
K(h)_*(BV)&=K(h)_*\{b_{\mathbf a}:0\le a_i<2^h\},\\
E_*^\vee(BV)&=E_*\{b_{\mathbf a}:0\le a_i<2^h\},\\
|b_{\mathbf a}|&=2(a_1+\cdots+a_r).
\end{aligned}
$$ {.primary}

In either theory write $z_i$ for the first Chern class of the complexified tautological line from the $i$th factor. The basis element $b_{\mathbf a}$ is dual to the monomial $z^{\mathbf a}=\prod_i z_i^{a_i}$. In this basis the diagonal and the Pontryagin product satisfy

$$
\begin{aligned}
\langle z^{\mathbf i}\otimes z^{\mathbf j},\Delta b_{\mathbf a}\rangle
&=[z^{\mathbf a}]z^{\mathbf i+\mathbf j},\\
\langle z^{\mathbf c}, b_{\mathbf a}*b_{\mathbf b}\rangle
&=[x^{\mathbf a} y^{\mathbf b}]
\prod_i (x_i+_F y_i)^{c_i}.
\end{aligned}
$$

Here $x_i$ and $y_i$ are the pullbacks of $z_i$ along the two projections from $BV\times BV$. Before extracting a coefficient, reduce the expression to the monomial basis using $[2]_F(t)=0$ in each variable $t$. In $K(h)$-cohomology this just sets $t^{2^h}=0$, so $\Delta b_{\mathbf a}=\sum_{\mathbf i+\mathbf j=\mathbf a} b_{\mathbf i}\otimes b_{\mathbf j}$.

## Details

### Explanation {.explanation}

The [first Chern classes](#reference/lens-projective-cohomology?at=elementary-two-morava-cohomology) give the stated monomial basis in cohomology. For $K(h)$ we can dualize over the graded field $K(h)_*$. For $E$ we use dualizability of the $K(h)$-local suspension spectrum of $BV_+$, which identifies completed homology with the homotopy groups of the $E$-linear dual of the cochains. Since the cochains are a finite free $E$-module, this again gives the dual basis.

The diagonal pulls back external products to cup products, while group addition pulls back $z_i$ to $x_i+_F y_i$. Pairing those pullbacks with the dual basis gives the two formulas.

### Example. The coproduct at height one

Take $E=\mathrm{KU}_2^\wedge$ with Bott class $\beta\in E_2$ and $[2]_F(t)=2t-\beta t^2$. On a single factor $z^2=2\beta^{-1}z$, so the coproduct has a term from $z^2$ as well as the terms from $1\cdot z$ and $z\cdot 1$.

$$
\Delta b_1=b_0\otimes b_1+b_1\otimes b_0+2\beta^{-1} b_1\otimes b_1.
$$

### Uncompleted $E_h$-homology of one factor {.paragraph}

Before $K(h)$-localization, the reduced $E$-homology of $\mathbb{RP}^\infty$ is concentrated in odd degrees. Writing $[2]_F(t)=\sum_{i\ge0}a_i t^{i+1}$, we have

$$
\widetilde E_*(\mathbb{RP}^\infty)
\cong\frac{E_*\{z_0,z_1,\ldots\}}
{\left\langle\sum_{i=0}^j a_i z_{j-i}\ \middle|\ j\ge0\right\rangle},
\qquad |z_j|=2j+1.
$$

Each $z_j$ is the [Gysin boundary](#reference/homology-lens-projective?at=lens-oriented-homology) of the class dual to $t^j$ and satisfies $2^{j+1}z_j=0$.

### Explanation {.explanation}

Under inclusion of finite skeleta, each $z_j$ maps to the class with the same index. Taking the colimit gives one relation for each $j\ge0$. Since $a_0=2$, we can write $2z_j$ in terms of the earlier generators, so the bound on the order follows by induction.

## Sources

- [Peterson · The Morava E-theory of Eilenberg–Mac Lane spaces (2010)](https://chromotopy.org/latex/misc/regs-report.pdf) — REGS report, §2, p. 2, for the one-factor $K(h)$ basis and coproduct.
- [Strickland · K(n)-local duality for finite groups and groupoids (2000)](https://arxiv.org/pdf/math/0011109) — preprint, §8, Definition 8.1 and the parenthetical remark on p. 25, for dualizability of the $K(h)$-local suspension spectrum.
- [Stapleton · An introduction to HKR character theory (2013)](https://arxiv.org/pdf/1308.1414) — preprint, §3, pp. 4–6, for the $E_h$-cohomology dualized here.
