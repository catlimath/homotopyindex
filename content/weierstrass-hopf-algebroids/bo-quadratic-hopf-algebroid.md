---
title: 'The Hopf algebroid of ko from X(2): (Z[b], Z[b,r]/(r^2 + br)) with b -> b + 2r'
kind: Cooperations
objects:
  - ko-connective
aliases:
  - bo Hopf algebroid
  - ko Hopf algebroid
  - X(2)_* bo
  - X(2) homology of ko
  - stack of bo
  - quadratic curve Hopf algebroid
  - y = x^2 + bx + c
related:
  - weierstrass-hopf-algebroid
  - ko-connective-coefficients
names:
  - Hopf algebroid of connective real K-theory
  - X(2) homology of ko
  - quadratic curve Hopf algebroid for ko
  - coproduct of the coordinate translation in the quadratic Hopf algebroid for ko
  - name: ku cover of ko
    heading: The $\mathrm{ku}$ cover
  - name: cohomology of the quadratic Hopf algebroid
    heading: Cohomology
index:
  - faithfully flat descent
  - right unit
  - primitive elements
  - change of coordinates
---

# The quadratic Hopf algebroid for $\mathrm{ko}$

## Result

For Ravenel's Thom spectrum $X=X(2)$, the first two terms of the $X$-based resolution of $\mathrm{ko}$ give the graded Hopf algebroid
$$
\begin{aligned}
A&=\pi_*(\mathrm{ko}\otimes X)=\mathbb Z[b,c],\\
\Gamma&=\pi_*(\mathrm{ko}\otimes X\otimes X)=A[u],\\
|b|&=|u|=2,\qquad |c|=4.
\end{aligned}
$$ {.primary}
An arrow substitutes $x+u$ for $x$ in $x^2+bx+c$. The left unit is inclusion, and the right unit and coproduct are
$$
\begin{aligned}
\eta_R(b)&=b+2u,\\
\eta_R(c)&=c+bu+u^2,\\
\psi(u)&=u\otimes1+1\otimes u.
\end{aligned}
$$ {.computation}
The counit sets $u=0$, and inversion exchanges the units and sends $u$ to $-u$.

Removing the zero scheme of the quadratic from $\mathbb P^1$ gives a group with identity $\infty$. Over an algebraically closed field it is multiplicative for distinct roots and additive for a double root. Inverting the discriminant $D=b^2-4c$ selects the distinct-root locus for $\mathrm{KO}$.

## Details

### The $\mathrm{ku}$ cover {.paragraph}

After a faithfully flat extension if necessary, we can choose a root and translate it to zero. The arrows between the resulting equations $x^2+bx=0$ need not preserve the chosen root. This gives the equivalent presentation
$$
\begin{aligned}
B&=\pi_*\mathrm{ku}=\mathbb Z[b],\\
\Sigma&=\pi_*(\mathrm{ku}\otimes_{\mathrm{ko}}\mathrm{ku})
       =B[u]/(u^2+bu),\\
\eta_R(b)&=b+2u,\qquad D\longmapsto b^2.
\end{aligned}
$$ {.computation}
Here $b$ is a Bott generator. The other structure maps descend unchanged. The arrow ring is free over $B$ on $1,u$. After inverting $b$, the two roots $u=0,-b$ split $\Sigma[b^{-1}]$ into two copies of $B[b^{-1}]$. The corresponding arrows are the identity and complex conjugation, sending $b$ to $b$ and $-b$, respectively.

### Explanation {.explanation}

Adjoining a root gives the free rank-two extension $A\to A[w]/(w^2+bw+c)$. Substituting $x+w$ for $x$ gives $x^2+(b+2w)x$. Between two equations with zero constant term both $c$ and $\eta_R(c)$ vanish, giving $u^2+bu=0$.

This double cover corresponds to complexification $\mathrm{ko}\to\mathrm{ku}$. By Wood's theorem, $\mathrm{ku}\simeq\mathrm{ko}\otimes C\eta$ as a $\mathrm{ko}$-module, where $C\eta$ is the cofiber of $\eta$.

