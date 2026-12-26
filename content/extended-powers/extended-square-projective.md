---
kind: Homology
objects: [sphere, bsigma, real-projective]
related: [bsigma-mod2-dyer-lashof, extended-square-steenrod]
names:
  - Extended square of a sphere
  - Integral homology of the extended square
  - Stunted real projective spectra
index:
  - stunted projective space
  - Thom spectrum
---

# The extended square

## Result

How does $D_2(\Sigma^d\mathbb S)$ differ from $\Sigma^{2d}D_2\mathbb S$? For odd $d>0$ their bottom integral homology groups differ. For even $d>0$ we can distinguish them by the Steenrod squares on their bottom classes.

Let $\gamma$ be the tautological line bundle over $B\Sigma_2=\mathbb{RP}^\infty$. Since $\rho_2\cong1\oplus\gamma$, for $d\ge1$ we have
$$D_2(\Sigma^d\mathbb S)\simeq\Sigma^d(\mathbb{RP}^\infty)^{d\gamma}\simeq\Sigma^d\Sigma^\infty(\mathbb{RP}^\infty/\mathbb{RP}^{d-1}).$$ {.primary}
In particular, the extended square has one cell in each degree $2d+i$ for $i\ge0$. The same holds for $d=0$, when we take $\mathbb{RP}^\infty$ with a disjoint basepoint.

## Details

### Integral homology {.paragraph}

For $d\ge0$ we have
$$H_{2d+i}(D_2(\Sigma^d\mathbb S),\mathbb Z)\cong
\begin{cases}
\mathbb Z&i=0,\ d\text{ even},\\
\mathbb Z/2&i\ge0,\ d+i\text{ odd},\\
0&\text{otherwise}.
\end{cases}$$ {.computation}
For example, $H_2(D_2(\Sigma\mathbb S),\mathbb Z)=\mathbb Z/2$, whereas $H_2(\Sigma^2 D_2\mathbb S,\mathbb Z)=\mathbb Z$.

### The cellular differential {.explanation}

The cell in degree $2d+i$ comes from the cell in degree $d+i$ of $\mathbb{RP}^\infty$. For $i>0$ the differential out of this cell is multiplication by $2$ if $d+i$ is even and zero otherwise.

## Sources

- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889#page=17) — Remark 4.19 and Examples 4.20–4.21 for the Thom spectrum and stunted projective space.
- [Brown · Lectures on the cohomology of groups (n.d.)](https://pi.math.cornell.edu/~kbrown/papers/cohomology_hangzhou.pdf#page=15) — Example 3.2. Equivalently, the cellular complex computes the homology of $C_2$ with generator acting by $(-1)^d$.
