---
title: 'The $K(1)$-local power operation on Zhu’s parameter $h$ at $p=3$'
kind: Power operations
objects: [en, bsigma]
aliases:
  - 'Zhu height one power operation at the prime 3'
  - 'power operations on K(1)-localized height two Morava E-theory'
  - 'canonical subgroup root of the Zhu quartic'
related: [e2-p3-power]
names:
  - K(1) local psi^3 on Zhu's parameter h at 3
  - K(1) localization of Zhu's power operation
index:
  - canonical subgroup
  - transfer ideal
  - term: power operation
    principal: true
---

# The $K(1)$-local operation at $p=3$

## Scope

Let $E=E_2$ be Zhu’s model of Morava $E$-theory at the prime $3$, with $E^0=W(\mathbb F_9)[[h]]$, and put $F=L_{K(1)}E$. The degree-zero ring of $F$ is $F^0=(E^0[h^{-1}])^\wedge_3$. Here $h=c^2+1$ and $c$ is the unit with $c\equiv i\pmod{(3,h)}$ in $E^0$, for $i^2=-1$ in $W(\mathbb F_9)$.

## Result

The power operation modulo transfers $\psi_F^3\colon F^0\to F^0$ sends $i$ to $-i$. Its value on $h$ starts with
$$\psi_F^3(h)=h^3-27h^2+183h-180+186h^{-1}+1674h^{-2}+\cdots.$$ {.primary}
The omitted terms have successively lower powers of $h$ and their coefficients tend to zero 3-adically.

For $b=h,c$, the exact formula is $\psi_F^3(b)=\psi^3(b)|_{\alpha=\alpha_0}$, with [Zhu’s polynomials for $\psi^3(h)$ and $\psi^3(c)$](#reference/height-two-power-operations?at=e2-p3-power), evaluated at the unique root $\alpha_0\in F^0$ with
$$\alpha_0^4-6\alpha_0^2+(h-9)\alpha_0-3=0,\qquad \alpha_0\equiv0\pmod{3}.$$

## Details

### Explanation {.explanation}

The root $\alpha_0$ classifies the order-three subgroup of the height-one formal group. The transfer quotient $E^0(B\Sigma_3)/I$ is free of rank four over $E^0$. Extending scalars to $F^0$ preserves that rank; evaluating $\alpha$ at $\alpha_0$ gives the map to $F^0$. The equation can be iterated as $\alpha_0=(3+6\alpha_0^2-\alpha_0^4)/(h-9)$, beginning with zero.

## Sources

- [Zhu · The power operation structure on Morava $E$-theory of height 2 at the prime 3 (preprint, 2012)](https://arxiv.org/pdf/1210.3730v1) — Corollary 9 and §4, especially the Laurent expansion at the end of the section.
