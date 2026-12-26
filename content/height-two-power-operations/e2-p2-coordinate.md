---
title: 'The additive $C_2$ power operation on the coordinate $u=X/Y$ in Rezk’s model of height $2$ Morava $E$-theory'
kind: Power operations
objects: [en, cp, bcp]
aliases:
  - 'Rezk power operation on u'
  - 'P(u) Morava E2 at 2'
  - 'Q0(u) Q1(u) Q2(u)'
  - 'Rezk degree two isogeny on the coordinate'
  - 'power operation on the formal group coordinate X/Y'
related: [e2-total-power, e2-p2-power, e2-p2-adem]
names:
  - Rezk power operation on u
  - P(u) Morava E2 at 2
  - Rezk P(u)
  - Rezk power operation on the formal group coordinate
  - additive C2 power on u=X/Y
index:
  - term: isogeny of formal groups
    principal: true
  - subgroup scheme of order p
  - translation on an elliptic curve
---

# The additive $C_2$ power operation on the formal group coordinate $u$

## Result

Let $E=E_2$ denote [Rezk’s model](#reference/height-two-power-operations?at=e2-p2-power) of height $2$ Morava $E$-theory at the prime $2$. On the elliptic curve $C\colon Y^2Z+aXYZ+YZ^2=X^3$ over $E^0=\mathbb Z_2[[a]]$, the local parameter $u=X/Y$ at $[0:1:0]$ gives the formal group coordinate $u\in E^0(\mathbb{CP}^\infty)$.

Let $I$ be the transfer ideal from the trivial subgroup and $d=u(Q)$, where $Q$ generates the universal subgroup of order $2$ over $E^0(BC_2)/I$. Then the additive $C_2$ power operation is
$$\begin{aligned}
P\colon E^0(\mathbb{CP}^\infty)&\longrightarrow E^0(\mathbb{CP}^\infty\times BC_2)/I\\
E^0[[u]]&\longrightarrow \big(E^0[d]/(d^3-ad-2)\big)[[u]],\\
u&\longmapsto\frac{u^2-du}{1+d^2u}.
\end{aligned}$$ {.primary}
On coefficients, the same operation sends [$a$ to $a^2+3d-ad^2$](#reference/height-two-power-operations?at=e2-p2-power).

For the operation [before quotienting by transfers](#reference/height-two-power-operations?at=e2-total-power), the same expression uses the Euler class of the sign line in place of $d$.

## Details

### Explanation {.explanation}

For a variable point $T$ the quotient isogeny pulls its target coordinate back to $-u(T)\,u(T+_C Q)$. Translation by $Q$ sends $u$ to $(d-u)/(1+d^2u)$.

### Expansion in the coordinate

In Rezk’s §3 the expansion is
$$\begin{aligned}
P(u)&=-du+(ad+3)u^2-(a^2d+3d^2+2a)u^3\\
&\qquad +(a^3d+5ad^2+2a^2+6d)u^4+O(u^5).
\end{aligned}$$
In the basis $1,d,d^2$, the coefficient of $1$ is $Q_0(u)=3u^2+O(u^3)$. The last display of Rezk’s §4 prints $-3u^2$ for this term; the expansion above agrees with the quotient isogeny of §3.

## Sources

- [Li · Level structures and cyclic power operations on the homology of $\mathbb E_\infty$ spaces (preprint, 2026)](https://arxiv.org/pdf/2607.18670) — Fact 5.2 and the preceding formula for $u'$, p. 16; the translation formula is due to Schumann, Remark 3.3.3.
- [Rezk · Power operations for Morava $E$-theory of height 2 at the prime 2 (preprint, 2008)](https://arxiv.org/pdf/0812.1320v1) — §3, pp. 5–6, equations for translation by $Q$, the isogeny and the expansion of $u'$ through $u^6$; §4, pp. 7–8, the transfer quotient, coefficient operation and operations on $E^0(\mathbb{CP}^\infty)$.
