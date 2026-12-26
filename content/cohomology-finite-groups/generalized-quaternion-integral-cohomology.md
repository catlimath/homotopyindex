---
title: 'H^*(BQ_{4n};Z), integral cohomology of generalized quaternion groups including Q_8'
display: '$H^*(BQ_{4n};\mathbb Z)$, including $Q_8$'
kind: Cohomology
objects: [quaternion-group, hz]
related: [quaternion-mod-two-cohomology, lens-ordinary-cohomology]
aliases:
  - 'integral cohomology of the quaternion group'
  - 'H^*(Q_8;Z)'
  - 'H^*(BQ8;Z)'
  - 'integral cohomology of generalized quaternion groups'
  - 'H^*(Q_{2^n};Z)'
  - 'cohomology of binary dihedral groups'
  - 'periodic cohomology of Q_8'
family: {space: quaternion-group, theory: hz, variance: Cohomology, primes: all, degrees: all}
names:
  - integral cohomology ring of Q8
  - ordinary integral cohomology of the binary dihedral groups
  - name: mod 2 reduction of integral cohomology classes of generalized quaternion groups
    heading: Reduction modulo $2$
index:
  - term: periodic cohomology
    principal: true
  - periodic resolution
  - cup product
  - universal coefficient theorem
---

# Integral cohomology of $BQ_{4n}$

## Scope

Let $Q_{4n}=\langle X,Y\mid X^n=Y^2,\ XYX=Y\rangle$ have order $4n$, with $n\ge1$. In the notation of Tomoda–Zvengrowski, write $\alpha=\alpha_4$, $\gamma'=\gamma'_2$, and, for even $n$, $\gamma=\gamma_2$. Thus $|\alpha|=4$ and $|\gamma|=|\gamma'|=2$.

## Result

For even $n$,
$$H^*(BQ_{4n};\mathbb Z)\cong
\begin{cases}
\mathbb Z[\gamma,\gamma',\alpha]/(2\gamma,2\gamma',4n\alpha,\gamma^2,\gamma'^2,\gamma\gamma'-2n\alpha)&n\equiv2\pmod4,\\
\mathbb Z[\gamma,\gamma',\alpha]/(2\gamma,2\gamma',4n\alpha,\gamma^2,\gamma\gamma'-2n\alpha,\gamma'^2-2n\alpha)&n\equiv0\pmod4.
\end{cases}$$ {.primary}

For odd $n$,
$$H^*(BQ_{4n};\mathbb Z)\cong
\begin{cases}
\mathbb Z[\gamma',\alpha]/(4\gamma',4n\alpha,\gamma'^2-n\alpha)&n\equiv1\pmod4,\\
\mathbb Z[\gamma',\alpha]/(4\gamma',4n\alpha,\gamma'^2-3n\alpha)&n\equiv3\pmod4.
\end{cases}$$ {.computation}

For $d\ge0$,
$$H^d(BQ_{4n};\mathbb Z)\cong\begin{cases}\mathbb Z&d=0,\\0&d\text{ odd},\\(\mathbb Z/2)^2&d\equiv2\pmod4,\ n\text{ even},\\\mathbb Z/4&d\equiv2\pmod4,\ n\text{ odd},\\\mathbb Z/4n&d\equiv0\pmod4,\ d>0.\end{cases}$$ {.computation}

For $d>0$, the periodicity isomorphism is
$$-\smile\alpha\colon H^d(BQ_{4n};\mathbb Z)\xrightarrow{\sim} H^{d+4}(BQ_{4n};\mathbb Z).$$

## Details

### The periodic resolution of the generalized quaternion group {.explanation}

Tomoda–Zvengrowski use the $4$-periodic free resolution of Cartan–Eilenberg for $\mathbb ZQ_{4n}$, verify exactness with an explicit contracting homotopy (Proposition 3.3), and compute products from an explicit diagonal approximation through dimension $4$ (Proposition 3.4); periodicity determines the rest.

### Examples

- For $Q_8$ the degree-two generators have square zero and $\gamma\gamma'=4\alpha\in\mathbb Z/8$.
- For $Q_{2^k}$ with $k\ge4$, $\gamma^2=0$ and $\gamma\gamma'=\gamma'^2=2^{k-1}\alpha$.
- For $Q_4=C_4$ the ring is $\mathbb Z[\gamma']/(4\gamma')$ with $\alpha=\gamma'^2$.

### Integral homology {.aside}

For $d>0$ the universal coefficient theorem gives $H_d(BQ_{4n};\mathbb Z)\cong H^{d+1}(BQ_{4n};\mathbb Z)$ noncanonically.

### Reduction modulo $2$

In the [mod-$2$ presentation](#reference/cohomology-finite-groups?at=quaternion-mod-two-cohomology), $e$ is the reduction of $\alpha$. For even $n$, the degree-two isomorphism is given by $\gamma\mapsto b^2$ and $\gamma^\prime\mapsto ab$. All products of degree-two classes vanish modulo $2$. For odd $n$, $\gamma'$ reduces to the unique nonzero degree-two class $c$, with $c^2=e$.

## Sources

- [Tomoda–Zvengrowski · Remarks on the cohomology of finite fundamental groups of 3-manifolds](https://arxiv.org/abs/0904.1876) — Geom. Topol. Monogr. 14 (2008); §3, Proposition 3.5 (p. 528): the groups $H^l(Q_{4n};\mathbb Z)$; Theorem 3.6 (p. 529): the ring presentation in the four cases $n\bmod4$; Definition 2.1 and the paragraph after it (p. 523): periodicity for groups acting freely on $S^3$.
