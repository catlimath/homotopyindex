---
title: 'Adem and Cartan relations for Zhu’s height-two operations $Q_0,Q_1,Q_2,Q_3$ at $p=3$'
kind: Power operations
objects: [en, bsigma]
aliases:
  - 'Zhu Adem relations'
  - 'Zhu Cartan formulas'
  - 'Morava E2 Dyer Lashof algebra at 3'
  - 'admissible basis of height two additive power operations at prime 3'
related: [e2-p3-power, e2-p2-adem]
names:
  - name: Zhu commutation relations Q_j(hx)
    heading: Commutation with $h$ and $i$
  - Adem relations for Zhu power operations
  - name: Cartan formula for height two power operations at 3
    heading: Cartan formulas
  - name: Cartan formulas for height two Morava E power operations at the prime three
    heading: Cartan formulas
index:
  - term: additive power operations
    principal: true
  - term: Adem relations
    principal: true
  - term: Cartan formula
    principal: true
  - Frobenius congruence
  - transfer ideal
---

# The Adem and Cartan relations at $p=3$

## Scope

Let $A$ be a $K(2)$-local commutative algebra over Zhu’s model $E=E_2$ of Morava $E$-theory at the prime $3$, with $E^0=W(\mathbb F_9)[[h]]$. Let $h=c^2+1$ and $\alpha=t(Q)t(-Q)$ as in [Zhu’s curve](#reference/height-two-power-operations?at=e2-p3-power).

## Result

The additive operations $Q_j\colon\pi_0A\to\pi_0A$ are defined by
$$\psi^3(x)=\sum_{j=0}^3 Q_j(x)\alpha^j,\qquad \alpha^4=6\alpha^2+(9-h)\alpha+3.$$
In particular $Q_0(x)\equiv x^3\pmod3$. With composition acting rightmost first, the Adem relations are
$$\begin{aligned}
Q_1 Q_0={}&-6Q_0Q_1+3Q_2Q_1+(6h-54)Q_0Q_2+18Q_1Q_2\\
&-9Q_3Q_2+(-6h^2+108h-369)Q_0Q_3\\
&+(-18h+162)Q_1Q_3-54Q_2Q_3,\\
Q_2 Q_0={}&3Q_3Q_1-3Q_0Q_2+(3h-27)Q_0Q_3+9Q_1Q_3,\\
Q_3 Q_0={}&Q_0Q_1+(9-h)Q_0Q_2-3Q_1Q_2\\
&+(h^2-18h+63)Q_0Q_3+(3h-27)Q_1Q_3+9Q_2Q_3.
\end{aligned}$$ {.primary}
For $r\ge0$, the weight-$3^r$ part of the algebra of operations has left $E^0$-basis $Q_0^m Q_{i_1}\cdots Q_{i_{r-m}}$ with $0\le m\le r$ and each $i_j\in\{1,2,3\}$. The rank is $1+3+\cdots+3^r$.

## Details

### Cartan formulas

For $x,y\in\pi_0A$, set $s_k=\sum_{i+j=k} Q_i(x)Q_j(y)$, with $0\le i,j\le3$. The four product formulas are
$$\begin{aligned}
Q_0(xy)&=s_0+3s_4+18s_6,\\
Q_1(xy)&=s_1+(9-h)s_4+3s_5+6(9-h)s_6,\\
Q_2(xy)&=s_2+6s_4+(9-h)s_5+39s_6,\\
Q_3(xy)&=s_3+6s_5+(9-h)s_6.
\end{aligned}$$ {.computation}


### Commutation with $h$ and $i$

For $i^2=-1$ in $W(\mathbb F_9)$ we have $Q_j(ix)=-iQ_j(x)$. For the [deformation parameter $h$](#reference/height-two-power-operations?at=e2-p3-power),
$$\begin{aligned}
Q_0(hx)&=(h^3-27h^2+201h-342)Q_0(x)+(3h^2-54h+171)Q_1(x)\\
&\qquad +(9h-81)Q_2(x)+24Q_3(x),\\
Q_1(hx)&=(-6h^2+108h-334)Q_0(x)+(171-18h)Q_1(x)-72Q_2(x)+(h-9)Q_3(x),\\
Q_2(hx)&=(3h-27)Q_0(x)+8Q_1(x)+9Q_2(x)-24Q_3(x),\\
Q_3(hx)&=(h^2-18h+57)Q_0(x)+(3h-27)Q_1(x)+8Q_2(x)+9Q_3(x).
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The formulas follow by reducing $\psi^3(x)\psi^3(y)$ modulo $\alpha^4-6\alpha^2+(h-9)\alpha-3$. Taking $x=h$ gives the commutation relations. Reduction modulo $(3,\alpha)$ gives the ordinary cube.

## Sources

- [Zhu · The power operation structure on Morava $E$-theory of height 2 at the prime 3 (preprint, 2012)](https://arxiv.org/pdf/1210.3730v1) — Definition 14, Proposition 15, Example 16, Remark 18, and Theorem 19, §3.
