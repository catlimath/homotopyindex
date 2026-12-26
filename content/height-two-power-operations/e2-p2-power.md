---
title: 'The additive $C_2$ power operation on the Lubin–Tate parameter $a$ in Rezk’s model of height $2$ Morava $E$-theory'
kind: Power operations
objects: [bsigma, en]
aliases:
  - 'The total power operation on the deformation parameter of height-two Morava E-theory at 2 in Rezk’s coordinate'
  - 'total square on the deformation parameter'
  - 'Rezk P(a)'
related: [e2-p2-coordinate, e2-p2-adem, en-sym-prime-full-ring]
legacy: proposal
names:
  - Rezk P(a)
  - Rezk power operation on a
  - Rezk power operations
  - Rezk power operations at 2
  - E_2 power operations at p=2
  - height two power operations at 2
  - Rezk power operation on the Lubin Tate parameter a
  - additive C2 power on a at height two
index:
  - transfer ideal
  - term: additive power operations
    principal: true
  - subgroup scheme of order p
  - Lubin–Tate deformation
---

# The additive $C_2$ power operation on $a$

## Result

Let $E=E_2$ denote Rezk’s model of height $2$ Morava $E$-theory at the prime $2$, associated to the family of elliptic curves
$$C\colon Y^2Z+aXYZ+YZ^2=X^3\qquad\text{over } E^0=\mathbb Z_2[[a]].$$

The formal group of $E$ is the completion of $C$ at the identity $[0:1:0]$. In Rezk’s notation, $u=X/Y$ is a coordinate on this formal group.

Let $I\subset E^0(BC_2)$ be the transfer ideal from the trivial subgroup. Over $E^0(BC_2)/I$, let $Q$ generate the universal subgroup of order $2$ in $\widehat C$, and write $d=u(Q)$. The additive $C_2$ power operation is
$$\begin{aligned}
P\colon E^0&\longrightarrow E^0(BC_2)/I\\
\mathbb Z_2[[a]]&\longrightarrow \mathbb Z_2[[a]][d]/(d^3-ad-2)\\
a&\longmapsto a^2+3d-ad^2.
\end{aligned}$$ {.primary}

In the basis $1,d,d^2$ the [individual operations](#reference/height-two-power-operations?at=e2-p2-adem) therefore satisfy $Q_0(a)=a^2$, $Q_1(a)=3$, and $Q_2(a)=-a$.

## Sources

- [Rezk · Power operations for Morava $E$-theory of height 2 at the prime 2 (preprint, 2008)](https://arxiv.org/pdf/0812.1320v1) — §3, pp. 5–7 (curve, coordinate and isogeny); §4, pp. 7–8 (transfer quotient, the residue field and the formula on $a$).
