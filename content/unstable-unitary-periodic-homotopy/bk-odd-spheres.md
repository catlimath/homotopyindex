---
kind: Homotopy groups
objects: [sphere, kn]
related: [goodwillie-odd-periodic, v1-odd-spheres-odd]
names:
  - Bousfield–Kuhn functor on odd spheres
  - Bousfield–Kuhn spectrum of S^3
  - v1-periodic homotopy of spheres at 2
index:
  - Goodwillie tower
  - Moore spectrum
---

# Odd spheres

## Result

Write $QZ=\Omega^\infty\Sigma^\infty Z$. For $m\ge1$, $\Phi_1 QS^{2m+1}\simeq\Sigma^{2m+1}L_{K(1)}\mathbb S$. For the sphere itself the answer involves a finite complex which depends on $m$.
$$\Phi_1 S^{2m+1}\simeq
\begin{cases}
\Sigma^{2m}L_{K(1)}(\mathbb S/p^m)&p\text{ odd},\\
\Sigma^{2m+1}L_{K(1)}\Sigma^\infty\mathbb{RP}^{2m}&p=2.
\end{cases}$$ {.primary}
Here $\mathbb S/p^m$ is the cofiber of $p^m$ on the sphere spectrum, and the suspension spectrum of $\mathbb{RP}^{2m}$ is reduced.

## Details

### Example. $S^3$

Since $\mathbb{RP}^2$ is the cofiber of $2\colon S^1\to S^1$, we get
$$\Phi_1 S^3\simeq
\begin{cases}
\Sigma^2 L_{K(1)}(\mathbb S/p)&p\text{ odd},\\
\Sigma^4 L_{K(1)}(\mathbb S/2)&p=2.
\end{cases}$$
For instance, at an odd prime, smashing with $\mathrm{KU}_p^\wedge$ and $K(1)$-localizing gives $\Sigma^2\mathrm{KU}_p^\wedge/p$ for $S^3$ and $\Sigma^3\mathrm{KU}_p^\wedge$ for $QS^3$.

### The Goodwillie tower

The first stage of the Goodwillie tower of the identity is stabilization. On an odd sphere the $p^n$th stage already gives all the $v_n$-periodic homotopy.
$$\Phi_n S^{2m+1}\xrightarrow{\sim}\Phi_n P_{p^n}\mathrm{Id}(S^{2m+1}).$$
See [the periodic layers and the boundary at height one](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-periodic) and the [odd-primary groups by degree](#reference/unstable-sphere-goodwillie?at=v1-odd-spheres-odd).

## Sources

- [Heuts · Lie algebras and vₙ-periodic spaces (2018)](https://arxiv.org/pdf/1803.06325#page=9) — pp. 8–9, just before Corollary 2.16, for the odd-primary sphere calculation of Thompson and Bousfield.
- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Theorems 8.9–8.10 and Example 8.11 for the finite tower and the projective-space model at $p=2$.
- [Zhu · Morava E-homology of Bousfield–Kuhn functors on odd-dimensional spheres (2018)](https://yifeizhu.github.io/bkos.pdf#page=4) — §1.2, Proposition 5, for the completed homology comparison.
