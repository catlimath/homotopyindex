---
kind: Homology
objects:
  - bo
  - kn
  - moq
index:
  - coproduct
  - formal inverse
names:
  - coproduct on K(n)_*BO
  - diagonal on Morava K homology of BO(q)
title: Coproduct on $K(n)$-homology of $BO$
---

# Coproducts

## Result

At $p=2$, put $N=2^n$ for $n\ge1$ and $b_0=d_0=1$. In the standard $2$-typical orientation, $z$ and $x$ are the first Chern classes of the complexified real line and the complex line, respectively. The class $b_{2i}$ is dual to $z^i$, and $d_{4j}$ is defined by [extracting the coefficient of $u^j$](#reference/morava-k-orthogonal-homology?at=boq-kn-pairing) on the underlying real plane, where $u=x[-1]_F(x)$. The diagonal of $BO$ induces

$$
\begin{aligned}
\Delta b_{2i}&=\sum_{a+b=i}b_{2a}\otimes b_{2b}
  &&(0\le i<N),\\
\Delta d_{4j}&=\sum_{a+b=j}d_{4a}\otimes d_{4b}
  &&(j\ge0).
\end{aligned}
$$ {.primary}

The formula for $\Delta d_{4j}$ uses plane classes of all indices, including those below the range of polynomial generators. For these classes we have

$$
d_{4j}=b_{2j}^2+
v_n\!\!\sum_{\substack{0\le a<b\\a+b=2j+1-N}}b_{2a}b_{2b}
\qquad (1\le j<N).
$$

Since the coproduct is multiplicative for Whitney sum, these formulas determine it on every monomial. For $BO(q)$ we restrict to weight at most $q$, counting each line once and each plane twice. For the reduced diagonal of $MO(q)$ we project both factors to the quotient of weight exactly $q$.

At odd primes the same coproduct formula holds for the plane classes with $u=-x^2$, and all $d_{4j}$ for $j\ge1$ are generators.

## Details

### Explanation {.explanation}

Pairing $\Delta d_{4j}$ with $f\otimes g$ amounts to extracting the coefficient of $u^j$ in the product of the restrictions of $f$ and $g$ to a plane. Summing over the ways of writing $j=a+b$ gives the formula above, and the same argument with $z$ gives the line coproduct.

To express $d_{4j}$ in terms of line classes for $1\le j<N$, recall that at $p=2$ we have $\iota(x)=[-1]_F(x)=x+v_nx^N+O(x^{2N-1})$, so $u=x^2+v_n x^{N+1}+O(x^{2N})$. In this range of $j$ we can extract $u^j$ simply by taking the coefficient of $x^{2j}$. Indeed, for $a>0$ the first possible correction to $x^{2a}$ in $u^a$ has odd exponent $2a+N-1$, and all subsequent exponents are at least $2a+2N-2\ge2N$.

Thus for a symmetric series $f(X,Y)$ representing a class on $BO(2)$ we can expand $f(x,\iota(x))$ about $Y=x$ to obtain

$$
\langle f,d_{4j}\rangle
 =[x^{2j}]f(x,x)+v_n[x^{2j-N}](\partial_Y f)(x,x).
$$

Here we take coefficients at negative indices to be zero. In the first term the contributions of $X^aY^b$ and $X^bY^a$ cancel for $a\ne b$, leaving the coefficient of $X^jY^j$. This gives $b_{2j}^2$.

In the derivative term we need $a+b=2j+1-N$. Since the sum is odd, exactly one of the two monomials has odd exponent on $Y$ and survives differentiation. Both exponents are less than $N$, so we recover the pairing with $b_{2a}b_{2b}$ once for each $a<b$ in the sum.

### Example. The first new plane at height one and $p=2$

In $BO(2)$ the first plane generator $d_8$ has reduced coproduct $d_4\otimes d_4$. Substituting $d_4=b_2^2+v_1b_2$ gives

$$
\overline\Delta d_8=(b_2^2+v_1b_2)\otimes(b_2^2+v_1b_2).
$$

In $\widetilde{K(1)}_*(MO(2))$ the weight one terms vanish, leaving $b_2^2\otimes b_2^2$.

## Sources

- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=6) — §4, p. 3052, for the line coproduct and the leading terms of the plane coproduct in connective theory.
- [Kitchloo, Laures, and Wilson · The Morava $K$-theory of spaces related to $BO$ (2004)](https://math.jhu.edu/~wsw/papers2/math/42-kn-bo-K1L1W-2004.pdf#page=17) — Proposition 3.7, Theorem 3.9, and Remark 3.10 for the formal inverse and low realification terms. The exact plane coproduct with this choice of lifts and the low-index formula are deduced above.
