---
kind: Operations
objects: [ku-periodic, cp, bu]
aliases:
  - 'Adams operations on Thom classes'
  - 'Bott cannibalistic classes'
  - 'the cannibalistic class of a complex line bundle'
  - 'Adams operations on the Thom class of the tangent bundle of complex projective space'
related: [steenrod-thom, ku-p-adams-bott, ku-line-power, mu-cyclic-power-thom-classes]
names:
  - Adams operations on the KU Thom class
  - Bott cannibalistic classes
  - cannibalistic class of a complex line bundle
  - name: stable Adams operation on the degree 2r KU Thom class after inverting k
    heading: The degree-$2r$ Thom class
  - name: Bott cannibalistic class of the tangent bundle of complex projective space
    heading: Line and tangent bundles of projective space
index:
  - term: Bott cannibalistic class
    principal: true
  - splitting principle
  - Adams operations
  - tangent bundle
  - Thom isomorphism
---

# Adams operations on the $\mathrm{KU}$ Thom class

## Result

Let $V$ be a complex rank-$r$ vector bundle over a finite CW complex $X$. Write $U_V\in\widetilde{\mathrm{KU}}^0(\operatorname{Th}(V))$ for the Koszul Thom class, whose restriction to the zero section is $\lambda_{-1}(V^\vee)=\sum_j(-1)^j[\Lambda^j V^\vee]$.

To compute $\psi^k(aU_V)$ we need both the [Adams operation on $a$](#reference/k-theory-adams-operations?at=ku-adams-bundles) and the value of $\psi^k$ on $U_V$. For $k\ge1$ the **Bott cannibalistic class** $\theta_k(V)\in\mathrm{KU}^0(X)$ is defined by $\psi^k(U_V)=\theta_k(V)U_V$. If $V$ has splitting lines $L_1,\ldots,L_r$ and $a\in\mathrm{KU}^0(X)$, then
$$\begin{aligned}
\psi^k(aU_V)&=\psi^k(a)\,\theta_k(V)\,U_V,\\
\theta_k(V)&=\prod_{i=1}^r(1+L_i^{-1}+\cdots+L_i^{-(k-1)}).
\end{aligned}$$ {.primary}
In particular, $\theta_k(V\oplus W)=\theta_k(V)\theta_k(W)$ and $\theta_k(\mathbb C^r)=k^r$.

## Details

### Why the line is dualized {.explanation}

For the universal line $L$, restriction to the zero section gives $\theta_k(L)(1-L^{-1})=1-L^{-k}$. In $\mathrm{KU}^0(\mathbb{CP}^\infty)$ we can cancel $1-L^{-1}$ to obtain the geometric sum. Pullback gives the formula even when $1-L^{-1}$ is a zero divisor on the base. The product follows by the splitting principle and multiplicativity of the Thom class.

### Example. The dual tautological line on $\mathbb{CP}^1$

Let $L=\mathcal O(-1)$, $x=[L]-1$, and $V=L^\vee$. Since $x^2=0$,
$$\theta_k(V)=\sum_{j=0}^{k-1}(1+x)^j=k+\binom{k}{2}x.$$
In particular, $\psi^2(U_V)=(2+x)U_V$, whereas for the trivial line $\psi^2(U_0)=2U_0$. The term $xU_V$ restricts to $-x^2=0$ on the zero section.

### The degree-$2r$ Thom class

For a complex bundle $V$ of rank $r$ let $U_V$ be its degree-zero Koszul Thom class. Let $u=[\mathcal O(-1)]-1\in\widetilde{\mathrm{KU}}^0(\mathbb{CP}^1)=\pi_2\mathrm{KU}$. The restriction of $U_V$ to a fiber is the external product $(-u)^{\boxtimes r}\in\widetilde{\mathrm{KU}}^0(S^{2r})$. For the degree-$2r$ Thom class $u_V=(-u)^{-r}U_V$, the [stable Adams operation](#reference/k-theory-adams-operations?at=ku-p-adams-bott) after inverting $k$ is given by
$$\psi^k(u_V)=k^{-r}\theta_k(V)u_V.$$ {.computation}
The factor $k^{-r}$ comes from $\psi^k(u)=ku$. In particular $\psi^k$ fixes the degree-$2r$ Thom class of a trivial bundle.

### Line and tangent bundles of projective space

Let $L=\mathcal O(-1)$ on $\mathbb{CP}^m$, $m\ge0$, and $x=[L]-1$, so that $\mathrm{KU}^0(\mathbb{CP}^m)=\mathbb Z[x]/(x^{m+1})$. With the convention $\theta_k(M)=\sum_{i=0}^{k-1}M^{-i}$ for a line $M$, we have

$$\begin{aligned}
\theta_k(L)&=k+\sum_{j=1}^m(-1)^j\binom{k+j-1}{j+1}x^j,\\
\theta_k(L^\vee)&=\sum_{j=0}^m\binom{k}{j+1}x^j,\\
k\,\theta_k(T\mathbb{CP}^m)&=\theta_k(L^\vee)^{m+1}.
\end{aligned}$$

The last identity uses $T\mathbb{CP}^m\oplus1\cong(m+1)L^\vee$ and determines the class integrally since the ring is free over $\mathbb Z$.

### Example. The tangent bundle of $\mathbb{CP}^2$

On $\mathbb{CP}^2$, $\theta_2(L)=2-x+x^2$ whereas $\theta_2(L^\vee)=2+x$. For the tangent bundle $T$ we get $\theta_2(T)=(2+x)^3/2=4+6x+3x^2$, so $\psi^2(U_T)=(4+6x+3x^2)U_T$.

## Sources

- [Randal-Williams · Characteristic classes and K-theory (2025)](https://www.dpmms.cam.ac.uk/~or257/teaching/notes/Kthy_long.pdf) — Theorem 5.4.1 and Lemma 5.4.2, pp. 57–59, for the Thom and Euler classes; §5.8.2, Lemma 5.8.3, p. 67, for the direct sum and the conjugate-line formula. Theorem 5.3.1 and Corollary 5.3.4 for the projective-space ring and splitting principle; Example 2.9.3, pp. 20–21, for the tangent bundle.
- [Baum–Fulton–MacPherson · Riemann–Roch and topological K theory for singular varieties (1979)](https://doi.org/10.1007/BF02392091) — §1.4, pp. 162–163: the relative topological Koszul complex of the dual bundle.
- [Rognes · Topological K-theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — §7, Definition 7.1, pp. 17–18: the stable Adams operation after inverting its index and the factor in degree $2r$.
