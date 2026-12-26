---
kind: Cohomology
objects:
  - kn
  - bo
  - moq
index:
  - monomial symmetric functions
  - Milnor primitives
names:
  - symmetric function basis for K(n)-cohomology of BO(q) at 2
  - monomial basis for K(n) cohomology of MO(q)
title: Monomial basis in $K(n)$-cohomology of $BO(q)$
---

# A symmetric function basis for $K(n)$-cohomology at $p=2$

## Result

For $n\ge1$, let $\Lambda_n$ be the set of partitions in which each part $j\ge2^n$ occurs an even number of times, with no restriction on the smaller parts. Write $m_\lambda$ for the monomial symmetric function in the Chern roots of the complexified universal bundle.

Writing $\ell(\lambda)$ for the number of positive parts, we have the following topological bases over $K(n)^*$.

$$
\begin{aligned}
K(n)^*(BO)&\cong\prod_{\lambda\in\Lambda_n} K(n)^* m_\lambda,\\
K(n)^*(BO(q))&\cong
 \prod_{\substack{\lambda\in\Lambda_n\\\ell(\lambda)\le q}} K(n)^* m_\lambda,\\
\widetilde{K(n)}^*(MO(q))&\cong
 \prod_{\substack{\lambda\in\Lambda_n\\\ell(\lambda)=q}} K(n)^* m_\lambda.
\end{aligned}
$$ {.primary}

In $q$ variables, $m_\lambda$ is the sum of the distinct monomials obtained by padding $\lambda$ with zeros to length $q$ and permuting the exponents. The empty partition gives $1$. In degree $d$ we may choose the coefficient of each $m_\lambda$ independently in $K(n)^{d-2|\lambda|}$.

## Details

### Explanation {.explanation}

Kitchloo and Wilson group equal exponents in pairs and require that the remaining exponents, necessarily distinct, be less than $2^n$. This is equivalent to the multiplicity condition defining $\Lambda_n$.

To see how the partitions correspond to the [homology basis](#reference/morava-k-orthogonal-homology?at=boq-kn-homology), take a line generator in degree $2i$ for each occurrence of a part $i<2^n$ and a plane generator in degree $4j$ for each pair $j,j$ with $j\ge2^n$. On the associated graded for the skeletal filtration, the two roots $x,[-1]_F(x)$ of the complexified plane both reduce to $x$. In evaluating $m_\lambda$, terms with unequal exponents on these roots cancel in pairs, so only matching exponents contribute. The two bases are therefore dual on the associated graded, though the [actual pairing](#reference/morava-k-orthogonal-homology?at=boq-kn-pairing) can have additional terms.

On restricting from rank $q$ to rank $q-1$ we set one root equal to zero. The $m_\lambda$ of length $q$ vanish and hence give the Thom basis, while each remaining $m_\lambda$ restricts to the corresponding function in $q-1$ variables. Passing to the inverse limit gives the stable basis.

### Example. The determinant of a real plane at height one

In rank two the allowed partitions are $\varnothing$, $(1)$, and $(j,j)$ for $j\ge1$, so the basis is $1,c_1,c_2,c_2^2,\ldots$. For the complexification $\eta$ of the universal plane, it is convenient to replace $c_1=x_1+x_2$ by the determinant class $z=c_1(\det\eta)=x_1+_F x_2$. Indeed, $z$ and $c_1$ restrict to the same generator on $BO(1)$, so they differ by a series in $c_2$ with zero constant term.

Since $\det\eta$ is a complexified real line, $z^2=0$. Also, $zc_2$ belongs to $(c_2)$ and hence is a series in $c_2$ alone. We can detect any such series on the real plane underlying a complex line, since there $x_2=[-1]_F(x_1)$ and $c_2=x_1[-1]_F(x_1)$ has leading term $x_1^2$. On this plane $z=x_1+_F[-1]_F(x_1)=0$, so $zc_2=0$ as well. We obtain

$$
K(1)^*(BO(2))\cong K(1)^*[[z,c_2]]/(z^2,zc_2).
$$

## Sources

- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=7) — Theorem 5-1 and Remarks 5-2–5-3, pp. 3053–3054. The stable basis, the Thom basis, and the determinant presentation above are deductions.
