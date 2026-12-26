---
title: 'Stable Adams operations on the $\mathrm{KU}$-cohomology of the Hopf-map cofiber'
kind: Operations
browse: operations
objects: [hopf-cofiber, ku-periodic]
aliases:
  - 'Stable Adams operations on the complex K-cohomology of the Hopf-map cofiber'
  - 'stable Adams operations C eta'
  - 'KU cohomology of Ceta'
  - 'KU^0(Ceta)'
  - 'Adams operation on the Hopf map cofiber'
  - 'stable Adams operation on desuspended CP2'
related: [connective-wood-sequence]
names:
  - Adams operations on the Hopf map cofiber
  - KU-cohomology of C eta with Adams operations
  - name: Reduced KU cohomology of CP^2 and the suspension shift for C eta
    heading: Basis and suspension shift
index:
  - complex Hopf fibration
  - stable Adams operations
  - Bott element
---

# Adams operations on $\mathrm{KU}^*(C\eta)$

## Result

The cofiber of the Hopf map $\eta\colon\Sigma\mathbb S\to\mathbb S$ is $C\eta\simeq\Sigma^{-2}\Sigma^\infty\mathbb{CP}^2$. Write $x=[L]-1$ for the reduced tautological line class on $\mathbb{CP}^2$ and $u=x|_{\mathbb{CP}^1}$ for the Bott class.

For $k\ge1$ let $R=\mathbb Z[1/k]$ and set $a=u^{-1}x$, $b=u^{-1}x^2$. In this basis the matrix of $\psi^k$ on $\mathrm{KU}^0(C\eta)[1/k]$ is $1/k$ times its [matrix on $\widetilde{\mathrm{KU}}^0(\mathbb{CP}^2)$](#reference/k-theory-adams-operations?at=ku-adams-bundles&heading=Example.+Complex+projective+space) in the basis $x,x^2$. Explicitly,
$$\begin{aligned}
\psi^k\colon\mathrm{KU}^0(C\eta)[1/k]&\longrightarrow\mathrm{KU}^0(C\eta)[1/k]\\
R\{a,b\}&\longrightarrow R\{a,b\}\\
a&\longmapsto a+\tfrac{k-1}{2}\,b\\
b&\longmapsto k\,b.
\end{aligned}$$ {.primary}
In degree $-2m$, $m\in\mathbb Z$, multiply the basis by $u^m$ and the matrix by $k^m$. The odd groups vanish.

## Details

### Basis and suspension shift {.explanation}

The Hopf fibration $S^3\to S^2$ attaches the four-cell of $\mathbb{CP}^2$. For $x=[\mathcal O(-1)]-1$ and $u=x|_{\mathbb{CP}^1}$, the desuspension gives
$$\mathrm{KU}^0(C\eta)\cong\widetilde{\mathrm{KU}}^2(\mathbb{CP}^2)=u^{-1}\mathbb Z\{x,x^2\}.$$
Applying $\psi^k$ to the factor $u^{-1}$ accounts for the $1/k$ in the matrix.

### Example. $\psi^2$ and $\psi^3$

On $\mathbb{CP}^2$, $\psi^2(x)=2x+x^2$. On $C\eta$ the corresponding formula is $\psi^2(a)=a+\tfrac12 b$, which does not preserve the integral lattice. For $k=3$ we get $\psi^3(a)=a+b$ and $\psi^3(b)=3b$.

## Sources

- [Röndigs · Endomorphisms of the projective plane and the image of the Suslin–Hurewicz map](https://arxiv.org/html/2103.11831v3) — §2, opening paragraph and (2.1): the Hopf attaching map of the complex projective plane.
- [Adams operations and K-theory of projective spaces](https://sites.math.duke.edu/~kgw/8803_Stable/L16_Adams_operations.pdf) — Lecture 16, Theorem 2.1: the projective-space ring and Adams operations on the line-bundle class.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Definition 2.3: Bott class. Proposition 5.10 and Definition 7.1: action on Bott powers and stabilization after inverting k.
