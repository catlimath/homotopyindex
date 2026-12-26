---
kind: Homology
objects:
  - bo
  - bso
  - cp
aliases:
  - H_*(BO; Z[1/2])
  - H_*(BO(n); Q)
  - rational homology of BO
  - odd prime homology of BO(n)
  - maximal torus of BO(n) on homology
  - $H_*(BO;R)$ and $H_*(BO(n);R)$ with $2$ inverted
  - H_*(BSO; Z[1/2])
  - H_*(BSO(n); Q)
  - rational homology of BSO(n)
  - odd prime homology of BSO(n)
  - Euler class dual even rank
  - maximal torus BSO homology
  - $H_*(BSO;R)$ and the Euler class in even rank
related:
  - bo-away-two-cohomology
  - bspin-rational-homology
  - bsp-general-homology
names:
  - homology of BO away from 2
  - rational homology of BO(n)
  - stable Whitney sum in odd prime homology of BO
  - maximal torus pushforward in ordinary homology of BO(n) with 2 inverted
  - Euler class dual in rational homology of BSO(2r)
  - homology of BSO away from 2
  - maximal torus map to BSO(2r) in homology with 2 inverted
  - forgetting orientation on finite even rank BSO homology away from two
index:
  - term: Whitney sum
    principal: true
  - realification
  - monomial symmetric functions
  - maximal torus
  - term: Euler class
    principal: true
  - Pontryagin class
arrows:
  - from: bso
    to: bo
    role: named
title: Homology away from $2$
---

# Homology away from $2$

## Result

Let $R$ be a commutative $\mathbb Z[1/2]$-algebra. Let $a_j\in H_{2j}(BSO(2);R)$ be the image of $[\mathbb{CP}^j]$ under the map classifying the hyperplane line as an oriented real plane, so $\langle e_2^j,a_j\rangle=1$. Write $d_i$ for the stabilization of $a_{2i}$. With multiplication induced by Whitney sum,

$$
\begin{aligned}
H_*(BSO;R)&\cong H_*(BO;R)=R[d_1,d_2,\ldots],\qquad |d_i|=4i,\\
\Delta d_i&=\sum_{r+s=i}d_r\otimes d_s,\qquad d_0=1.
\end{aligned}
$$ {.primary}

The isomorphism is induced by forgetting orientation.

## Details

### Finite ranks {.paragraph}

In rank $2m$ write $a_{j_1}\cdots a_{j_m}$ for the block sum of $m$ oriented planes, where $0\leq j_1\leq\cdots\leq j_m$ and $a_0$ contributes a trivial plane. In rank $2m+1$ add a trivial line. For $n\geq1$ we obtain the following $R$-bases, forgetting orientation in the case of $BO(n)$.

$$
\begin{aligned}
H_*(BO(n);R)&:\quad a_{2i_1}\cdots a_{2i_m},\qquad m=\lfloor n/2\rfloor,\\
H_*(BSO(2m+1);R)&:\quad a_{2i_1}\cdots a_{2i_m},\\
H_*(BSO(2m);R)&:\quad a_{2i_1}\cdots a_{2i_m},\quad
                           a_{2i_1+1}\cdots a_{2i_m+1}.
\end{aligned}
$$ {.computation}

Here $0\leq i_1\leq\cdots\leq i_m$, and the empty product in rank $1$ represents a point. A product with all indices even stabilizes to the corresponding product of the $d_i$. In $BSO(2m)$ with $m\geq1$, a product with all indices odd vanishes upon forgetting orientation or adding a trivial line. A product with indices of both parities vanishes already in $BSO(2m)$.

### Pairing and diagonal {.paragraph}

To pair a class with $a_{j_1}\cdots a_{j_m}$, take the coefficient of $t_1^{j_1}\cdots t_m^{j_m}$ in its [restriction to oriented planes](#reference/orthogonal-classifying-spaces?at=bo-away-two-cohomology). Here $t_k$ is the Euler class of the $k$th plane, so $p_i$ restricts to the $i$th elementary symmetric polynomial in the $t_k^2$, and $e_{2m}$ restricts to $t_1\cdots t_m$.

The diagonal is multiplicative for these products, with $\Delta a_j=\sum_{r+s=j}a_r\otimes a_s$ in rank $2$.

### Dual reduced powers {.paragraph}

At an odd prime $p$, the operation on mod $p$ homology dual to $\mathcal P^r$ satisfies

$$
\mathcal P^r_* a_j=\binom{j-r(p-1)}{r}a_{j-r(p-1)}
$$

for $j\geq pr$ and vanishes for $j<pr$. On Whitney products it satisfies the Cartan formula.

### Explanation {.explanation}

By universal coefficients and the [integral cohomology computation](#reference/orthogonal-classifying-spaces?at=bo-bso-integral-cohomology), homology over $\mathbb Z[1/2]$ is finite free in each degree. The pairing with cohomology therefore remains perfect after extension of scalars to $R$.

For $BO(n)$ and $BSO(2m+1)$ the monomial symmetric polynomials in $t_1^2,\ldots,t_m^2$ form a basis for the image of restriction. For $BSO(2m)$ we include also their multiples by $t_1\cdots t_m$. Each of these polynomials contains just one monomial with weakly increasing exponents, and its coefficient is $1$. The plane products listed above are therefore dual to this basis. A product with indices of both parities pairs trivially with every class, as does a nonempty product with all indices odd once we forget orientation or add a trivial line.

In rank $2$, the diagonal on $a_j$ is dual to multiplication of powers of $e_2$. Upon stabilization only the terms with both indices even remain in $\Delta a_{2i}$, giving the diagonal on $d_i$. For the reduced powers we similarly dualize the substitution $t\mapsto t+t^pz$ on a single plane, taking the coefficient of $z^r$ for $\mathcal P^r$.

### Example. Duals of $p_1$ and $e_4$ in $BSO(4)$

Since $p_1$ restricts to $t_1^2+t_2^2$ and $e_4$ to $t_1t_2$, their duals are $a_0a_2$ and $a_1^2$, respectively. The reduced diagonal of $a_1^2$ is $2a_0a_1\otimes a_0a_1=0$, since the two indices in $a_0a_1$ have different parities.

## Sources

- [Kochman · Homology of the classical groups over the Dyer–Lashof algebra (1973)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kochman-DL.pdf#page=15) — §3, p. 87, for the classes dual to powers of $c_1$, and §4, pp. 97–98, for the stable odd-prime generators by realification and their diagonal.
- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — Theorem 14.10 and the following remark, pp. 169–170, for the sign of the hyperplane class.
- [Miller · Algebraic Topology II (2020)](https://ocw.mit.edu/courses/18-906-algebraic-topology-ii-spring-2020/e8a061a73ca1a451df8809c7a7fbc846_MIT18_906S20_notes.pdf) — Lecture 36, Lemma 36.4, Theorem 36.5, and the calculation following it. The finite-rank bases follow by dualizing the restriction to planes.
