---
kind: Homotopy groups
objects: [kn, johnson-wilson]
related: [ku-localizations, e1-local-sphere, arithmetic-fracture]
names:
  - Fracture
  - Chromatic fracture square
  - Chromatic fracture pullback
---

# The chromatic fracture square

## Result

To recover $L_nX$ from $L_{n-1}X$ and $L_{K(n)}X$, one needs to know how the map $X\to L_{K(n)}X$ acts at heights below $n$. More precisely, for $n\ge1$ we have a homotopy pullback
$$\begin{array}{ccc}
L_nX&\longrightarrow&L_{K(n)}X\\
\big\downarrow&&\big\downarrow\rlap{\,g}\\
L_{n-1}X&\xrightarrow{f}& L_{n-1}L_{K(n)}X,
\end{array}$$ {.primary}
where $f$ is obtained by applying $L_{n-1}$ to $X\to L_{K(n)}X$ and $g$ is the localization map.

A class in $\pi_qL_{K(n)}X$ lifts to $\pi_qL_nX$ if and only if its image under $g_*$ lies in the image of $f_*$. At height one, this amounts to asking whether its rationalization comes from $\pi_qX_{\mathbb Q}$.

## Details

### Explanation {.explanation}

The square identifies $L_nX$ with the fiber of $f-g$. Writing
$$\begin{aligned}
d_q\colon\pi_qL_{n-1}X\oplus\pi_qL_{K(n)}X&\longrightarrow\pi_qL_{n-1}L_{K(n)}X\\
(a,b)&\longmapsto f_*a-g_*b,
\end{aligned}$$
we obtain
$$0\longrightarrow\operatorname{coker}d_{q+1}\longrightarrow\pi_qL_nX\longrightarrow\ker d_q\longrightarrow0.$$

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — §5, p. 6, the right-hand square in the diagram of fiber sequences.
