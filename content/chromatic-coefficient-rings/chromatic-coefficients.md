---
kind: Coefficients
objects: [bp, bp-truncated, johnson-wilson, en, kn]
related: [bp-hazewinkel, bp-truncated-coefficients, johnson-wilson-coefficients, morava-e-coefficients, morava-k-coefficients]
names:
  - BP to BP⟨n⟩ to E(n)
  - Truncation and inversion of Hazewinkel generators
  - Comparison of Morava and Johnson–Wilson coefficient rings
---

# The coefficient rings and their maps

## Result

Fix a prime $p$ and a height $n\ge1$. Let $v_i$ be the [Hazewinkel generators](#reference/brown-peterson-coefficients?at=bp-hazewinkel), and let $E_n$ be Morava $E$-theory for the Honda formal group over $\mathbb F_{p^n}$. Write $K(n)$ for classical Morava $K$-theory and $K_n=E_n/(p,u_1,\ldots,u_{n-1})$ for [two-periodic Morava $K$-theory](#reference/morava-k-theory?at=kn-two-periodic). In homotopy grading,
$$\begin{aligned}
\mathrm{BP}_*&=\mathbb Z_{(p)}[v_1,v_2,\ldots],& |v_i|&=2(p^i-1),\\
\mathrm{BP}\langle n\rangle_*&=\mathbb Z_{(p)}[v_1,\ldots,v_n],\\
E(n)_*&=\mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}],\\
(E_n)_*&=W(\mathbb F_{p^n})[[u_1,\ldots,u_{n-1}]][u^{\pm1}],& |u_i|&=0,\quad |u|=-2,\\
K(n)_*&=\mathbb F_p[v_n^{\pm1}],\\
(K_n)_*&=\mathbb F_{p^n}[u^{\pm1}].
\end{aligned}$$ {.primary}

Let $I_n=(p,v_1,\ldots,v_{n-1})$ and $\mathfrak m=(p,u_1,\ldots,u_{n-1})$. With the [Hazewinkel orientation of $E_n$](#reference/morava-e-theory?at=bp-to-en), the following diagram of graded rings commutes.
$$\begin{array}{ccccc}
\mathrm{BP}_*&\xrightarrow{\ /\,(v_{n+1},\ldots)\ }&\mathrm{BP}\langle n\rangle_*\\[3pt]
&&\Big\downarrow\mathrlap{\ \scriptstyle [v_n^{-1}]}\\[3pt]
&& E(n)_*\\[3pt]
&&\Big\downarrow\mathrlap{\ \scriptstyle I_n\text{-adic completion}}\\[3pt]
&&\pi_*L_{K(n)}E(n)&\xrightarrow{\hspace{3em}}&(E_n)_*\\[5pt]
&&\Big\downarrow\mathrlap{\ \scriptstyle /I_n}&&\Big\downarrow\mathrlap{\ \scriptstyle /\mathfrak m}\\[5pt]
&&K(n)_*&\xrightarrow{\hspace{3em}}&(K_n)_*
\end{array}$$ {.computation}
The upper map in the square sends $v_i$ to $u_i u^{1-p^i}$ for $1\le i<n$. Both horizontal maps send $v_n$ to $u^{1-p^n}$.

## Sources

- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — §1.5, Definition 1.11, and Theorem 1.14 for the quotient and inversion.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.4.7 and proof of Proposition 5.4.9(a).
- [Jeanneret–Wüthrich · Quadratic forms classify products on quotient ring spectra](https://arxiv.org/pdf/1004.0964) — §§8.1, 8.4, and 8.5 for the generators and the two reductions.
