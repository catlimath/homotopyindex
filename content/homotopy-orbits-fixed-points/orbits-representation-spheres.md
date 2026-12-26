---
kind: Group actions
objects: [sphere, real-projective]
related: [extended-power-spheres, geometric-cells]
crossReferenceTitle: 'Homotopy orbits and homotopy fixed points of representation spheres'
names:
  - Homotopy orbits of representation spheres
  - Homotopy fixed points of representation spheres
  - Homotopy orbits of sign representation spheres
index:
  - Thom spectrum
  - sign representation
---

# Representation spheres

## Result

Let $V$ be a finite-dimensional real representation of a finite group $G$. Write $S^V$ for the suspension spectrum of its one-point compactification. The homotopy orbits of $S^V$ form the Thom spectrum of the associated bundle $\xi_V=EG\times_G V\to BG$. The homotopy fixed points can also be expressed in terms of Thom spectra. Writing $D Y=\operatorname{map}(Y,\mathbb S)$, we have
$$(S^V)_{hG}\simeq BG^{\xi_V},\qquad
(S^V)^{hG}\simeq D(BG^{-\xi_V}).$$ {.primary}

## Details

### Explanation {.explanation}

Taking homotopy orbits of the one-point compactification of $V$ gives the fiberwise one-point compactification with the section at infinity collapsed. For the second equivalence, $S^V\simeq D(S^{-V})$ and mapping into $\mathbb S$ takes colimits to limits.

### Example. The sign representation of $C_2$

The sign representation $\sigma$ gives the tautological real line $\lambda$ on $\mathbb{RP}^\infty$. Taking homotopy orbits of $S^{k\sigma}$ and homotopy fixed points of its dual gives, for $k\ge1$,
$$\begin{aligned}
(S^{k\sigma})_{hC_2}&\simeq\Sigma^\infty(\mathbb{RP}^\infty/\mathbb{RP}^{k-1}),\\
(S^{-k\sigma})^{hC_2}&\simeq D\bigl(\Sigma^\infty(\mathbb{RP}^\infty/\mathbb{RP}^{k-1})\bigr).
\end{aligned}$$
For $k=2$ the unit sphere $S(2\sigma)$ is the [circle with the half-turn action](#reference/homotopy-orbits-fixed-points?at=orbits-circle). Taking homotopy orbits of $S(2\sigma)_+\to S^0\to S^{2\sigma}$ after suspension gives the cofiber sequence
$$\Sigma^\infty_+(S^1/C_2)\longrightarrow\Sigma^\infty_+ BC_2\longrightarrow
\Sigma^\infty(\mathbb{RP}^\infty/\mathbb{RP}^1).$$
The first map is induced by the classifying map of the double cover $S^1\to S^1/C_2$.

### Explanation {.explanation}

The Thom space of $k\lambda$ over $\mathbb{RP}^m$ is $\mathbb{RP}^{m+k}/\mathbb{RP}^{k-1}$.

## Sources

- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/pdf/1401.2581#page=12) — §5, preceding (5.h), for the stunted projective spectra. The fixed point formula follows by duality.
