---
title: 'The Adem and Cartan relations for Rezk’s height-two operations $Q_0,Q_1,Q_2$ at $p=2$'
kind: Power operations
group: Classifying spaces and power operations
keywords: E2 Morava E theory Rezk additive power operations Adem Cartan relations prime 2
objects: [en, bsigma]
legacy: proposal
names:
  - Adem relations for Rezk power operations
  - name: Cartan formula for Rezk Q0 Q1 and Q2
    heading: Cartan formulas
  - name: commutation of Rezk power operations with the Lubin–Tate parameter at height 2 prime 2
    heading: Commutation with the parameter
index:
  - term: additive power operations
    principal: true
  - term: Adem relations
    principal: true
  - term: Cartan formula
    principal: true
  - transfer ideal
  - Lubin–Tate parameter
---

# The Adem and Cartan relations at $p=2$

## Result

Let $F$ be a $K(2)$-local commutative algebra over Rezk’s model $E=E_2$ of Morava $E$-theory at the prime $2$, with $E^0=\mathbb Z_2[[a]]$. The coefficients of the [additive $C_2$ power operation](#reference/height-two-power-operations?at=e2-p2-power)
$$P(x)=Q_0(x)+Q_1(x)d+Q_2(x)d^2\in(\pi_0 F)[d]/(d^3-ad-2)$$
define additive operations $Q_j\colon\pi_0 F\to\pi_0 F$. Here $d$ is the coordinate $X/Y$ of a generator of the universal subgroup of order two on $y^2+axy+y=x^3$. In particular $Q_0(x)\equiv x^2\pmod2$.

With composition acting rightmost first, the Adem relations are
$$Q_1Q_0=2Q_2Q_1-2Q_0Q_2,\qquad Q_2Q_0=Q_0Q_1+aQ_0Q_2-2Q_1Q_2.$$ {.primary}

## Details

### Cartan formulas

For $P(x)=Q_0(x)+Q_1(x)d+Q_2(x)d^2$ with $d^3=ad+2$,
$$\begin{aligned}
Q_0(xy)&=Q_0x\,Q_0y+2Q_1x\,Q_2y+2Q_2x\,Q_1y,\\
Q_1(xy)&=Q_0x\,Q_1y+Q_1x\,Q_0y+aQ_1x\,Q_2y+aQ_2x\,Q_1y+2Q_2x\,Q_2y,\\
Q_2(xy)&=Q_0x\,Q_2y+Q_2x\,Q_0y+Q_1x\,Q_1y+aQ_2x\,Q_2y.
\end{aligned}$$ {.computation}

### Commutation with the parameter

For the parameter $a$ with $P(a)=a^2+3d-ad^2$, we have
$$\begin{aligned}
Q_0(ax)&=a^2Q_0x-2aQ_1x+6Q_2x,\\
Q_1(ax)&=3Q_0x+aQ_2x,\\
Q_2(ax)&=-aQ_0x+3Q_1x.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The product formulas follow from $P(xy)=P(x)P(y)$ by reducing modulo $d^3-ad-2$. Taking $x=a$ gives the commutation relations.

## Sources

- [Rezk, Power operations for Morava E-theory of height 2 at the prime 2](https://arxiv.org/pdf/0812.1320) — §2.1, pp. 1–2 (commutation and Adem relations), and §2.5, p. 3 (Cartan formulas); §4, pp. 7–8, derives the formulas from the power operation modulo transfers.
