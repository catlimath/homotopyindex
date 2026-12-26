---
kind: Cohomology
objects:
  - bspin
  - kn
  - bu
aliases:
  - K(1)^*(BSpin)
  - K(2)^*(BSpin)
  - Morava K cohomology ring of BSpin at 2
  - Chern classes on spin tori
  - $K(n)^*(B\mathrm{Spin})$ at $p=2$, $n=1,2$ · Chern classes on tori
related:
  - bspin-low-height-morava-k-homology
  - bu-general-cohomology
family:
  space: bspin
  theory: kn
  variance: Cohomology
  primes:
    - 2
  heights:
    - 1
    - 2
  degrees: all
names:
  - K(1) cohomology of BSpin at 2
  - K(2) cohomology of BSpin at 2
  - low height Morava K theory of BSpin
  - Detection on products of spin circles in K(1) and K(2) cohomology of BSpin at 2
index:
  - term: torus detection
    principal: true
  - Chern class
  - complexification
  - formal inverse
title: $K(1)$- and $K(2)$-cohomology of $B\mathrm{Spin}$ at $p=2$
---

# $K(1)$- and $K(2)$-cohomology of $B\mathrm{Spin}$ at $p=2$

## Result

Let $K=K(h)$ at $p=2$ with $h=1$ or $2$, equipped with the Honda coordinate. For the universal stable spin bundle $V$ we have

$$
\begin{gathered}
K^*(B\mathrm{Spin})\cong K^*[[c_2,c_4,c_6,\ldots]],
\\
c_{2j}=c_{2j}^K(V\otimes\mathbb C),\quad |c_{2j}|=4j.
\end{gathered}
$$ {.primary}

Here $K^*=\mathbb F_2[v_h^{\pm1}]$ with $|v_h|=-2(2^h-1)$. We give $c_{2j}$ weight $j$ and complete by total weight in each cohomological degree.

## Details

### Restriction to $(BS^1)^m$ {.paragraph}

Consider the maximal torus $S^1\subset\mathrm{Spin}(3)$. On $BS^1$ the vector bundle splits as a trivial line and the real plane underlying $L^2$, where $L$ is the universal complex line. Writing $x=c_1^K(L)$ and $F$ for the formal group law, we see that the two nontrivial roots of the complexification are $s=[2]_F(x)=v_hx^{2^h}$ and $[-1]_F(s)$.

Let $\iota_m:(BS^1)^m\to B\mathrm{Spin}$ classify the Whitney sum of $m$ such bundles, one from each factor. The restrictions $\iota_m^*$ are jointly injective, and with $s_i=[2]_F(x_i)$ the total Chern class restricts as follows.

$$
\sum_{j\ge0}\iota_m^*c_j^K(V\otimes\mathbb C)T^j
=\prod_{i=1}^m(1+s_i T)(1+[-1]_F(s_i)T).
$$

For $N=2^{h+1}$, the [homology generators](#reference/homology-bspin?at=bspin-low-height-morava-k-homology) $b_{Nj}$ come from the classes dual to $x^{Nj}$ on $BS^1$. Pairing $a\in K^*(B\mathrm{Spin})$ with a product of generators therefore extracts a coefficient of its restriction.

$$
\langle a,b_{Nj_1}\cdots b_{Nj_m}\rangle
=[x_1^{Nj_1}\cdots x_m^{Nj_m}]\,\iota_m^*a .
$$

### Explanation {.explanation}

Since the homology product is induced by Whitney sum, the formula for the pairing follows by naturality. The monomials in the $b_{Nj}$ form a $K_*$-basis, so by graded-field duality a class is determined by the indicated coefficients of its restrictions. All the groups here are concentrated in even degrees, so the odd operation measuring the failure of commutativity of $K$ at $p=2$ vanishes.

To see why the even Chern classes suffice, consider the contribution of the $i$-th copy of $BS^1$ to the total Chern class. The coefficient of $T$ is $s_i+[-1]_F(s_i)$, of order at least $N$ in $x_i$ since the linear terms in $s_i$ cancel. The coefficient of $T^2$ begins with $v_h^2 x_i^N$. To obtain $T^{2j}$ we must use at least $j$ factors, and if we use exactly $j$, we must take the quadratic term from each. Thus $\iota_m^*c_{2j}$ vanishes in total $x$-degrees below $Nj$ and has degree-$Nj$ part

$$
v_h^{2j}\sigma_j(x_1^N,\ldots,x_m^N),
$$

where $\sigma_j$ is the $j$-th elementary symmetric function.

If we give $b_{Nj}$ weight $j$ as well, it follows that a Chern monomial pairs trivially with homology monomials of smaller weight. Between monomials of the same weight $k$ the pairing matrix is $v_h^{2k}$ times the change of basis from products of elementary symmetric functions to monomial symmetric functions. Since $v_h$ is a unit, we can therefore expand any functional uniquely in Chern monomials by solving for its coefficients one weight at a time. Conversely, any such series defines a functional, since only finitely many terms contribute to a given pairing. As the restrictions $\iota_m^*$ detect classes and preserve products, multiplication of series agrees with the cup product.

### Example. Restriction of $c_2$ to $BS^1$

The ordinary Euler class of the plane underlying $L^2$ is $2c_1(L)$, which vanishes mod $2$. In Morava $K$-theory, $\iota_1^*c_2=s[-1]_F(s)$ begins with $v_1^2x^4$ at height one and $v_2^2x^8$ at height two. Thus $\langle c_2,b_N\rangle=v_h^2$.

## Sources

- [N. Kitchloo and G. Laures · Real Structures and Morava K-Theories (2002)](https://math.jhu.edu/~nitu/papers/fulltext-1.pdf#page=3) — Theorem 1.2(i) and §3, p. 208, for the homology basis. The Chern-class presentation is deduced here.
- [G. Laures · Characteristic classes in TMF of level Γ₁(3) (2014)](https://arxiv.org/pdf/1304.3588#page=9) — Theorem 3.6 and Corollary 3.7 on detection by tori.
- [N. Kitchloo, G. Laures, and W. S. Wilson · The Morava K-theory of spaces related to BO (2004)](https://math.jhu.edu/~wsw/papers2/math/42-kn-bo-K1L1W-2004.pdf#page=27) — §5.2 on commutativity in even degree.
