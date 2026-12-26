---
kind: Homotopy groups
objects: [bp, johnson-wilson]
related: [bp-module-localization, ku-localizations, telescopic-localization]
names:
  - L_n BP
  - Ln BP
  - E(n) localization of BP
  - L_n of flat BP modules
  - Brown Peterson generalized fractions
  - Base change for BP modules
  - L_n of BP cooperations
---

# $\pi_*L_n\mathrm{BP}$ and flat $\mathrm{BP}$-modules

## Result

At height $n$, the analogue of the [class $1/(pv_1)$](#reference/ln-localization?at=ln-height-one) is $1/(pv_1\cdots v_n)$. For $n\ge1$ we have an isomorphism of graded $\mathrm{BP}_*$-modules
$$\pi_*L_n\mathrm{BP}\cong\mathrm{BP}_*\oplus
\Sigma^{-n}\mathrm{BP}_*/(p^\infty,v_1^\infty,\ldots,v_n^\infty).$$ {.primary}
The localization map sends $x$ to $(x,0)$.

Put $v_0=p$. In the second summand we use
$$\frac{\mathrm{BP}_*}{(v_0^\infty,\ldots,v_n^\infty)}
=\frac{\mathrm{BP}_*[v_0^{-1},\ldots,v_n^{-1}]}
{\displaystyle\sum_{i=0}^n\mathrm{BP}_*[v_j^{-1}\mid j\ne i,\ 0\le j\le n]}.$$
For homogeneous $x\in\mathrm{BP}_*$ and $a_i\ge1$, the fraction $\dfrac{x}{p^{a_0}v_1^{a_1}\cdots v_n^{a_n}}$ has degree $|x|-n-\sum_{i=1}^n2a_i(p^i-1)$ in the desuspended summand.

Since $L_n$ is smashing, for any $\mathrm{BP}$-module $M$ we have
$$L_nM\simeq L_n\mathrm{BP}\otimes_{\mathrm{BP}}M.$$
If $\pi_*M$ is flat over $\mathrm{BP}_*$, we also have the following isomorphisms on homotopy.
$$\begin{aligned}
\pi_*L_nM&\cong\pi_*L_n\mathrm{BP}\otimes_{\mathrm{BP}_*}\pi_*M\\
&\cong\pi_*M\oplus\Sigma^{-n}
\frac{\pi_*M}{(p^\infty,v_1^\infty,\ldots,v_n^\infty)}.
\end{aligned}$$ {.computation}
The same description by fractions applies with $x\in\pi_*M$, and again $x\mapsto(x,0)$.

## Details

### Explanation {.explanation}

Since $L_n$ is smashing, $L_n\mathrm{BP}\simeq\mathrm{BP}\otimes L_n\mathbb S$. Hovey–Strickland compute the homotopy groups of the latter. The unit $\mathbb S\to L_n\mathbb S$ identifies $\mathrm{BP}_*$ with the first summand.

For $L_nM\simeq L_n\mathrm{BP}\otimes_{\mathrm{BP}}M$ the Künneth spectral sequence has
$$E^2_{s,t}=\operatorname{Tor}^{\mathrm{BP}_*}_{s,t}(\pi_*L_n\mathrm{BP},\pi_*M)
\Longrightarrow\pi_{s+t}L_nM.$$
Flatness forces the terms with $s>0$ to vanish. This vanishing alone suffices for the tensor product formula.

### Example. $L_1\mathrm{BP}$

At height one the second summand is
$$\Sigma^{-1}(\mathbb Q/\mathbb Z_{(p)})[v_2,v_3,\ldots]\{v_1^{-1},v_1^{-2},\ldots\}.$$
Here multiplication by $v_1$ sends $av_1^{-j}$ to $av_1^{1-j}$ for $j>1$ and kills $av_1^{-1}$.

### Example. $\mathrm{BP}/p$

Since $p$ kills $\pi_*(\mathrm{BP}/p)$, the [torsion calculation](#reference/ln-localization?at=ln-torsion) gives $L_1(\mathrm{BP}/p)\simeq(\mathrm{BP}/p)[v_1^{-1}]$. Ordinary base change on homotopy groups gives a different answer.
$$\begin{aligned}
\pi_*L_1(\mathrm{BP}/p)&\cong\mathbb F_p[v_1^{\pm1},v_2,\ldots],\\
\pi_*L_1\mathrm{BP}\otimes_{\mathrm{BP}_*}\mathrm{BP}_*/p
&\cong\mathbb F_p[v_1,v_2,\ldots].
\end{aligned}$$
The fraction summand of $\pi_*L_1\mathrm{BP}$ is $p$-divisible, so it vanishes modulo $p$. The ordinary tensor product misses $v_1^{-1}$ in degree $-2(p-1)$.

### Example. $\mathrm{BP}\otimes\mathrm{BP}$

Let $t_i$ be the [standard polynomial generators](#reference/brown-peterson-cooperations) of $\mathrm{BP}_*\mathrm{BP}$ over the left copy of $\mathrm{BP}_*$, with $|t_i|=2(p^i-1)$. Since $\mathrm{BP}_*\mathrm{BP}$ is free over $\mathrm{BP}_*$ on the monomials in the $t_i$, we have an isomorphism of graded $\mathrm{BP}_*$-modules
$$\pi_*L_n(\mathrm{BP}\otimes\mathrm{BP})\cong(\pi_*L_n\mathrm{BP})[t_1,t_2,\ldots].$$

## Sources

- [Hovey–Strickland · Local cohomology of BP∗BP-comodules (preprint, 2003)](https://arxiv.org/pdf/math/0301231) — Corollary 3.6 and the calculation following Corollary 5.12, recovering Ravenel’s Theorem 6.2.
- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Theorem 3.3 for smashing localization.
- [Barthel–Heard–Valenzuela · Local duality for structured ring spectra (preprint, 2016)](https://arxiv.org/pdf/1608.03135v2) — proof of Corollary 2.27 for the Künneth spectral sequence.
