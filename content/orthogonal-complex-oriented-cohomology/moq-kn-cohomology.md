---
kind: Cohomology
objects:
  - moq
  - bo
  - kn
  - bp
aliases:
  - K(n)^*(MO(q))
  - reduced Morava K cohomology of the universal real Thom space
  - The top Chern class ideal and $\widetilde K(n)^*(MO(q))$ at $p=2$
  - Stable $\mathrm{BP}$- and Morava $K$-cohomology of $BO$
  - BP^*(BO)
  - K(n)^*(BO)
  - stable orthogonal Chern classes
  - restriction from BO to BO(q) in BP and Morava K-theory
  - Stable $\mathrm{BP}$- and $K(n)$-cohomology of $BO$
  - BP^*(MO(q))
  - reduced Brown Peterson cohomology of the universal real Thom space
  - Brown Peterson top Chern class ideal
  - The top Chern class ideal $\widetilde{\mathrm{BP}}^*(MO(q))$
related:
  - boq-kn-cohomology
  - boq-kn-homology
family:
  space: moq
  theory: kn
  variance: Cohomology
  primes:
    - 2
  heights: positive-finite
  degrees: all
names:
  - Morava K-cohomology of MO(q)
  - reduced K(n)^*(MO(q))
  - reduced K(n)-cohomology of the Thom space of the universal real line at 2
  - Brown–Peterson cohomology of BO
  - K(n)^*(BO)
  - Morava K-cohomology of BO
  - BP-cohomology of MO(q)
  - reduced Brown–Peterson cohomology of the universal real Thom space
  - Brown–Peterson cohomology restriction from BO(q) to BO(q-1) at 2
index:
  - term: zero section
    principal: true
  - sphere bundle
  - complexification
  - formal inverse
  - Milnor exact sequence
title: Stabilization and the Thom ideal
---

# Stabilization and the Thom ideal

## Result

Let $E=\mathrm{BP}$ or $K(n)$, $n\ge1$, at any prime. Adding a trivial line gives an inclusion $BO(q-1)\to BO(q)$. In the [Chern class ring](#reference/orthogonal-complex-oriented-cohomology?at=boq-kn-cohomology) of the complexified universal bundle, restriction sets $c_q=0$ and preserves $c_i$ for $i<q$. For $BO$ and the Thom space $MO(q)$ of the universal real $q$-plane bundle, $q\ge1$, we have

$$
\begin{aligned}
E^*(BO)&\cong\varprojlim_q E^*(BO(q)),\\
\widetilde E^*(MO(q))&\cong (c_q)\subset E^*(BO(q)).
\end{aligned}
$$ {.primary}

Thus a stable class is a compatible family of series in the $c_i$, taken modulo the conjugation relations in each rank.

The second isomorphism is pullback along the zero section $BO(q)\to MO(q)$. It identifies reduced cohomology with the ideal $(c_q)$ both as a nonunital ring and as an $E^*(BO(q))$-module. In particular, at odd primes the reduced cohomology vanishes for odd $q$.

## Details

### Explanation {.explanation}

Since the unit sphere bundle of the universal real $q$-plane bundle $\xi_q$ has the homotopy type of $BO(q-1)$, we have a cofiber sequence

$$
BO(q-1)\longrightarrow BO(q)\longrightarrow MO(q).
$$

Setting $c_q=0$ amounts to setting one Chern root equal to zero, so the conjugation relations become exactly those for rank $q-1$. It follows that restriction is surjective with kernel $(c_q)$. In the long exact sequence this identifies $\widetilde E^*(MO(q))$ with the kernel, and in the Milnor sequence for $BO$ the surjectivity implies that $\varprojlim^1$ vanishes.

### Example. An annihilator in rank one

At $p=2$, let $z=c_1(\xi_1\otimes\mathbb C)$. Form $h(t)=[2]_F(t)/t$ in $\mathrm{BP}^*[[t]]$ before substituting $t=z$. The [rank-one relation](#reference/orthogonal-complex-oriented-cohomology?at=boq-kn-cohomology) gives $zh(z)=0$, yet $h(z)$ restricts to $2$ at the basepoint. Thus $h(z)$ is a nonzero annihilator of the Thom ideal $(z)$.

In $K(n)$, $h(z)$ becomes $v_nz^{N-1}$ for $N=2^n$. The ideal $(z)\subset K(n)^*[z]/(z^N)$ gives

$$
\widetilde{K(n)}^*(MO(1))=K(n)^*\{z,z^2,\ldots,z^{N-1}\}.
$$

Over $K(n)^*(BO(1))$ this module is not free, since the nonzero class $z^{N-1}$ annihilates every element.

## Sources

- [Wilson · The complex cobordism of $BO_n$ (1984)](https://math.jhu.edu/~wsw/papers2/math/22-BO-1984.pdf#page=2) — Theorem 2 and the exact sequence on p. 353.
- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=8) — §5, proof of Theorem 5-1, p. 3054, for both Thom ideals. The rank-one annihilator follows from the $2$-series relation.
- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava $K$-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf#page=14) — §2.5, pp. 160–163, for stable $\mathrm{BP}$-cohomology. The inverse limit description follows here from the rank restrictions.
