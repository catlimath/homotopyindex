---
kind: Group actions
objects: [sphere, c2-bredon]
related: [geometric-fixed-points-type, orbits-representation-spheres]
crossReferenceTitle: 'Geometric fixed points of orbits and representation spheres'
names:
  - Geometric fixed points of a representation sphere
  - Geometric fixed points of a suspension spectrum
  - Geometric fixed points of Euler classes
index:
  - sign representation
  - Euler class
  - orbit cells
---

# Orbits and representation spheres

## Result

Let $A$ be a based $G$-space and $V$ a real $G$-representation. For a genuine $G$-spectrum $X$ we have
$$\begin{aligned}
\Phi^G(\Sigma^\infty_G A)&\simeq\Sigma^\infty(A^G),\\
\Phi^G(S^V\otimes X)&\simeq S^{V^G}\otimes\Phi^G X.
\end{aligned}$$ {.primary}
In particular, an orbit $G/H$ contributes
$$\Phi^G(\Sigma^\infty_{G,+}G/H)\simeq
\begin{cases}
\mathbb S&H=G,\\
0&H\ne G.
\end{cases}$$ {.computation}
Since $\Phi^G$ preserves cofiber sequences, we can apply these formulas to the cells of $X$ and take geometric fixed points of their attaching maps.

## Details

### Euler classes

The Euler map $a_V\colon S^0\to S^V$ sends the non-basepoint to the origin. Its image under $\Phi^G$ is $a_{V^G}$, which is the identity of $S^0$ if $V^G=0$ and null if $\dim V^G>0$.

### Example. The sign representation

For the sign representation $\sigma$ of $C_2$, the unit sphere is a free orbit. This gives the cofiber sequence
$$\Sigma^\infty_{C_2,+} C_2\longrightarrow\mathbb S
\xrightarrow{a_\sigma}S^\sigma.$$
Taking geometric fixed points gives $0\to\mathbb S\xrightarrow{\mathrm{id}}\mathbb S$. In this sequence, killing the free orbit is equivalent to making $a_\sigma$ invertible. The underlying map of spectra $\mathbb S\to\Sigma\mathbb S$ is zero.

## Sources

- [Hill–Hopkins–Ravenel · On the nonexistence of elements of Kervaire invariant one (2016)](https://arxiv.org/pdf/0908.3724#page=31) — Proposition 2.45(iii)–(iv) and Definition 3.11 for Euler classes. The example uses the unit sphere of the sign representation.
- [Schwede · Lectures on equivariant stable homotopy theory (2026)](https://www.math.uni-bonn.de/~schwede/equivariant.pdf#page=73) — Example 7.7, calculation on suspension spectra.
