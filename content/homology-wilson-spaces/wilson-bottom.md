---
kind: Homology
objects:
  - wilson-spaces
  - bp-truncated
related:
  - wilson-atomic
  - morava-k-coefficients
crossReferenceTitle: The bottom class of $W_{h,2k}$ in $K(n)$-homology
names:
  - nilpotence of the bottom class of a Wilson space
  - Morava K homology of Wilson spaces
aliases:
  - The bottom class in $K(n)$-homology
title: Powers of the bottom class
---

# Powers of the bottom class

## Result

Fix a prime $p$ and $h\ge0$. For $1\le k\le\nu(h)=1+p+\cdots+p^h$, let $u$ denote the Hurewicz image of the bottom cell
$$
S^{2k}\longrightarrow W_{h,2k}=\Omega^\infty\Sigma^{2k}\mathrm{BP}\langle h\rangle.
$$

With $n\ge1$ in Morava $K$-theory, the $p$th Pontryagin power satisfies
$$
\begin{aligned}
u^{*p}=0\text{ in } K(n)_*(W_{h,2k})
&\iff k=\nu(h)\ \text{and}\ n>h+1,\\
u^{*p}=0\text{ in } H_*(W_{h,2k};\mathbb F_p)
&\iff k=\nu(h).
\end{aligned}
$$ {.primary}

If $u^{*p}=0$, then $p$ is the exact nilpotence exponent of $u$. Otherwise every power of $u$ is nonzero.

## Details

### Explanation {.explanation}

For $k=\nu(h)$ and $n>h+1$, Chatham, Hahn, and Yuan use the Hopf ring relation for the $p$-series to show that $u^{*p}=0$ in $K(n)$-homology. In the other cases they show that the spectrum obtained by inverting the bottom cell in $\Sigma^\infty_+W_{h,2k}$ has nonzero $K(n)$-homology. Since this homology is $K(n)_*(W_{h,2k})[u^{-1}]$, no power of $u$ can vanish in these cases.

To see why $u^{*p}$ also vanishes modulo $p$ at $k=\nu(h)$, choose $n>h+1$. The multiplicative Atiyah–Hirzebruch spectral sequence for $K(n)$-homology collapses since both $K(n)_*$ and the mod-$p$ homology of the space are concentrated in even degrees. In filtration $2k$, the class of $u$ in the associated graded is the mod-$p$ bottom class tensored with $1$. Its $p$th power must therefore vanish as well. For $k<\nu(h)$ the mod-$p$ bottom class is a polynomial generator.

Finally, $u$ is nonzero and primitive in either theory. For $1\le r<p$, the reduced diagonal into $r$ factors sends $u^{*r}$ to $r!\,u^{\otimes r}\ne0$, so none of these lower powers vanish.

### Example. The bottom class of $BU\langle6\rangle$

At $p=2$, $BU\langle6\rangle_{(2)}\simeq W_{1,6}$ is at the endpoint. Its degree-six class squares to zero in mod-$2$ homology and in $K(n)$-homology for $n\ge3$. At heights one and two all its powers are nonzero.

At $p=3$, $BU\langle6\rangle_{(3)}\simeq W_{1,6}\times W_{1,8}$ as infinite loop spaces. The degree-six class comes from $W_{1,6}$, now below the endpoint. All its powers survive in mod-$3$ homology and in $K(n)$-homology at every positive height.

## Sources

- [Chatham, Hahn, and Yuan · Wilson spaces, Snaith constructions, and elliptic orientations (2024)](https://arxiv.org/pdf/1910.04616v2#page=36) — Examples 2.7 and 4.3, Corollary 4.2, and Theorems 8.1 and 8.3. The mod-$p$ vanishing and minimal exponent follow as above.
- [Wilson · The Ω-spectrum for Brown–Peterson cohomology, Part II (1975)](https://math.jhu.edu/~wsw/papers2/math/06-spectrum-part2-1975.pdf#page=16) — Corollary 5.1 and the note on p. 117.
