---
title: 'The power operation modulo transfers on the parameter $h$ in Zhu’s model of Morava $E$-theory at the prime $3$'
kind: Power operations
objects: [bsigma, en]
aliases:
  - 'The total power operation on the deformation parameter of height-two Morava E-theory at 3 in Zhu’s coordinate'
  - 'total cube on the deformation parameter'
  - 'Zhu psi3(h)'
  - 'Zhu ψ³(h)'
related: [en-sym-prime-full-ring, e2-p2-power]
legacy: proposal
names:
  - Zhu power operations
  - Zhu power operations at 3
  - E_2 power operations at p=3
  - height two power operations at 3
  - Zhu power operation on the deformation parameter
  - psi^3(h) modulo transfers at height two
index:
  - term: additive power operations
    principal: true
  - quotient isogeny
  - transfer ideal
  - subgroup scheme of order p
---

# The additive $\Sigma_3$ power operation on $h$

## Result

Let $E=E_2$ be Zhu’s model of height $2$ Morava $E$-theory at the prime $3$, associated to the family of elliptic curves $y^2+cxy+cy=x^3+x^2$ over $E^0=W(\mathbb F_9)[[h]]$, with $h=c^2+1$, $i^2=-1$, and $c\equiv i\pmod{(3,h)}$. In the formal group coordinate $t=x/y$, let $\alpha=t(Q)t(-Q)$, where $Q$ generates the universal subgroup of order three after base change. Let $I$ be the transfer ideal from $\Sigma_1\times\Sigma_2$. Then
$$\begin{aligned}
\psi^3\colon E^0&\longrightarrow E^0(B\Sigma_3)/I\\
W(\mathbb F_9)[[h]]&\longrightarrow E^0[\alpha]/(\alpha^4-6\alpha^2+(h-9)\alpha-3)\\
i&\longmapsto-i,\\
h&\longmapsto h^3-27h^2+201h-342+(-6h^2+108h-334)\alpha\\
&\qquad +(3h-27)\alpha^2+(h^2-18h+57)\alpha^3.
\end{aligned}$$ {.primary}

## Details

### Example. The curve coefficient $c$

For $c^2=h-1$ and $c\equiv i\pmod{(3,h)}$,
$$\begin{aligned}
\psi^3(c)&=c^3-12c+12c^{-1}+(-6c+20c^{-1})\alpha\\
&\qquad+4c^{-1}\alpha^2+(c-4c^{-1})\alpha^3.
\end{aligned}$$

### Example. The coordinate on $S^2$

Let $t$ also denote the restriction of $x/y$ to $\mathbb{CP}^1=S^2$. Then $E^0(S^2)=E^0[t]/(t^2)$ and $\psi^3(t)=\alpha t$. Thus, in [the expansion in powers of $\alpha$](#reference/height-two-power-operations?at=e2-p3-adem), only $Q_1(t)=t$ is nonzero.

## Sources

- [Zhu · The power operation structure on Morava $E$-theory of height 2 at the prime 3 (preprint, 2012)](https://arxiv.org/pdf/1210.3730v1) — §2.1 (4)–(5), Proposition 6, (18)–(21), Corollary 9, and Example 16.
