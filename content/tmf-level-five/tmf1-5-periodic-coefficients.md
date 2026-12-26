---
kind: Coefficients
objects:
  - tmf1-5-periodic
  - en
  - kn
  - morava-stabilizer
alsoIn:
  - operations
aliases:
  - TMF1(5) coefficients
  - Gamma1(5) discriminant
  - TMF1(5) diamond operator
  - Tate normal form for a point of order five
  - The periodic coefficient ring of $\mathrm{TMF}_1(5)$ and the diamond operator $\langle 2\rangle$
  - $L_{K(2)}\mathrm{TMF}_1(5)$ at $p=2$ and the order-four action on its coefficients
  - K(2)-local TMF1(5) at 2
  - C4 action on Lubin Tate deformation of a level 5 elliptic curve
  - diamond operator on the supersingular deformation parameter
related:
  - tmf0-5-invert-two
  - e2-c4-cohomology-two
names:
  - diamond operator on TMF_1(5)
  - periodic TMF_1(5) coefficient ring
  - point of order five Tate normal form and topological modular forms
  - C4 action on the level five supersingular deformation
  - K(2)-local TMF_1(5) at 2
index:
  - diamond operator
  - modular discriminant
  - even periodicity
  - level structure
  - supersingular elliptic curve
  - Lubin–Tate deformation
  - p-series
crossReferenceTitle: TMF with level $\Gamma_1(5)$ or $\Gamma_0(5)$ structure · A point of order five
title: A point of order five
---

# A point of order five

## Result

The ring of modular forms for $\Gamma_1(5)$ is polynomial on two forms $x,y$ of weight one. Over $R=\mathbb Z[1/5]$ we have
$$
\begin{gathered}
\begin{aligned}
\pi_*\mathrm{tmf}_1(5)&=R[x,y],\\
\pi_*\mathrm{TMF}_1(5)&=R[x,y,\Delta^{-1}],
\end{aligned}\\[3pt]
|x|=|y|=2,\\
\Delta=x^5y^5(x^2-11xy-y^2).
\end{gathered}
$$ {.primary}
The generators $x,y$ are the parameters in the Tate normal form of the curve with marked point $P=(0,0)$,
$$
Y^2+(x+y)XY+x^2yY=X^3+xyX^2.
$$
Thus $a_1=x+y$, $a_2=xy$, and $a_3=x^2y$. Let $d$ replace $P$ by $2P$ while keeping the invariant differential fixed. In the published calculation Behrens and Ormsby use the generator $\sigma=3\bmod 5$. Its action is inverse to pullback by $d$.
$$
\begin{aligned}
d^*\colon (x,y)&\longmapsto(-y,x),\\
\sigma=(d^{-1})^*\colon (x,y)&\longmapsto(y,-x).
\end{aligned}
$$
The two generators give the same invariants and homotopy fixed points.

## Details

### The compactification {.paragraph}

In nonnegative degrees $\pi_*\mathrm{Tmf}_1(5)$ agrees with $R[x,y]$. Its negative groups form a square-zero ideal with $R$-basis
$$
\left\{\frac{1}{x^i y^j}\ \middle|\ i,j\ge 1\right\},
\qquad \text{degree }-2i-2j-1 .
$$
The first negative class is $1/(xy)$ in stem $-5$. Multiplying a basis element by a monomial cancels common factors, with the convention that the product vanishes if either $x$ or $y$ disappears from the denominator.

### Explanation {.explanation}

