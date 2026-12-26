---
kind: Homotopy groups
objects: [kn, ku-periodic]
related: [ln-localization, ku-localizations, gross-hopkins-dual]
names:
  - Morava K theory of a monochromatic layer
  - name: Monochromatic layer of KU
    heading: Example. $M_1\mathrm{KU}$
  - name: M1 KU
    heading: Example. $M_1\mathrm{KU}$
---

# Isolating height $n$

## Result

For a spectrum $X$, the $n$th monochromatic layer is the fiber of the map from the $n$th stage of the [chromatic tower](#reference/ln-localization?at=ln-localization) to the previous stage.
$$M_n X=\operatorname{fib}(L_n X\longrightarrow L_{n-1}X),\qquad n\ge1.$$
We take $M_0 X=L_0 X=X_{\mathbb Q}$. It follows from the effect of $L_n$ on $K(i)$-homology that
$$K(i)_* M_nX\cong\begin{cases}
K(n)_*X&i=n,\\
0&i\ne n.
\end{cases}$$ {.primary}

## Details

### Example. $M_1\mathrm{KU}$

Let $u\in\pi_2\mathrm{KU}$ be the Bott class. By the [calculation of $L_1\mathrm{KU}$](#reference/ln-localization?at=ku-localizations), the map $L_1\mathrm{KU}\to L_0\mathrm{KU}$ induces the inclusion
$$\mathbb Z_{(p)}[u^{\pm1}]\hookrightarrow\mathbb Q[u^{\pm1}].$$
Thus the boundary map gives an isomorphism
$$\begin{aligned}
(\mathbb Q/\mathbb Z_{(p)})\{u^j\}&\xrightarrow{\ \sim\ }\pi_{2j-1}M_1\mathrm{KU}\\
[a]u^j&\longmapsto\partial(au^j)
\end{aligned}$$
for every $j\in\mathbb Z$, and $\pi_{2j}M_1\mathrm{KU}=0$. In particular, $\partial(1/p)$ has order $p$ in $\pi_{-1}M_1\mathrm{KU}$. By contrast, $L_{K(1)}\mathrm{KU}\simeq\mathrm{KU}^\wedge_p$ has no odd homotopy groups.

## Sources

- [Lurie · Chromatic homotopy theory, Lecture 34 (2010)](https://www.math.ias.edu/~lurie/252xnotes/Lecture34.pdf) — Definitions 1–2, Remark 3, Lemma 13, and the proof of Proposition 12. The calculation for $\mathrm{KU}$ follows from the long exact sequence of the fiber.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for $K(1)$-local complex $K$-theory.
