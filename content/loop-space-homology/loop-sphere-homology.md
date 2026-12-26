---
title: 'H_*(ΩS^{n+1};Z) = T(x_n) = Z[x_n] with x_n primitive (n ≥ 1)'
display: '$H_*(\Omega S^{n+1};\mathbb Z)$'
kind: Homology
objects: [loop-spheres, hz]
aliases:
  - 'H_*(Omega S^n)'
  - 'homology of Omega S^n'
  - 'Pontryagin ring of Omega S^n'
  - 'homology of the loop space of a sphere'
  - 'H_*(Omega S^2)'
  - 'H_*(Omega S^3)'
  - 'James reduced product J(S^n)'
related: [loop-sphere-cohomology, loop-suspension-tensor-algebra, loop-su-homology]
names:
  - Homology of the loop space of a sphere
  - Integral Pontryagin ring of ΩS^n
index:
  - term: Pontryagin product
    principal: true
  - primitive elements
  - tensor algebra
  - Koszul sign
---

# Homology of $\Omega S^{n+1}$

## Result

For $n\ge1$, let $x_n$ be the image of the fundamental class under $S^n\to\Omega S^{n+1}$ adjoint to the identity. The [tensor algebra](#reference/loop-space-homology?at=loop-suspension-tensor-algebra) has a single primitive generator,
$$H_*(\Omega S^{n+1};\mathbb Z)\cong\mathbb Z[x_n],\qquad |x_n|=n,\qquad \Delta x_n=x_n\otimes 1+1\otimes x_n.$$ {.primary}
Here $\mathbb Z[x_n]$ denotes the ordinary polynomial ring. Even when $n$ is odd, $x_n^2$ generates a copy of $\mathbb Z$ in degree $2n$.

## Details

### Example. $\Omega S^2$ and $\Omega S^3$

The sign in the product on the tensor square makes $x_1^2$ primitive, whereas $x_2^2$ is not,
$$\begin{aligned}
\Delta(x_1^2)&=x_1^2\otimes 1+1\otimes x_1^2,\\
\Delta(x_2^2)&=x_2^2\otimes 1+2x_2\otimes x_2+1\otimes x_2^2.
\end{aligned}$$

### Coproduct on powers of $x_n$

Writing $x=x_n$, we have
$$\begin{aligned}
n\text{ even:}&\quad\Delta(x^k)=\textstyle\sum_{i=0}^k\binom kix^i\otimes x^{k-i},\\
n\text{ odd:}&\quad\Delta(x^{2k})=\textstyle\sum_{i=0}^k\binom kix^{2i}\otimes x^{2k-2i},\\
&\quad\Delta(x^{2k+1})=\textstyle\sum_{i=0}^k\binom ki\bigl(x^{2i+1}\otimes x^{2k-2i}+x^{2i}\otimes x^{2k-2i+1}\bigr).
\end{aligned}$$
Over a ring of characteristic two the first formula applies in either parity. See also the [integral cup product on $\Omega S^{n+1}$](#reference/loop-space-cohomology?at=loop-sphere-cohomology).

### Primitivity of $x_n$ and the square of an odd generator {.explanation}

The fundamental class of $S^n$ is primitive. Expanding $\Delta(x)^2$ gives the mixed term $(1+(-1)^n)x\otimes x$. For $n$ odd one can therefore apply the binomial theorem to $\Delta(x^2)^k$ and multiply by $\Delta(x)$ for the odd powers.

### The circle {.paragraph}

For $n=0$ the input $S^0$ is disconnected. Winding number identifies $\Omega S^1\simeq\mathbb Z$, and
$$H_*(\Omega S^1;\mathbb Z)\cong\mathbb Z[t,t^{-1}],\qquad |t|=0,\qquad \Delta t=t\otimes t.$$

## Sources

- [Bott–Samelson · On the Pontryagin product in spaces of paths (1953)](https://www.e-periodica.ch/cntmng?pid=com-001%3A1953%3A27%3A%3A19#page=17) — Theorems III.1.A and III.1.C and Corollary III.1.B, pp. 334–336, for suspensions, spheres, and wedges.
- [Neisendorfer · Algebraic methods in unstable homotopy theory (2010)](https://people.math.rochester.edu/faculty/jnei/exalgmethod.pdf#page=135) — Theorem 4.1.3 and Corollary 4.1.5, pp. 115–116, including the primitive sphere generator. The coproducts follow by multiplication in the graded tensor square. The circle case follows by lifting loops to the universal cover.
