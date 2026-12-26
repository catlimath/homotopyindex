---
kind: Cohomology
objects:
  - grassmannian
  - flag-manifold
  - mu
  - en
  - kn
  - hz
related:
  - flag-integral-presentation
  - cp-general-cohomology
aliases:
  - complex oriented cohomology of a Grassmannian
  - E^*(Gr(k,n))
  - MU^*(Gr(k,n))
  - Morava E-cohomology of the complex Grassmannian
  - Morava E-cohomology of Gr(2,4)
  - Gr(k,infinity) cohomology
  - stable Grassmannian restriction to finite Grassmannians
  - $E^*(\mathrm{Gr}(k,n))$ for a complex orientation
  - 'The integral cohomology ring of $Gr(k,n)$: $c(S)\,c(Q)=1$'
  - H^*(Gr(k,n);Z) · Chern classes of the tautological and quotient bundles
  - cohomology ring of the Grassmannian
  - integral cohomology of the complex Grassmannian
  - H^*(Gr(k,n))
  - H^*(G(k,n);Z)
  - c(S)c(Q)=1
  - Borel presentation of Grassmannian cohomology
  - cohomology of Gr(2,4)
  - 'Products of Schubert classes: the Littlewood–Richardson rule'
  - H^*(Gr(k,n);Z) · Littlewood–Richardson rule for Schubert products
  - Littlewood-Richardson coefficients
  - Littlewood–Richardson rule Grassmannian
  - structure constants of Grassmannian cohomology
  - product of Schubert classes
  - sigma_{21}^2 in Gr(3,6)
  - 'Schubert classes in $H^*(Gr(k,n);\mathbb Z)$: Giambelli, duality and Pieri'
  - H^*(Gr(k,n);Z) · Schubert basis, Giambelli, duality and Pieri
  - Schubert classes
  - Schubert basis of the Grassmannian
  - Pieri rule
  - Pieri formula
  - Giambelli formula
  - special Schubert classes
  - lines meeting four lines
  - sigma_1^4 = 2
names:
  - generalized cohomology of a complex Grassmannian with a complex orientation
  - integral cohomology of the complex Grassmann variety
  - Chern class relations of the tautological and quotient bundles
  - integral cohomology of the complex Grassmannian
  - Grassmannian integral cohomology in Chern classes of the quotient bundle
  - ranks and point class in the integral cohomology of Gr(2,4)
  - name: Giambelli formula for Schubert classes on a Grassmannian
    heading: Chern roots and Schur polynomials
  - name: Schur polynomials in the cohomology of a Grassmannian
    heading: Chern roots and Schur polynomials
  - name: cohomology presentation of a Grassmann bundle of a complex vector bundle
    heading: Grassmann bundles
index:
  - term: total Chern class
    principal: true
  - term: Giambelli formula
    principal: true
  - Schur polynomials
  - tautological bundle
  - projective bundle theorem
  - Schubert basis
  - Grassmann bundle
  - Schubert calculus
  - Schubert variety
  - Pieri rule
  - Littlewood–Richardson rule
title: Finite Grassmannians $\mathrm{Gr}(k,n)$
---

# Finite Grassmannians $\mathrm{Gr}(k,n)$

## Result

Let $E$ be a homotopy commutative ring spectrum with a complex orientation and put $R=E^*(\mathrm{pt})$. On $\mathrm{Gr}(k,n)$, with $0\le k\le n$, the tautological bundle $S$ has rank $k$ and the quotient $Q=\mathbb C^n/S$ has rank $m=n-k$. With $c_i=c_i(S)$ and $q_j=c_j(Q)$, all relations come from equating coefficients in $c_t(S)c_t(Q)=1$, where $c_t(S)=\sum_i c_i t^i$. Thus

$$
\begin{aligned}
E^*(\mathrm{Gr}(k,n))
 &\cong R[c_1,\ldots,c_k,q_1,\ldots,q_m]/I,\\
I&=\left(\sum_{i+j=r} c_i q_j \ \middle|\ 1\le r\le n\right).
\end{aligned}
$$ {.primary}

Here $|c_i|=2i$, $|q_j|=2j$, and we take $c_0=q_0=1$ and all classes outside the rank bounds to be zero. The following $\binom nk$ monomials form an $R$-basis.

$$
c_1^{a_1}\cdots c_k^{a_k},\qquad a_i\ge 0,\qquad \sum_i a_i\le m.
$$

## Details

### Chern roots and Schur polynomials {.paragraph}

