---
title: 'The action of $\mathbb Z_p^\times$ on the Bott powers in $\pi_*KU_p^\wedge$'
group: Height one and the image of J
keywords: KU Adams operations Bott element height one Morava stabilizer group
objects: [ku-periodic]
aliases: ['p-adic Adams operations on Bott powers']
related: [ku-ko-coefficients, ko-psi-three, k1-rezk-log]
alsoIn: [operations]
legacy: proposal
names:
  - Stable Adams operations
  - Adams operation on the Bott class in completed KU
  - Adams operations on Bott powers
  - name: Adams operation psi p in the Goodwillie tower of an odd sphere
    heading: Example. $\psi^p$ in the Goodwillie tower of $S^{2m+1}$
index:
  - term: Adams operations
    principal: true
  - term: stable Adams operations
    principal: true
  - p-adic interpolation
  - Bott element
---

# The Bott class and stable Adams operations

## Result

Let $L$ be the tautological line on $\mathbb{CP}^1$ and $u=[L]-1\in\widetilde{\mathrm{KU}}^0(\mathbb{CP}^1)=\pi_2\mathrm{KU}$ be the Bott class. Since $u^2=0$ in $\mathrm{KU}^0(\mathbb{CP}^1)$, the line bundle formula gives $\psi^k(u)=(1+u)^k-1=ku$ for $k\ge1$. On the external product of $m$ copies of $u$ this gives
$$\psi^k(u^{\boxtimes m})=k^m u^{\boxtimes m}\quad\text{in }\widetilde{\mathrm{KU}}^0(S^{2m}),\qquad m\ge 1.$$

In $\pi_*\mathrm{KU}$ the Bott class is invertible. A multiplicative stable operation sending $u$ to $ku$ must therefore send $u^{-1}$ to $k^{-1}u^{-1}$. After inverting $k$, $\psi^k$ extends to a ring map on $\mathrm{KU}[1/k]$.

At a prime $p$, the stable Adams operations for $p\nmid k$ extend continuously to an action of $\mathbb Z_p^\times$ on $\mathrm{KU}_p^\wedge$. On coefficients, for $a\in\mathbb Z_p^\times$,
$$\begin{aligned}
\psi^a\colon\pi_*\mathrm{KU}_p^\wedge&\longrightarrow\pi_*\mathrm{KU}_p^\wedge\\
\mathbb Z_p[u^{\pm1}]&\longrightarrow\mathbb Z_p[u^{\pm1}]\\
u^m&\longmapsto a^m u^m\qquad(m\in\mathbb Z).
\end{aligned}$$ {.primary}

For $k=p$ we still have the operation $\psi^p$ on $\mathrm{KU}^0(X)$ for spaces $X$. It occurs both in [Rezk’s logarithm](#reference/rezk-logarithm?at=k1-rezk-log) and in the Goodwillie tower of an odd sphere.

## Details

### Example. $\psi^p$ in the Goodwillie tower of $S^{2m+1}$

Let $E=\mathrm{KU}_p^\wedge$ and $m\ge1$. In completed $E$-homology, the [boundary at height one](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-periodic&heading=The+boundary+at+height+one) is dual, up to sign, to the degree-zero operation $\psi^p$ on $\widetilde E^0(S^{2m})$. The distinction between writing $S^{2m+1}=\Sigma S^{2m}$ and suspending $S^{2m+1}$ matters here.
$$\begin{array}{c|cc}
 &\widetilde E^0(S^{2m})&\widetilde E^0(S^{2m+2})\\ \hline
\psi^p&\times p^m&\times p^{m+1}
\end{array}$$
The boundary is multiplication by $\pm p^m$. Evaluating $\psi^p$ on $\Sigma S^{2m+1}$ instead introduces one more Bott factor.

## Sources

- [Davies · Constructing and calculating Adams operations on dualisable topological modular forms](https://arxiv.org/html/2104.13407v5) — Introduction: ψᵏ on the Bott generator and its inverse after inverting k.
- [Davis · A continuous p-adic action on the K(2)-local algebraic K-theory of p-adic complex K-theory](https://arxiv.org/html/2308.02063) — Introduction: the continuous action by p-adic Adams operations on p-complete $\mathrm{KU}$.
- [Rognes · The Adams spectral sequence (2012)](https://www.mn.uio.no/math/personer/vit/rognes/papers/notes.050612.pdf#page=118) — §9.1, pp. 117–118, preceding Theorem 9.1, for the stable operations and the completed coefficient rings.
- [Behrens–Rezk · The Bousfield–Kuhn functor and topological André–Quillen cohomology](https://arxiv.org/abs/1712.03045v3) — §1: completed $E$-homology convention; (5.3), proof of Lemma 5.6, and Theorem 5.9: the shift, even grading, and Koszul term; (2.11)–(2.14) and Theorem 9.1 for the suspension isomorphism and the identification of the attaching maps with the dual Koszul differentials.
- [Rezk · Power operations in Morava E-theory: structure and calculations, draft (2013)](https://www.rezk.web.illinois.edu/power-ops-ht-2.pdf) — Example 2.13 and §§8.2–8.4 for the two-term complex. His sphere is $S^{2m-1}$, so his exponent $m-1$ becomes $m$ here. The Bott class calculation above evaluates the differential in complex $K$-theory.
