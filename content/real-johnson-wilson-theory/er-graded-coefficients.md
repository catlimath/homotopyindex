---
kind: Coefficients
objects:
  - johnson-wilson
  - er-two
names:
  - RO(C2) graded Real Johnson Wilson theory
crossReferenceTitle: Real Johnson–Wilson theory $ER(n)$ · Representation-graded coefficients
title: Representation-graded coefficients
---

# Representation-graded coefficients

## Result

At $p=2$ and $n\ge1$, the genuine Real Johnson–Wilson spectrum $\mathbb E(n)$ has underlying spectrum $E(n)$. Since $\mathbb E(n)$ is cofree, its $C_2$-fixed points agree with the homotopy fixed points $ER(n)$. With $\sigma$ denoting the sign representation, the $RO(C_2)$-graded coefficient ring is

$$
\begin{gathered}
\pi^{C_2}_\star\mathbb E(n)\cong ER(n)_*[y^{\pm1}],\\
|y|=\lambda+\sigma,\\
\lambda=2(2^n-1)^2-1 .
\end{gathered}
$$ {.primary}

The unit $y$ restricts to $v_n^{2^n-1}$. Multiplication by $y^{-b}$ identifies the group in degree $a+b\sigma$ with $\pi_{a-b\lambda}ER(n)$.

For instance, the Euler class $a_\sigma$ has degree $-\sigma$, while the Real lift $\bar v_i$ of $v_i$ has degree $(2^i-1)(1+\sigma)$. Their counterparts in the [integer-graded ring](#reference/real-johnson-wilson-theory?at=er-restriction) are

$$
\begin{aligned}
x&=a_\sigma y,\\
\hat v_i&=\bar v_i y^{-(2^i-1)}
\quad(1\le i\le n).
\end{aligned}
$$

Here $\hat v_i=v_i(0)$ for $i<n$ and $\hat v_n=P^{1-2^{n-1}}$, where $P$ restricts to $v_n^{2^{n+1}}$.

## Details

### Explanation {.explanation}

To see how $x$ arises in the fiber sequence for restriction, apply equivariant maps into $\mathbb E(n)$ to the cofiber sequence $\Sigma^\infty_+ C_2\to\mathbb S\to S^\sigma$. The fiber inclusion is then multiplication by $a_\sigma$. Identifying the fiber with $\Sigma^\lambda ER(n)$ by multiplication by $y$, we obtain multiplication by $a_\sigma y=x$.

Forgetting the action sends $\bar v_i y^{-(2^i-1)}$ to $v_i v_n^{-(2^i-1)(2^n-1)}$. In particular, when $i=n$ the exponent of $v_n$ is $1-(2^n-1)^2=2^{n+1}(1-2^{n-1})$. Thus $\hat v_n$ and $P^{1-2^{n-1}}$ agree after restriction. Restriction is injective in this degree, since it is divisible by $2^{n+2}$. Indeed, if $0<m<2^{n+1}-1$ and $2^j-1\le m<2^{j+1}-1$, then $x^m$ kills all $v_i(s)$ with $i<j$. The remaining generators of $B$ have degrees divisible by $2^{j+2}$. Thus the degrees in $x^m B$ are congruent to $m\lambda$ modulo $2^{j+2}$, which is nonzero because $\lambda$ is odd and $m<2^{j+2}$.

### Example. The Hopf element $\nu$

Li, Shi, Wang, and Xu show that the Hurewicz image of $\nu$ in $\pi_3 ER(2)$ is nonzero. At height two, the class $\bar v_2 a_\sigma^3$ lies in degree $3$, and in integer-graded notation we have

$$
\bar v_2 a_\sigma^3=\hat v_2 x^3=P^{-1}x^3.
$$

This must be the image of $\nu$ since it is the only nonzero class in that degree. By the [height-two calculation](#reference/real-johnson-wilson-theory?at=er-restriction), $B$ is concentrated in even degrees, and the terms in $xB$ and $x^2B$ have degrees $1$ and $2$ modulo $8$, respectively. For $3\le m\le6$ the remaining terms $P^k x^m$ have degree $48k+17m$, which equals $3$ only for $k=-1$ and $m=3$.

## Sources

- [Kitchloo and Wilson · On fibrations related to real spectra (2007)](https://arxiv.org/pdf/0903.4602#page=6) — Proposition 1.3, §4, Claim 4.1, and Remark 4.2 for the Euler class, the unit, and the period.
- [Lorman · Real Johnson-Wilson Theories and Computations (2016)](https://jscholarship.library.jhu.edu/bitstream/handle/1774.2/39730/LORMAN-DISSERTATION-2016.pdf?sequence=1#page=18) — Theorems 2.6 and 2.8, pp. 12–13, for the Laurent extension and the fiber sequence.
- [Kitchloo, Lorman, and Wilson · Landweber flat real pairs and ER(n)-cohomology (2017)](https://arxiv.org/pdf/1603.06865#page=5) — §2, construction of the lifts and the change of grading.
- [Li, Shi, Wang, and Xu · Hurewicz images of real bordism theory and real Johnson–Wilson theories (2019)](https://arxiv.org/pdf/1707.03438#page=39) — §6.2, Theorem 6.16 and Remark 6.17 for detection and cofreeness. The expression in $P$ and $x$ follows from the coefficient ring.