Once we put $P$ at the origin with tangent $Y=0$, the condition $3P=-2P$ becomes $a_2^3+a_3^2=a_1a_2a_3$. On the smooth locus we can take $x=a_3/a_2$ and $y=a_1-x$, so the relation reads $a_2=x(a_1-x)=xy$. To move $2P=(-xy,xy^2)$ to the origin and make its tangent horizontal, substitute
$$
X=X'-xy,\qquad Y=Y'-yX'+xy^2.
$$
The new coefficients $(a_1',a_2',a_3')$ are $(x-y,-xy,xy^2)$. This change preserves the differential since
$$
\frac{dX}{2Y+(x+y)X+x^2y}
 =\frac{dX'}{2Y'+(x-y)X'+xy^2}.
$$
Thus $x'=a_3'/a_2'=-y$ and $y'=a_1'-x'=x$. Pullback along $P\mapsto 3P$ gives the inverse action because $3\cdot2\equiv1\pmod5$.

The compactification is $\mathbb P^1_R$ with Hodge bundle $\mathcal O(1)$. On the overlap of the standard charts, a Laurent monomial of weight $k$ represents a nonzero class in $H^1(\mathcal O(k))$ precisely when both exponents are negative, since otherwise it extends to one of the charts. The global sections are the homogeneous polynomials of weight $k$.

In the descent spectral sequence $H^s(\mathcal O(k))$ contributes to stem $2k-s$. Only filtrations zero and one occur, so there are no differentials and any two classes in filtration one have zero product. The connective cover retains the polynomials, while removing the cusps inverts $\Delta$.

### The supersingular point at $p=2$ {.paragraph}

Since $x$ and $y$ are both units on the smooth locus, we may use $x$ as a periodicity generator and $b=-y/x$ as a coordinate in degree zero. Then
$$
\begin{aligned}
\pi_0\mathrm{TMF}_1(5)
 &=R[b,b^{-1},(b^2-11b-1)^{-1}],\\
\pi_{2k}\mathrm{TMF}_1(5)
 &=x^k\,\pi_0\mathrm{TMF}_1(5),\qquad k\in\mathbb Z.
\end{aligned}
$$
At $p=2$ the unique supersingular point is $b=1$ over $\mathbb F_2$. The $K(2)$-localization of $\mathrm{TMF}_1(5)$ is the height-two Lubin–Tate spectrum for the formal group of the curve $Y^2-Y=X^3-X^2$ at this point, with coefficients
$$
\pi_*L_{K(2)}\mathrm{TMF}_1(5)
 \cong\mathbb Z_2[[b-1]][x^{\pm1}].
$$
Both generators send $b$ to $-1/b$. On the periodicity generator they act by $d^*x=bx$ and $\sigma x=-bx$, even after completion at $(2,b-1)$.

### Explanation {.explanation}

After scaling $x$ to $1$, the Weierstrass coefficients are $a_1=1-b$ and $a_2=a_3=-b$. In characteristic two the $2$-series in the coordinate $z=-X/Y$ begins
$$
[2](z)=(b-1)z^2+b^2z^4+\cdots.
$$
Thus the formal group has height one away from $b=1$ and height two there, since the quadratic term vanishes and the quartic coefficient is a unit at that point. Completing the degree-zero ring at $(2,b-1)$ gives the deformation ring $\mathbb Z_2[[b-1]]$.

## Sources

- [Behrens and Ormsby · On the homotopy of $Q(3)$ and $Q(5)$ at the prime 2 (2016)](https://msp.org/agt/2016/16-5/agt-v16-n5-p01-s.pdf#page=9) — Theorem 1.1.1, (1.1.8)–(1.1.9), Corollaries 1.1.10–11, and Lemma 2.1.1, with $x=u$ and $y=a_1-u$. See p. 2474 for the choice of generator. Formula (2.1.2) gives $\sigma$. The coordinate change above computes the fixed-differential pullback $d^*$ directly.
- [Kodjabachev · Equivariant Gorenstein duality (2018)](https://etheses.whiterose.ac.uk/id/eprint/24791/1/kodjabachev-thesis.pdf#page=99) — thesis, Lemmas 7.1.1–3 for the polynomial ring and action.
- [Meier · Additive decompositions for rings of modular forms (2022)](https://ems.press/content/serial-article-files/26653?nt=1#page=11) — Example 2.5 for the integral projective line.
- [Meier · Topological modular forms with level structure: decompositions and duality (2022)](https://arxiv.org/pdf/1806.06709#page=29) — proof of Lemma 5.11 for the degree of the Hodge bundle. The negative groups follow by the two-chart calculation above.
