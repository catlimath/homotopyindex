---
kind: Homology
objects:
  - bo
  - hf
aliases:
  - H_*(BO; F_2)
  - H_*(BO(n); Z/2)
  - mod 2 homology of BO(n)
  - Pontryagin ring of BO
  - real line generators of BO homology
  - $H_*(BO;\mathbb F_2)$ and the image of $BO(n)$
related:
  - bo-mod-two-cohomology
  - bso-mod-two-homology
  - boq-kn-homology
family:
  space: bo
  theory: hf
  variance: Homology
  primes:
    - 2
  degrees: all
names:
  - image of BO(n) in mod 2 homology of BO
  - mod 2 homology of BO
  - sum of real lines on mod 2 homology of BO(n)
  - H_*(BO;F_2)
  - H_*(BO(n);F_2)
index:
  - term: Whitney sum
    principal: true
  - Stiefel–Whitney class
  - monomial symmetric functions
  - coproduct
title: Mod $2$ homology of $BO$ and $BO(n)$
---

# Mod $2$ homology of $BO$ and $BO(n)$

## Result

Write $b_i$ for the image of $[\mathbb{RP}^i]$ under the map to $BO(1)$ classifying the tautological line, and also for its stabilization in $BO$. For a partition $\lambda=(i_1,\ldots,i_r)$ of length $\ell(\lambda)=r$, with $1\leq i_1\leq\cdots\leq i_r$, let $b_\lambda=b_{i_1}\cdots b_{i_r}$ be the corresponding Whitney product. With $b_0=1$ and $n\geq1$, we have

$$
\begin{aligned}
H_*(BO;\mathbb F_2)&=\mathbb F_2[b_1,b_2,\ldots],\qquad |b_i|=i,\\
H_*(BO(n);\mathbb F_2)&=\mathbb F_2\{b_\lambda\mid\ell(\lambda)\leq n\}.
\end{aligned}
$$ {.primary}

The second equality identifies $H_*(BO(n);\mathbb F_2)$ with a subspace of $H_*(BO;\mathbb F_2)$ via stabilization. In rank $n$ the monomial $b_{i_1}\cdots b_{i_r}$ is represented by the sum of the tautological lines on $\mathbb{RP}^{i_1}\times\cdots\times\mathbb{RP}^{i_r}$ together with $n-r$ trivial lines. The empty product represents the class of a point. Block sum from ranks $a$ and $b$ to rank $a+b$ multiplies the corresponding monomials.

## Details

### Diagonal {.paragraph}

The diagonal is multiplicative for Whitney products and on a single line is given by

$$
\Delta b_i=\sum_{j=0}^i b_j\otimes b_{i-j}.
$$

### Pairing with Stiefel–Whitney classes {.paragraph}

For a polynomial $f$ in the $w_i$, write $f(x_1,\ldots,x_r)$ for its [restriction to $r$ lines](#reference/orthogonal-classifying-spaces?at=bo-mod-two-cohomology), obtained by replacing each $w_i$ by the $i$th elementary symmetric polynomial. Then

$$
\langle f,b_{i_1}\cdots b_{i_r}\rangle
=[x_1^{i_1}\cdots x_r^{i_r}]\,f(x_1,\ldots,x_r).
$$ {.computation}

Only the coefficient of the indicated monomial enters the pairing. Thus the class dual to $b_\lambda$ is the monomial symmetric function obtained by padding $\lambda$ with zeros and summing the monomials corresponding to distinct permutations of the exponents.

### Explanation {.explanation}

On $BO(1)=\mathbb{RP}^\infty$, $b_i$ is dual to $x^i$, so the diagonal on $b_i$ is dual to multiplication of powers of $x$. On a product of $r$ copies of $BO(1)$, pairing with the external product of the $b_{i_j}$ likewise picks out one coefficient. Pulling back along block sum therefore gives the stated rule for Whitney products.

The monomial symmetric polynomials indexed by partitions of length at most $n$ form a basis of the symmetric polynomials in $n$ variables. Their duals $b_\lambda$ thus form a basis in rank $n$. Passing to $BO$ removes the length bound.

### Example. A primitive in degree $2$

In rank $2$, the classes $b_2$ and $b_1^2$ are dual to $w_1^2$ and $w_2$, respectively. The reduced diagonal of $b_2$ is $b_1\otimes b_1$, whereas the two cross terms in $\Delta(b_1^2)$ cancel. Thus $b_1^2$ is primitive. It also lies in the [oriented image](#reference/homology-bo?at=bso-mod-two-homology).

## Sources

- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=3) — §2, pp. 3049–3050, for the ordinary homology basis and block sum.
- [Peterson · Formal Geometry and Bordism Operations (2018)](https://github.com/ecpeterson/FormalGeomNotes/blob/master/mo.tex#L1021-L1038) — author’s manuscript, “The unoriented bordism ring”, first lemma and proof, for the Hopf algebra from symmetric powers.
- [Rodrigues · The mod 2 homology of $BSO$ (1999)](https://doi.org/10.1090/S0002-9939-99-05216-8) — §1, p. 1209, for the dual basis.
