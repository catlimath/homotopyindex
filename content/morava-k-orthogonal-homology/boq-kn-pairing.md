---
kind: Homology
objects:
  - kn
  - bo
index:
  - Kronecker pairing
  - Chern classes
names:
  - Morava K pairing with Chern classes of real bundles
title: Kronecker pairing for Morava $K$-theory of $BO(q)$
---

# Pairing with Chern classes

## Result

At $p=2$, put $N=2^n$ for $n\ge1$ and represent $f\in K(n)^*(BO(q))$ by a symmetric series in the Chern roots of the complexified universal bundle. For a [basis monomial](#reference/morava-k-orthogonal-homology?at=boq-kn-homology) involving $k$ lines and $s$ planes with $k+2s\le q$, let $f_\oplus$ be the restriction to their Whitney sum with $q-k-2s$ trivial lines. For $1\le i_a<N$ and $j_h\ge N$ the Kronecker pairing is

$$
\begin{aligned}
\left\langle f,\prod_{a=1}^k b_{2i_a}\prod_{h=1}^s d_{4j_h}\right\rangle
 &= [z_1^{i_1}\cdots z_k^{i_k}u_1^{j_1}\cdots u_s^{j_s}]\,f_\oplus,\\
f_\oplus&= f\big(z_1,\ldots,z_k,x_1,\iota(x_1),\ldots,\\
 &\hspace{3.5em} x_s,\iota(x_s),0,\ldots,0\big).
\end{aligned}
$$ {.primary}

Here $z_a$ is the first Chern class of the $a$th complexified real line, so $z_a^N=0$. For each plane we use the underlying real bundle of a complex line with first Chern class $x_h$. Its complexification has roots $x_h,\iota(x_h)$, where $\iota=[-1]_F$ in the standard $2$-typical orientation. The zeros complete the list of $q$ roots. Before taking coefficients, expand $f_\oplus$ in the variables $u_h=x_h\iota(x_h)$ with coefficients in the truncated polynomial ring on the $z_a$.

For $BO$ one can restrict to any rank $q\ge k+2s$. For $MO(q)$ take $f$ in the [ideal $(c_q)$](#reference/orthogonal-complex-oriented-cohomology?at=moq-kn-cohomology) and use monomials of weight $k+2s=q$.

## Details

### Explanation {.explanation}

Consider first the real plane underlying the tautological complex line $L$ on $\mathbb{CP}^\infty$, classified by $r\colon\mathbb{CP}^\infty\to BO(2)$. Since its complexification is $L\oplus\overline L$, we have $r^*f=f(x,\iota(x))$ for $x=c_1(L)$. This is invariant under $x\leftrightarrow\iota(x)$.

To see why the restriction is a series in $u=x\iota(x)$, observe that $u$ begins with $x^2$. We can therefore write any series in $x$ uniquely as $A(u)+xB(u)$ by matching coefficients in order of increasing degree. Invariance gives $(x-\iota(x))B(u)=0$. Since $x-\iota(x)$ starts with $v_n x^N$ and $v_n$ is a unit, $B=0$ even over the truncated line variables.

To recover $[u^j]r^*f$ we need only the terms of $r^*f$ through $x^{2j}$. Hence the functional is represented by a class $d_{4j}$ in homology, namely a linear combination of the images under $r_*$ of the classes dual to $1,x,\ldots,x^{2j}$. For a sum of lines and planes the Chern roots are the union of the corresponding lists, and pairing with the external product extracts the indicated coefficients one variable at a time.

### Example. The pairing at height two

In rank two the [symmetric function basis](#reference/orthogonal-complex-oriented-cohomology?at=boq-kn-symmetric-functions) includes $m_{3,2}=c_2^2 c_1$ and $m_{4,4}=c_2^4$. On two real lines these restrict to $z_1^2z_2^2(z_1+z_2)$ and $0$, since $z_1^4=z_2^4=0$. On the real plane underlying a complex line, $r^*c_2=u$ and $r^*c_1=x+\iota(x)$ begins with $v_2x^4$, or equivalently with $v_2u^2$ as a series in $u$. Thus

$$
\begin{aligned}
\langle m_{3,2},b_4 b_6\rangle&=1,&
\langle m_{3,2},d_{16}\rangle&=v_2,\\
\langle m_{4,4},b_4 b_6\rangle&=0,&
\langle m_{4,4},d_{16}\rangle&=1.
\end{aligned}
$$

In particular, $m_{3,2}$ pairs nontrivially with $d_{16}$ even though their partitions differ. Both cohomology classes belong to $(c_2)$ and both monomials have weight two, so these are also the pairings in reduced homology and cohomology of $MO(2)$.

## Sources

- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=5) — §4 and Theorem 5-1 for the underlying bases.
- [Kitchloo, Laures, and Wilson · The Morava $K$-theory of spaces related to $BO$ (2004)](https://math.jhu.edu/~wsw/papers2/math/42-kn-bo-K1L1W-2004.pdf#page=15) — §3, diagram following (3.2), Proposition 3.7, and Theorem 3.9 for realification and conjugation. The coefficient extraction formula is deduced here.
