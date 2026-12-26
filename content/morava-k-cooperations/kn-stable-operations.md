---
kind: Cooperations
objects:
  - kn
  - bp
aliases:
  - K(n)^*K(n)
  - stable Morava K operations
  - graded dual of Morava K cooperations
  - Stable operations $K(n)^*K(n)$
related:
  - morava-k-coefficients
names:
  - Coproduct on the exterior generators of Morava K cooperations
  - Coproduct in K(n)_*K(n)
  - name: Composition of stable Morava K operations
    heading: Stable operations
  - name: Composition Morava K
    heading: Stable operations
  - name: K(n)^*K(n)
    heading: Stable operations
  - name: stable operations in Morava K-theory
    heading: Stable operations
  - name: Composition of the first Bockstein and the operation dual to t1
    heading: Example. The first odd generators
index:
  - Kronecker pairing
  - Morava stabilizer algebra
  - coproduct
  - stable cohomology operations
title: Coproduct and stable operations in Morava $K$-theory
---

# Coproduct and counit

## Result

Let $n\ge1$ and $R=K(n)_*=\mathbb F_p[v_n^{\pm1}]$. Both units agree on $R$. The coproduct inserts the unit between the factors of $K(n)\otimes K(n)$. Multiplication induces the counit, dual to the identity operation.

Both maps are multiplicative for $\Gamma=K(n)_*(K(n)^{\mathrm{op}})$. At odd primes this is the usual product. At $p=2$ it is the product with [$a_{n-1}^2=t_n$](#reference/morava-k-cooperations?at=kn-kn-odd).

Let $F$ be the formal group law of the standard $\mathrm{BP}$-orientation, with $[p]_F(X)=v_nX^{p^n}$. The universal strict automorphism over $\Sigma(n)$ is $f(X)=\sum_{j\ge0}^F t_jX^{p^j}$, with $t_0=1$ and addition by $+_F$. Applying $\Delta$ to the coefficients of $f$ and to the [odd generators](#reference/morava-k-cooperations?at=kn-bocksteins) $a_k$ for $0\le k<n$ gives

$$
\begin{aligned}
(\Delta f)(X)
  &=\sum_{i,j\ge0}^{F}(t_i\otimes t_j^{p^i})X^{p^{i+j}},\\
\Delta(a_k)&=1\otimes a_k+
  \sum_{i=0}^k a_i\otimes t_{k-i}^{p^i}.
\end{aligned}
$$ {.primary}

The counit kills all $a_i$ and all $t_j$ with $j>0$. At $p=2$ the two products give the same basis of monomials squarefree in the $a_i$. On each basis element the coproduct is the product of the individual coproducts in $\Gamma\otimes_R\Gamma$.

## Details

### Composition and inversion {.paragraph}

The first formula expresses $f_1(f_2(X))$, where $f_1$ has coefficients $t_j\otimes1$ and $f_2$ has coefficients $1\otimes t_j$. The antipode $\chi$ takes $f$ to its compositional inverse and satisfies

$$
\chi(a_k)=-\sum_{i=0}^k a_i\,\chi(t_{k-i})^{p^i}.
$$

### Low indices {.paragraph}

Through $k=n$ the $t_k$ have a simpler coproduct.

$$
\Delta(t_k)=\sum_{i=0}^k t_i\otimes t_{k-i}^{p^i}
\qquad(1\le k\le n).
$$ {.computation}

### Explanation {.explanation}

By grading, every nonlinear term of $F(X,Y)$ has total degree at least $p^n$. Each involves both variables. In either formal sum for $(\Delta f)(X)$, only $X$ has degree one. The other summands have degree at least $p$, so nonlinear terms contribute only from degree $p^n-1+p$ onward.

### Stable operations {.paragraph}

By graded-field duality, stable operations are $R$-linear functionals on $\Gamma$. Values on the [monomial basis](#reference/morava-k-cooperations?at=kn-kn-odd) $\mathcal B$ are arbitrary in the indicated degrees, with no finite support condition.

$$
K(n)^d(K(n))\cong\prod_{M\in\mathcal B}R_{|M|-d}.
$$

For homogeneous operations $u,v$ and $\Delta M=\sum M'\otimes M''$, the composite applying $v$ first has value

$$
(u\circ v)(M)=\sum(-1)^{|v||M'|}u(M')v(M'').
$$

The sign comes from moving $v$ past $M'$. Each coproduct is a finite sum.

### Example. The first odd generators

The class $a_0$ is primitive. For $n\ge2$,

$$
\Delta(a_1)=a_1\otimes1+a_0\otimes t_1+1\otimes a_1.
$$

Let $Q_0$ and $T$ be dual to $a_0$ and $t_1$, respectively. The mixed term gives $(Q_0\circ T)(a_1)=1$ and $(T\circ Q_0)(a_1)=0$.

At odd primes it also shows that the exterior algebra over $R$ on the $a_i$ fails to be a subcoalgebra. In the quotient by $(t_1,t_2,\ldots)$ every $a_i$ becomes primitive.

### Example. Height one at $p=2$

The short formula would give a mixed term $t_1\otimes t_1^2$ in $\Delta(t_2)$. Adding $(t_1\otimes1)X^2$ and $(1\otimes t_1)X^2$ by $F$ contributes $v_1(t_1\otimes t_1)X^4$ from the term $v_1XY$ in $F(X,Y)$. Since $t_1^2=v_1t_1$, the mixed terms cancel.

$$
\begin{aligned}
\Delta(t_2)
 &=t_2\otimes1+1\otimes t_2+t_1\otimes t_1^2+v_1t_1\otimes t_1\\
 &=t_2\otimes1+1\otimes t_2.
\end{aligned}
$$

## Sources

- [A. Baker and U. Würgler · Bockstein operations in Morava K-theories (1991)](https://www.maths.gla.ac.uk/~ajb/dvi-ps/bockst.pdf#page=3) — Propositions 1.4–1.5 for the coproduct and the inverse-series convention at odd primes
- [J. M. Boardman and W. S. Wilson · k(n)-torsion-free H-spaces and P(n)-cohomology (2007)](https://math.jhu.edu/~jmb/paper/cms4509.pdf#page=24) — Lemma 6.1(ii), (6.7), (6.14), and Theorem 6.4. At $p=2$ the formulas here follow by base change and conjugation. Boardman and Wilson reverse the first multiplication, with the same effect on cooperations as reversing the second.
- [C. Nassau · On the structure of P(n)∗P((n)) for p = 2 (2002)](https://www.jstor.org/stable/2693716) — (1), (4), and $Q=Q_*$ on p. 1752 for the product comparison, Lemma 5 and pp. 1755–56 for the coproduct and base change
- [D. Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=143) — (4.3.12), Corollary 4.3.15, and Corollary 6.1.16. The height-one example specializes Corollary 4.3.15.
- [J. M. Boardman · Stable operations in generalized cohomology (1995)](https://ncatlab.org/nlab/files/Boardman-StableOperations.pdf#page=67) — Theorem 9.25, (11.1), and (11.33)–(11.34) for duality and composition. The formula above expands (11.34) with the graded tensor sign.
- [J. M. Boardman · The ring spectrum P(n) for the prime 2 (2008)](https://intlpress.com/api/bgcloud-front/resource/pdf/volume/1805807008810942465-1805807008810942465-b1c739125512272e26132340c2b3f9f3.pdf#page=9) — Theorem 3.2 for duality without commutativity, (8)–(9) for the coproduct convention at $p=2$