Write $x_1,\ldots,x_k$ for the Chern roots of $S$, so that $c_i=e_i(x)$ is the $i$th elementary symmetric polynomial. Since $c_t(Q)=\prod_i(1+x_i t)^{-1}$, we have $q_j=(-1)^j h_j(x)$, where $h_j$ is the complete homogeneous symmetric polynomial. Eliminating the $q_j$ gives

$$
E^*(\mathrm{Gr}(k,n))\cong R[c_1,\ldots,c_k]/(h_{m+1},\ldots,h_{m+k}).
$$

The Schur polynomials $s_\lambda(x)$ indexed by partitions with at most $k$ rows and at most $m$ columns form another $R$-basis, and those outside this rectangle vanish. For $\lambda$ in the rectangle, padded with zeros to length $k$, the ordinary integral Schubert class of complex codimension $|\lambda|$ is

$$
\sigma_\lambda=\det(q_{\lambda_i-i+j})_{1\le i,j\le k}
=(-1)^{|\lambda|}s_\lambda(x)=s_\lambda(S^\vee).
$$

The last equality uses the ordinary identity $c_1(L^\vee)=-c_1(L)$ for a line bundle $L$. For a general orientation with formal group law $F$, the Chern roots of $S^\vee$ are $[-1]_F(x_i)$.

### Grassmann bundles {.paragraph}

For a rank-$n$ complex bundle $V\to B$, the ring $E^*(\mathrm{Gr}_k(V))$ has the same generators and monomial basis over $E^*(B)$. Its relations are the coefficients of $c_t(S)c_t(Q)=c_t(V)$. For instance, for lines in a rank-two bundle the relation is $c_1(S)^2-c_1(V)c_1(S)+c_2(V)=0$.

### Explanation {.explanation}

By the Whitney sum formula there is a map from the displayed quotient by $I$ to cohomology. To see that it is an isomorphism, consider the complete flags refining a $k$-plane. Choosing flags in $S$ and $Q$ separately gives an iterated projective bundle over $\mathrm{Gr}(k,n)$. Algebraically, the relation $c_t(S)c_t(Q)=1$ factors $u^n$ into two monic polynomials of degrees $k$ and $m$ with coefficients $(-1)^ic_i$ and $(-1)^jq_j$. Adjoining the roots of both factors in order gives the presentation for the complete flag manifold. Successive division by monic polynomials gives the same free basis of monomials in the roots as the projective bundle theorem gives in cohomology. The extended map is therefore a direct sum of copies of the original map, so the original map is an isomorphism as well. Over $B$ the same proof factors $\sum_{i=0}^n(-1)^i c_i(V)u^{n-i}$, and the monomials restrict to a basis on every fiber. The Leray–Hirsch theorem therefore gives the asserted basis over $E^*(B)$.

In the series for $c_t(S)^{-1}$, vanishing of the first $k$ coefficients beyond degree $m$ forces all subsequent coefficients to vanish by the recurrence obtained by multiplying by $c_t(S)$. This gives the presentation in the $c_i$ alone. Since it is defined over $\mathbb Z$, the ordinary Schur basis and the vanishing outside the rectangle carry over by extension of scalars. By the dual Jacobi–Trudi identity, each basis element is a determinant of size at most $m$ in the elementary symmetric polynomials. Thus the displayed monomials span, and there are exactly as many as there are partitions in the rectangle.

### Example. $\mathrm{Gr}(2,4)$

The relations $h_3=h_4=0$ become

$$
c_1^3-2c_1c_2=0,\qquad c_1^4-3c_1^2c_2+c_2^2=0.
$$

Together they give $c_1^4=2c_2^2$. Thus in integral cohomology the fourth power of the Plücker hyperplane class $-c_1$ is twice the point class. Modulo $2$ this power vanishes. The [substitution on Chern roots](#reference/complex-grassmannians-flags?at=flag-integral-presentation) gives $\mathrm{Sq}^2 c_2=c_1c_2$, one of the basis monomials.

## Sources

- [N. P. Strickland · Common subbundles and intersections of divisors (2002)](https://arxiv.org/pdf/math/0011123) — Lemma 6.9, Proposition 7.3, and Remark 7.4 for even periodic theories. The graded extension and elimination follow as above.
- [A. S. Buch, A. Kresch, and H. Tamvakis · A Giambelli formula for isotropic Grassmannians (2013)](https://sites.math.rutgers.edu/~asbuch/papers/isogiam.pdf) — introduction, p. 1, formula (1) for the ordinary Grassmannian.
- [C. Lenart · The combinatorics of Steenrod operations on the cohomology of Grassmannians (1997)](https://arxiv.org/pdf/math/9707219) — §3, pp. 8–9, for the Schur basis and rectangle bound. The example follows by substitution and the Cartan formula.
