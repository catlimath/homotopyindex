---
title: 'Total power operations before quotienting by transfers, at height two and primes 2 and 3'
kind: Power operations
objects: [en, bsigma, cp, bcp]
aliases:
  - 'full total power operations on Rezk a and Zhu h'
  - 'total C2 power before transfers on the coordinate u'
  - 'nonadditive power operation on Rezk a+1'
  - 'unquotiented Sigma3 power operation on Zhu h'
  - 'Rezk P(a) before transfers'
  - 'before transfer P(a)'
  - 'Zhu P(h) before transfers'
  - 'total C2 power on a'
  - 'total Sigma3 power on h'
related: [e2-p2-power, e2-p2-coordinate, e2-p3-power, en-sym-prime-full-ring]
names:
  - total C2 power on Rezk's parameter before transfers
  - name: total Sigma3 power on Zhu's parameter before transfers
    heading: Example. The total $\Sigma_3$ power at $p=3$
  - unquotiented total power operations at height two
  - name: full Sigma3 power operation in Zhu's height two model at 3
    heading: Example. The total $\Sigma_3$ power at $p=3$
  - name: recovering the full height two power operation from the transfer quotient at primes 2 and 3
    heading: Explanation
index:
  - transfer ideal
  - Euler class
  - term: total power operation
    principal: true
---

# Recovering the total power

## Result

For $E=E_2$ in Rezk’s model at $p=2$ or Zhu’s model at $p=3$, the total power of $x\in E^0$ is determined by its restriction to the trivial subgroup and its image modulo the transfer ideal $I$. Under [Rezk’s pullback isomorphism](#reference/cohomology-symmetric-groups?at=en-sym-prime-full-ring),
$$\begin{aligned}
E^0(B\Sigma_p)&\xrightarrow{\sim}E^0\times_{E^0/p}\big(E^0(B\Sigma_p)/I\big)\\
P_{\Sigma_p}(x)&\longmapsto \big(x^p,P_{\Sigma_p}(x)\bmod I\big).
\end{aligned}$$
The second component is [Rezk’s $P(x)$](#reference/height-two-power-operations?at=e2-p2-power) at $p=2$ and [Zhu’s $\psi^3(x)$](#reference/height-two-power-operations?at=e2-p3-power) at $p=3$.

Let $z$ be the degree-zero Euler class of the reduced permutation representation in the chosen coordinate. In these models $E^0(B\Sigma_p)=E^0[z]/(z f(z))$, where $I=(f(z))$ and $f(0)=-p$. The maps to $E^0/p$ are reduction modulo $p$ on the first factor and evaluation at $z=0$ modulo $p$ on the second. If $G(z)$ represents the second component, then
$$P_{\Sigma_p}(x)=G(z)+\frac{G(0)-x^p}{p}f(z).$$

## Details

### Explanation {.explanation}

The two components agree modulo $p$ at $z=0$, and the correction term gives the required restriction at $z=0$ without changing the class modulo $I$. For the [coordinate on $\mathbb{CP}^\infty$](#reference/height-two-power-operations?at=e2-p2-coordinate), the projective bundle theorem gives the same pullback coefficientwise in $u$.

### Example. The total square at $p=2$

Let $E=E_2$ be Rezk’s theory for $y^2+axy+y=x^3$. In the formal group coordinate $u=x/y$, let $z$ be the Euler class of the complex sign line. Then $E^0(BC_2)=E^0[z]/(z(z^3-az-2))$, and $z$ maps to $d$ modulo transfers. The total square satisfies
$$\begin{aligned}
P_{C_2}(a)&=a^2+3z-az^2,\\
P_{C_2}(u)&=\frac{u^2-zu}{1+z^2u}\in E^0(BC_2)[[u]],\\
P_{C_2}(a+1)-P_{C_2}(a)-1&=-a(z^3-az-2).
\end{aligned}$$

### Example. The total $\Sigma_3$ power at $p=3$

Let $E=E_2$ be Zhu’s theory for $y^2+cxy+cy=x^3+x^2$, with $h=c^2+1$, $i^2=-1$, and $c\equiv i\pmod{(3,h)}$. Let $z$ be the Euler class of the reduced permutation representation in the coordinate $x/y$. Then
$$E^0(B\Sigma_3)=E^0[z]/(z f(z)),\qquad f(z)=z^4-6z^2+(h-9)z-3.$$
For $x=h,c$, let $G_x$ be the cubic representative of [Zhu’s $\psi^3(x)$](#reference/height-two-power-operations?at=e2-p3-power) in $\alpha$. Since $z$ maps to $\alpha$ modulo transfers,
$$\begin{aligned}
P_{\Sigma_3}(h)&=G_h(z)+(-9h^2+67h-114)f(z),\\
P_{\Sigma_3}(c)&=G_c(z)+(-4c+4c^{-1})f(z),\\
P_{\Sigma_3}(i)&=-i.
\end{aligned}$$

## Sources

- [Rezk · The congruence criterion for power operations in Morava $E$-theory (2009)](https://arxiv.org/pdf/0902.2499v2) — §3.23 and Propositions 3.24–3.25, p. 12 (quotient operation and restriction to the basepoint); Proposition 10.5, p. 37 (pullback and augmentation on the transfer ideal). The full-target values above are obtained by applying these results to the following quotient formulas.
- [Rezk · Power operations for Morava $E$-theory of height 2 at the prime 2 (preprint, 2008)](https://arxiv.org/pdf/0812.1320v1) — §§3–4, pp. 5–8, the coordinate, the quotient isogeny and the operation on $a$.
- [Li · Level structures and cyclic power operations on the homology of $\mathbb E_\infty$ spaces (preprint, 2026)](https://arxiv.org/pdf/2607.18670) — Fact 5.2, p. 16 (Schumann’s translation formula) and the preceding formula for $u'$.
- [Zhu · The power operation structure on Morava $E$-theory of height 2 at the prime 3 (preprint, 2012)](https://arxiv.org/pdf/1210.3730v1) — Proposition 6, (18)–(21), and Corollary 9, pp. 9–11, for the values modulo transfers.
