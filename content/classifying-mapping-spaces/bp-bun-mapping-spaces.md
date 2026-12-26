---
kind: Mapping spaces
objects: [ba-finite, bcp, u-group]
related: [finite-groups-mapping-spaces, finite-groups-mapping-cp, bg-bu-mapping-spaces]
names:
  - 'Map(BP,BU(n))'
  - 'Vector bundles on the classifying space of a finite p-group'
  - 'Dwyer–Zabrodsky theorem for unitary groups'
  - name: 'BC2 BU(2)'
    heading: Example. $BC_2\to BU(n)$
  - name: 'Map(BC2,BU(2))'
    heading: Example. $BC_2\to BU(n)$
  - name: 'Rank n complex vector bundles on BC2'
    heading: Example. $BC_2\to BU(n)$
index:
  - Dwyer–Zabrodsky theorem
  - centralizer
  - complex representations
---

# $BP\to BU(n)$ for finite $p$-groups

## Result

Let $P$ be a finite $p$-group. Every complex vector bundle of rank $n$ on $BP$ comes from an $n$-dimensional representation of $P$, unique up to isomorphism. By the Dwyer–Zabrodsky theorem,
$$\begin{aligned}
\operatorname{Hom}(P,U(n))/U(n)&\xrightarrow{\ \sim\ }[BP,BU(n)]\\
[\rho]&\longmapsto [B\rho].
\end{aligned}$$

For the $p$-completed target we can also describe the component of $B\rho$ in terms of the multiplicities of the irreducible representations $V_\lambda$ in $\rho$. If $\rho\cong\bigoplus_\lambda V_\lambda^{\oplus m_\lambda}$, then
$$\begin{aligned}
\operatorname{Map}(BP,BU(n)^\wedge_p)_{B\rho}
&\simeq (BC_{U(n)}(\rho(P)))^\wedge_p\\
&\simeq\prod_\lambda BU(m_\lambda)^\wedge_p.
\end{aligned}$$ {.primary}
Evaluation at the basepoint is induced by the inclusion of the centralizer in $U(n)$.

## Details

### Explanation {.explanation}

The homomorphism $P\times C_{U(n)}(\rho(P))\to U(n)$ sending $(g,h)$ to $\rho(g)h$ induces a map
$$BC_{U(n)}(\rho(P))\longrightarrow\operatorname{Map}(BP,BU(n))_{B\rho}.$$
It is an isomorphism on $\mathbb F_p$-homology. For the target $BU(n)^\wedge_p$, the induced map from $(BC_{U(n)}(\rho(P)))^\wedge_p$ is an equivalence by Broto–Kitchloo, Proposition 7.5. By Schur’s lemma, a unitary transformation commuting with $P$ acts on each $V_\lambda\otimes\mathbb C^{m_\lambda}$ by the identity on $V_\lambda$ and a unitary transformation on $\mathbb C^{m_\lambda}$.

### Example. $BC_2\to BU(n)$

Let $L$ be the complex sign line on $BC_2$. The $n+1$ isomorphism classes of rank $n$ bundles are
$$1^{\oplus(n-j)}\oplus L^{\oplus j},\qquad 0\le j\le n.$$
For instance, in $\operatorname{Map}(BC_2,BU(2)^\wedge_2)$ the components of $1\oplus1$ and $L\oplus L$ are each equivalent to $BU(2)^\wedge_2$, whereas the component of $1\oplus L$ is equivalent to $BU(1)^\wedge_2\times BU(1)^\wedge_2$.

## Sources

- [Broto–Kitchloo · Classifying spaces of Kac-Moody groups (2002)](https://math.jhu.edu/~nitu/papers/fulltext-2.pdf#page=24) — Proposition 7.2, pp. 644–645, for Dwyer–Zabrodsky’s classification and the mod-$p$ homology comparison. Proposition 7.5, p. 646, gives the equivalence for the completed target. The product description specializes the centralizer to $U(n)$.
