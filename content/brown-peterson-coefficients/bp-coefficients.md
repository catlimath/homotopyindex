---
kind: Coefficients
objects:
  - bp
names:
  - BP_*
  - π_* BP
  - height ideals in BP
crossReferenceTitle: The Brown–Peterson coefficient ring $\mathrm{BP}_*$ · Coefficients and height ideals
title: Coefficients and height ideals
---

# Coefficients and height ideals

## Result

At the prime $p$, the coefficient ring of the Brown–Peterson spectrum is

$$
\begin{gathered}
\mathrm{BP}_*=\pi_*\mathrm{BP}
  \cong \mathbb Z_{(p)}[v_1,v_2,\ldots],\\
|v_i|=2(p^i-1) \qquad (i\ge 1).
\end{gathered}
$$ {.primary}

Here we use homological grading, so $\mathrm{BP}_d=\mathrm{BP}^{-d}(*)$. We take $v_0=p$ and may use either the [Hazewinkel or the Araki generators](#reference/brown-peterson-coefficients?at=bp-hazewinkel) for $i\ge 1$.

## Details

### Height ideals {.paragraph}

Let $F$ be the universal $p$-typical formal group law associated to the standard orientation $\mathrm{MU}\to\mathrm{BP}$. For $n\ge 1$ and $I_n=(p,v_1,\ldots,v_{n-1})$, the $p$-series satisfies

$$
[p]_F(x)\equiv v_n x^{p^n}
\pmod{(I_n,x^{p^n+1})}.
$$

Thus if we specialize $F$ to a field of characteristic $p$, its height is the least $n\ge 1$ for which $v_n$ has nonzero image, or $\infty$ if all the $v_n$ vanish.

### Explanation {.explanation}

With Araki's choice of generators, $[p]_F(x)$ is the sum, taken in $F$, of the terms $v_i x^{p^i}$ for $i\ge 0$. Modulo $I_n$ the first surviving summand is $v_n x^{p^n}$, so this is also the leading term of the ordinary power series. A strict change of coordinate has linear coefficient $1$, so it preserves this leading coefficient. Inductively, this gives the invariance of each $I_n$. We obtain the same congruence with Hazewinkel's generators, which agree with Araki's modulo $p$.

### Example. The degree of $v_2$

Since $|v_2|=(p+1)|v_1|$, the monomials $v_2$ and $v_1^{p+1}$ form a $\mathbb Z_{(p)}$-basis of $\mathrm{BP}_{2(p^2-1)}$, of which only $v_2$ survives modulo $I_2=(p,v_1)$.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Rog20.pdf#page=10) — §3, pp. 948–949, on the coefficient ring and universal law
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=374) — Theorem A2.2.3, formula A2.2.4, and A2.2.8–9, from which the height test follows
