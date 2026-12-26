---
kind: Homotopy groups
objects: [mu, bp, moore, sphere]
related: [ln-localization, moore-v1-two, telescopic-localization]
names:
  - Finite localization
  - L_n versus L_n^f
---

# Comparison with $L_n$

## Result

Consider the natural comparison map
$$L_n^fX\longrightarrow L_nX.$$
We give some cases in which this map is an equivalence, as well as its effect on homology.

## Details

### Low heights {.paragraph}

If $0\le n\le1$, the comparison is an equivalence for every spectrum $X$. For $n\ge2$, it fails even for finite $p$-local spectra of type $n$ (see [the telescope conjecture](#reference/lnf-and-tn-localization?at=telescope-failure)).

### On homology {.paragraph}

For every spectrum $X$ and all $n\ge1$, the comparison induces an isomorphism
$$\mathrm{BP}_*(L_n^fX)\xrightarrow{\sim}\mathrm{BP}_*(L_nX).$$
In particular, for all $m\ge0$ we have
$$K(m)_*(L_n^fX)\xrightarrow{\sim}K(m)_*(L_nX).$$

### $\mathrm{MU}$-modules {.paragraph}

If $M$ is a $p$-local $\mathrm{MU}$-module, then
$$L_n^fM\simeq L_nM$$ {.primary}
for all $n\ge1$. In particular, if $\pi_*M$ is $I_n$-torsion for $I_n=(p,v_1,\ldots,v_{n-1})$, then
$$L_n^fM\simeq M[v_n^{-1}].$$

### Explanation {.explanation}

Every $T(i)$-acyclic spectrum is $K(i)$-acyclic, giving the comparison. Since both localizations are smashing, the equivalence for $\mathrm{MU}$-modules applied to $\mathrm{BP}\otimes X$ gives
$$\begin{aligned}
\mathrm{BP}\otimes L_n^fX&\simeq L_n^f(\mathrm{BP}\otimes X)\\
&\xrightarrow{\sim}L_n(\mathrm{BP}\otimes X)\\
&\simeq \mathrm{BP}\otimes L_nX.
\end{aligned}$$
The same argument applies to $K(m)\otimes X$. For the last formula, see the [$I_n$-torsion case](#reference/ln-localization?at=ln-torsion) of the [pullback for $L_nM$](#reference/ln-localization?at=ln-cech).

### Example. $\mathrm{BP}/p$

For $n=1$ we have $I_1=(p)$, so
$$L_1^f(\mathrm{BP}/p)\simeq(\mathrm{BP}/p)[v_1^{-1}].$$
At height two the same argument fails, since no power of $v_1$ annihilates $1\in\pi_*(\mathrm{BP}/p)=\mathbb F_p[v_1,v_2,\ldots]$. The [pullback for $L_2$](#reference/ln-localization?at=ln-torsion) involves both $v_1$ and $v_2$.

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Definition 3.1, Proposition 3.2, the discussion following Theorem 3.3, and Theorem 3.5.
- [Hovey · Bousfield localization functors and Hopkins’ chromatic splitting conjecture (preprint, 1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/chromatic-splitting.pdf#page=7) — Corollary 1.10 for the comparison on $\mathrm{BP}$-homology.
- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Proposition 3.4(1). The torsion case and the $\mathrm{BP}/p$ example follow by inverting the indicated generators.
