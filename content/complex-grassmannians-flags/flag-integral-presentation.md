---
kind: Cohomology
objects:
  - flag-manifold
  - grassmannian
  - hz
aliases:
  - cohomology of the complete flag manifold
  - cohomology of the flag variety
  - H^*(U(n)/T;Z)
  - coinvariant algebra
  - Borel presentation flag manifold
  - Schubert polynomials
  - cohomology of partial flag manifolds
  - cohomology of Fl(3)
  - The integral cohomology of complete and partial complex flag manifolds
  - H^*(Fl(n);Z) · Coinvariant presentation, Schubert polynomials and partial flags
  - 'The projection $Fl(n)\to Gr(k,n)$: pullback of Chern and Schubert classes'
  - Fl(n) → Gr(k,n) · Pullback of Chern and Schubert classes
  - flag manifold to Grassmannian
  - projection from flags to Grassmannian
  - Fl(n) -> Gr(k,n)
  - pullback of Schubert classes to the flag manifold
  - Grassmannian permutation
  - Schur polynomial as Schubert polynomial
related:
  - gr-complex-oriented-cohomology
names:
  - integral cohomology of complex flag varieties
  - H^*(Fl(n); Z)
  - coinvariant ring of a complete flag variety
  - integral cohomology of a full complex flag bundle
  - Schubert polynomial basis in the complete flag manifold Fl(3)
  - partial flag manifold integral cohomology presentation
  - restriction of Grassmannian Schubert classes to the flag manifold
  - name: cohomology pullback along Fl(n) to Gr(k,n)
    heading: Pullback from the Grassmannian
  - name: Grassmannian permutation corresponding to a Schubert partition under flag pullback
    heading: Pullback from the Grassmannian
index:
  - term: coinvariant algebra of the symmetric group
    principal: true
  - Schubert polynomials
  - divided difference operators
  - projective bundle theorem
  - tautological flag
  - Grassmannian permutation
  - Chern roots
arrows:
  - from: flag-manifold
    to: grassmannian
    role: named
title: Complete flags $\mathrm{Fl}(n)$
---

# Complete flags $\mathrm{Fl}(n)$

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum with $R=E^*(\mathrm{pt})$. On $\mathrm{Fl}(n)=U(n)/U(1)^n$ write $0=V_0\subset V_1\subset\cdots\subset V_n=\mathbb C^n$ for the tautological flag, where $\dim V_i=i$. The classes $x_i=c_1(V_i/V_{i-1})$ in degree two generate the ring

$$
E^*(\mathrm{Fl}(n))
\cong R[x_1,\ldots,x_n]/(e_1(x),\ldots,e_n(x)).
$$ {.primary}

Here the $e_j$ are the elementary symmetric polynomials. The $n!$ monomials $x_1^{a_1}\cdots x_n^{a_n}$ with $0\le a_i\le {n-i}$ form an $R$-basis.

## Details

### Flag bundles and root order {.paragraph}

For a rank-$n$ complex bundle $V\to B$, the ring $E^*(\mathrm{Fl}(V))$ has the same monomial basis over $E^*(B)$, with relations $e_j(x)=c_j(V)$ for $1\le j\le n$. In the quotient flag $Q_i=V/V_{n-i}$ the kernel of $Q_i\to Q_{i-1}$ has first Chern class $x_{n+1-i}$.

### Pullback from the Grassmannian {.paragraph}

The projection $\pi\colon\mathrm{Fl}(n)\to\mathrm{Gr}(k,n)$ sends a flag to $V_k$. Under pullback the first $k$ roots belong to the tautological bundle $S$ and the remaining roots to the quotient $Q$, giving an injection

$$
\begin{aligned}
\pi^*\colon E^*(\mathrm{Gr}(k,n))&\hookrightarrow E^*(\mathrm{Fl}(n)),\\
c_i(S)&\longmapsto e_i(x_1,\ldots,x_k),\\
c_j(Q)&\longmapsto e_j(x_{k+1},\ldots,x_n).
\end{aligned}
$$

In ordinary mod-$p$ cohomology we can therefore substitute $x_i+x_i^p$ for each $x_i$ to compute Steenrod operations on either space. This gives the total reduced power at odd primes and the total Steenrod square at $p=2$.

### Explanation {.explanation}

Once we have chosen $V_{i-1}$, choosing $V_i$ amounts to choosing a line in $\mathbb C^n/V_{i-1}$. The projective bundle theorem gives the stated basis, and the Whitney sum formula gives $\prod_i(1+x_i t)=1$. These are all the relations, since factoring $u^n=\prod_i(u-x_i)$ amounts to adjoining roots of monic polynomials of degrees $n,n-1,\ldots,1$ in succession, with the same basis.

Over $\mathrm{Gr}(k,n)$ we can instead choose flags in $S$ and $Q$ separately. This makes $E^*(\mathrm{Fl}(n))$ free over $E^*(\mathrm{Gr}(k,n))$ on a basis containing $1$, so $\pi^*$ is injective. The substitution formula follows from the action on first Chern classes and the Cartan formula.

### Example. $\mathrm{Fl}(3)$

The integral hyperplane class on $\mathrm{Gr}(1,3)$ pulls back to $-x_1=x_2+x_3$. Substituting $x_3=-x_1-x_2$ leaves $x_1^3=0$ and $x_2^2=-x_1^2-x_1x_2$. Thus $\mathrm{Sq}^2$ is an isomorphism from degree two to degree four in mod-$2$ cohomology, with

$$
\mathrm{Sq}^2 x_1=x_1^2,\qquad \mathrm{Sq}^2 x_2=x_1^2+x_1x_2.
$$

## Sources

- [N. P. Strickland · Common subbundles and intersections of divisors (2002)](https://arxiv.org/pdf/math/0011123) — Proposition 7.1, Remark 7.2, and the proof of Proposition 7.3 for even periodic theories. The same projective bundle argument gives the graded result and the pullback.
- [S. Kaji and S. Theriault · Suspension splittings and self-maps of flag manifolds (2018)](https://arxiv.org/pdf/1802.01809) — Example 5.1 for $\mathrm{Fl}(3)\cong SU(3)/T^2$ and the Steenrod squares.
