---
title: E^*(BSp) · Quaternionic splitting principle
kind: Cohomology
browse: homology
objects:
  - bsp
  - cochains-bsp
  - ku-periodic
  - bu
  - torus
aliases:
  - E^*(BSp)
  - E^*BSp
  - cohomology of BSp
  - BSp cohomology ring
  - cohomology of BSp(n)
  - symplectic characteristic classes
  - $E^*(BSp)$ · Quaternionic splitting principle
  - K^0(BSp)
  - stable KU of BSp
  - $\mathrm{KU}^0(BSp)$ · Stable symplectic coordinates
  - KU^*(BSp(n))
  - K^0(BSp(n))
  - exterior powers of symplectic bundles
  - $\mathrm{KU}^0(BSp(n))$ in exterior powers
  - Even Chern classes as topological generators of complex oriented cohomology of BSp
related:
  - bsp-general-homology
  - hp-general-cohomology
  - bsp-bu-cohomology
  - ku-stable-classifying
  - ku-stable-bsu
  - ku-bsu-bsp-exterior-powers
  - bsp-characteristic-pairing
family:
  space: bsp
  theory: general
  variance: Cohomology
  degrees: all
  primes: all
names:
  - E^*(BSp(n))
  - integral cohomology of BSp and BSp(n)
  - quaternionic characteristic classes and Whitney sum
  - quaternionic splitting principle
  - Whitney sum of finite rank quaternionic bundles on BSp cohomology
  - name: KU cohomology of BSp(n)
    heading: Example. Completion in $\mathrm{KU}$-cohomology
  - name: symplectic Pontryagin classes
    heading: Ordinary cohomology
index:
  - term: symplectic characteristic classes
    principal: true
  - term: Whitney sum
    principal: true
  - quaternionic line bundle
  - elementary symmetric functions
---

# Cohomology rings and Whitney sum

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum and $R=E^*(*)$. For a quaternionic line $\mathcal H$ regarded as a complex two-plane, put $q_E(\mathcal H)=-c_2^E(\mathcal H)$. In terms of the symplectic classes $q_i$ determined by this line class, we have

$$
\begin{aligned}
E^*(B\mathrm{Sp})&=R[[q_1,q_2,\ldots]],\\
E^*(B\mathrm{Sp}(n))&=R[[q_1,\ldots,q_n]],\qquad |q_i|=4i.
\end{aligned}
$$ {.primary}

Restriction to rank $n$ sets $q_i=0$ for $i>n$. We complete both rings by weight in each degree, giving $q_i$ weight $i$. Thus in degree $d$ a monomial of weight $k$ may have any coefficient in $R^{d-4k}$.

## Details

### Restriction to lines and a maximal torus {.paragraph}

After restriction to sums of quaternionic lines $\mathcal H_j$, the classes in $E^*(B\mathrm{Sp}(n))$ are precisely the symmetric power series in $v_j=q_E(\mathcal H_j)$. Write $e_i$ for the elementary symmetric functions. On $BT^n=(\mathbb{CP}^\infty)^n$ let $x_j=c_1^E(L_j)$ for the tautological complex lines and let $y_j=[-1]_F(x_j)$ be their inverses under the formal group law $F$ of the orientation. Both pullbacks are injective and given by

$$
\begin{aligned}
(\mathbb{HP}^\infty)^n&\longrightarrow B\mathrm{Sp}(n)\\
R[[q_1,\ldots,q_n]]&\longrightarrow R[[v_1,\ldots,v_n]]\\
q_i&\longmapsto e_i(v_1,\ldots,v_n),\\[4pt]
BT^n&\longrightarrow(\mathbb{HP}^\infty)^n\\
R[[v_1,\ldots,v_n]]&\longrightarrow R[[x_1,\ldots,x_n]]\\
v_j&\longmapsto -x_jy_j.
\end{aligned}
$$ {.computation}

