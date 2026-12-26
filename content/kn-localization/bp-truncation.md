---
kind: Homotopy groups
objects: [bp, bp-truncated, johnson-wilson, kn]
names:
  - L_K(n) BP
  - K(n) localization of BP<m> for m greater than or equal to n
  - L_K(n) E(n)
  - The effect of truncation on Brown–Peterson theory
  - Truncation of BP under K(n) localization
  - K(n) localization of BP⟨n⟩
  - K(n) localization of BP⟨m⟩ for m less than n
  - K(n) localization of truncated Brown Peterson theory
  - K(n) localization of E(n) on homotopy groups
  - K(n) localization of BP
  - K(1) localization of BP
---

# Example. $\mathrm{BP}$, $\mathrm{BP}\langle m\rangle$, and $E(n)$

## Result

Let $\mathrm{BP}_*=\mathbb Z_{(p)}[v_1,v_2,\ldots]$, $\mathrm{BP}\langle m\rangle_*=\mathbb Z_{(p)}[v_1,\ldots,v_m]$, and $E(n)_*=\mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}]$. The $\mathrm{MU}$-module structures on $\mathrm{BP}$ and $\mathrm{BP}\langle m\rangle$ are given by the projection $\mathrm{MU}_{(p)}\to\mathrm{BP}$ (see [Quillen idempotent](#reference/complex-bordism?at=mu-bp-quillen)) and the truncation $\mathrm{BP}\to\mathrm{BP}\langle m\rangle$.
We have the following isomorphisms
$$\begin{aligned}
\pi_*L_{K(n)}\mathrm{BP}&\cong
\bigl(\mathbb Z_{(p)}[v_n^{\pm1},v_{n+1},\ldots]\bigr)^\wedge_p[[v_1,\ldots,v_{n-1}]],\\[4pt]
\pi_*L_{K(n)}\mathrm{BP}\langle m\rangle&\cong
\begin{cases}
\bigl(\mathbb Z_{(p)}[v_n^{\pm1},v_{n+1},\ldots,v_m]\bigr)^\wedge_p[[v_1,\ldots,v_{n-1}]]&m\ge n,\\
0&0\le m<n,
\end{cases}\\[4pt]
\pi_*L_{K(n)}E(n)&\cong\mathbb Z_p[v_n^{\pm1}][[v_1,\ldots,v_{n-1}]].
\end{aligned}$$

## Sources

- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Lemma 2.7 and Proposition 3.7. The formulas follow by regularity.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.4.7 and proof of Proposition 5.4.9(a), for the completed Johnson–Wilson coefficients.
- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — Definition 1.11 and §1.5 for the Hazewinkel quotient and Johnson–Wilson theory.