### Cohomology {.paragraph}

In either presentation the Adams–Novikov $E_2$-term for $\mathrm{ko}$ is
$$
\begin{aligned}
E_2^{*,*}&=\operatorname{Ext}^{*,*}_{(A,\Gamma)}(A,A)
      =\mathbb Z[D,\eta]/(2\eta),\\
|D|&=(0,4),\qquad |\eta|=(1,2),\qquad \eta=[u].
\end{aligned}
$$
The bidegrees are filtration and internal degree. The differential $d_3(D)=\eta^3$ gives $E_4=E_\infty$. The classes $2D$ and $D^2$ detect generators of $\pi_4\mathrm{ko}$ and $\pi_8\mathrm{ko}$, respectively.

### Explanation {.explanation}

In the $\mathrm{ku}$ presentation the normalized cobar group in filtration $f$ is free over $B$ on the word $[u|\cdots|u]$ of length $f$. Since $u$ is primitive, the differential applies $d=\eta_R-\eta_L$ to the coefficient and appends the word. The relation $u^2=-bu$ gives $(b+2u)^2=b^2$, so
$$
d(b^{2j})=0,\qquad d(b^{2j+1})=2b^{2j}[u]
\quad (j\geq0).
$$
In each filtration the cycles are multiples of the word over $\mathbb Z[D]$, with $D=b^2$. In positive filtration the boundaries are twice these cycles. The word of length $f$ represents $\eta^f$.

Since $\pi_3\mathrm{ko}=0$ and $\eta$ survives, $\eta^3$ must be hit. The only possible source is $D$ under $d_3$.

### Example. From cubics to quadratics

For $y^2+bxy=x^3-cx^2$ the tangent slopes at the origin satisfy $z^2+bz+c=0$. Substituting $y+ux$ for $y$ translates $z$ by $u$. Restricting the [Weierstrass Hopf algebroid](#reference/weierstrass-hopf-algebroids?at=weierstrass-hopf-algebroid) to these cubics and changes fixing the origin gives the specialization
$$
\begin{aligned}
(a_1,a_2,a_3,a_4,a_6)&\longmapsto (b,-c,0,0,0),\\
(r,s,t)&\longmapsto (0,u,0),\\
(c_4,c_6,\Delta)&\longmapsto (D^2,-D^3,0).
\end{aligned}
$$

On $E_2$ this specialization sends the class $[s]$ detecting $\eta$ in $\mathrm{tmf}$ to the class $[u]$ detecting $\eta$ in $\mathrm{ko}$. It sends $[r]$ to zero.

## Sources

- [Hopkins, notes by Hill · From spectra to stacks (2014)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/TMF-DFHH.pdf#page=127) — §3.2, Proposition 3.1, Corollary 3.2, and the degree-two cover. The relation $u^2+bu=0$ follows from the translation formula immediately before the reduced presentation
- [Mathew · The homology of tmf, v1 (preprint, 2013)](https://arxiv.org/pdf/1305.6100v1#page=19) — §§3.6–3.7, especially Propositions 3.24–3.25, with $\mathrm{bo}=\mathrm{ko}$
- [Devalapurkar · Spherochromatism in representation theory and arithmetic geometry (2025)](https://sanathdevalapurkar.github.io/files/thesis.pdf#page=34) — Examples 2.2.3–2.2.4, with $r=-u$
- [Hopkins · Complex oriented cohomology theories and the language of stacks (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/coctalos.pdf#page=37) — Theorems 12.1 and 12.7. The normalized cobar calculation above gives the same cohomology
- [Bunke and Naumann · Secondary invariants for string bordism and tmf (preprint, 2010)](https://epub.uni-regensburg.de/15921/1/MP111.pdf#page=35) — §5.5, the differential and chart following (41)
- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://arxiv.org/pdf/math/0311328#page=5) — §3. The singular cubic example follows by direct substitution