Even in [rank two](#reference/cohomology-bsp?at=bsp-bu-cohomology), $q_i$ can differ from $(-1)^i c_{2i}^E$ of the underlying complex bundle.

### Whitney sum {.paragraph}

For block sum $\mu\colon B\mathrm{Sp}(m)\times B\mathrm{Sp}(n)\to B\mathrm{Sp}(m+n)$ we have

$$
\mu^*q_k=\sum_{i+j=k} q_i\otimes q_j,\qquad q_0=1.
$$

Here $\otimes$ denotes the external product. Only terms with $i\le m$ and $j\le n$ contribute. Stably the same formula without the rank bounds is dual to the [Pontryagin product](#reference/homology-bsp?at=bsp-general-homology).

The rings, restriction to quaternionic lines, and Whitney sum require only a quaternionic orientation, a class $q_E\in\widetilde E^4(\mathbb{HP}^\infty)$ restricting to the suspended unit on $\mathbb{HP}^1$.

### Ordinary cohomology {.paragraph}

For any commutative ring $A$ the graded series reduce to polynomials. The roots of the underlying complex bundle $V_{\mathbb C}$ occur in pairs $x,-x$, so the symplectic Pontryagin classes satisfy $q_i=(-1)^i c_{2i}(V_{\mathbb C})$. Thus

$$
\begin{aligned}
H^*(B\mathrm{Sp};A)&=A[q_1,q_2,\ldots],\\
H^*(B\mathrm{Sp}(n);A)&=A[q_1,\ldots,q_n].
\end{aligned}
$$

The image of restriction to the torus consists of the symmetric polynomials in the $x_j^2$. Over $\mathbb F_2$ this is a proper subring of the Weyl invariants for $n\ge 1$. For instance, $x_1+\cdots+x_n$ is invariant under both permutations and sign changes, but lies outside the image.

### Explanation {.explanation}

The map $(\mathbb{HP}^\infty)^n\to B\mathrm{Sp}(n)$ is the flag bundle of ordered splittings of the universal bundle into orthogonal quaternionic lines. We can construct it by choosing one line at a time. When the orthogonal complement of the lines already chosen has rank $m$, the choice of the next line gives a projective bundle with fiber $\mathbb{HP}^{m-1}$. If $v$ is the class of this line, the powers $1,v,\ldots,v^{m-1}$ form a basis on the fiber. Indeed, for $m\ge 2$ the class $v$ lifts the degree-four generator in the skeletal spectral sequence, so all its powers survive. By the projective bundle theorem the same powers form a basis over the cohomology of the base, so pullback at each stage is injective.

Permuting the lines preserves their sum, so every class pulled back to the flag bundle is symmetric. To see that every symmetric series comes from the base, we can work backwards through the same projective bundles. At the step with fiber $\mathbb{HP}^{m-1}$, write the class as $P(v)$ for a polynomial of degree less than $m$ with coefficients from the preceding stage. On the full flag these coefficients are symmetric in the $m$ remaining variables. Since the series itself is symmetric, $P$ takes the same value at all $m$ variables.

It follows that $P$ is constant, so our class comes from the preceding stage. Indeed, the Vandermonde determinant is a product of differences of distinct variables, each a non-zero-divisor in the power series ring. Thus the values determine $P$ uniquely, without any need to divide by $m!$.

In each weight the monomials of that weight in the $e_i$ form an $R$-basis for the symmetric polynomials. The Whitney sum formula follows by evaluating $e_k$ on the combined list of variables. In particular, adding a trivial line sets the last variable to zero, so the restriction maps are surjective and there is no $\lim^1$ term in passing to $B\mathrm{Sp}$.

On the torus each quaternionic line splits over $\mathbb C$ as $L_j\oplus L_j^{-1}$, giving $v_j=-x_jy_j$. Since $-x_jy_j$ starts with $x_j^2$, distinct monomials in the $v_j$ have distinct leading monomials after substitution.

### Example. Completion in $\mathrm{KU}$-cohomology

Let $u\in\pi_2\mathrm{KU}$ be the Bott class represented by $[L]-1$ on $\mathbb{CP}^1$. The sum $\sum_{i\ge1}u^{2i}q_i$ defines a class in $\mathrm{KU}^0(B\mathrm{Sp})$. Its restriction to rank $n$ stops at $i=n$.

## Sources

- [Connell · Characteristic classes (1970)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-14/issue-3/Characteristic-classes/10.1215/ijm/1256053086.pdf#page=11) — Theorems 4.5–4.6 and 5.1, pp. 505–506, for the power series on products and the splitting principle. The descent argument above identifies the image.
- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — Theorem 1.1(a) and the formula preceding (1.2) for the line coordinate.
- [Bruner, Catanzaro, and May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=41) — Chapter IV, Theorem 2.1 and Corollary 2.5, pp. 41–45, for ordinary cohomology with $k_i=q_i$.
- [Borel · Sur la cohomologie des espaces fibrés principaux et des espaces homogènes de groupes de Lie compacts (1953)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Borel-Sur.pdf#page=86) — Proposition 29.2, Example (2), and Remark (3), pp. 199–201, on torus restriction and reduction modulo $2$.
