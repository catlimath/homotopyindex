---
kind: Coefficients
objects:
  - bp
  - mu
aliases:
  - BP_*
  - π_* BP
  - BP Hazewinkel
  - BP_* · Hazewinkel generators
  - Hazewinkel generators
  - v_n
  - p-typical formal group law
  - Hazewinkel and Araki generators of $\mathrm{BP}_*$
  - The Hazewinkel generators of BP_*
  - The image of $[\mathbb{CP}^n]$ in $\mathrm{BP}_*$
  - The image of [CP^n] in BP_*
  - CP^n in BP
  - Quillen projection on projective spaces
  - Bordism classes of complex projective spaces in Brown–Peterson theory
related:
  - chromatic-coefficients
  - bp-hopf-algebroid
  - bp-truncated-coefficients
  - bp-right-unit
  - landweber-ideals
  - mu-cpn-generators
  - mu-bp-quillen
names:
  - p-typical FGL of BP
  - Araki generators of BP
  - conversion between Hazewinkel and Araki generators
  - Araki p-series
  - BP logarithm
  - Brown Peterson coefficient ring
  - Hazewinkel recursion for the BP logarithm
  - BP logarithm formulas for the first two Hazewinkel generators
  - Quillen projection on [CP^n]
  - bordism class of CP^n in BP_*
  - Image of [CP^n] in BP_* modulo p and lower Hazewinkel generators
  - First Araki generator of BP in terms of the first Hazewinkel generator
index:
  - p-typical logarithm
  - Hazewinkel generators
  - p-typical formal group law
  - Araki generators
  - invariant ideals
  - Quillen idempotent
arrows:
  - from: mu
    to: bp
    role: named
crossReferenceTitle: The Brown–Peterson coefficient ring $\mathrm{BP}_*$ · Hazewinkel and Araki generators
title: Hazewinkel and Araki generators
---

# Hazewinkel and Araki generators

## Result

Both sets of polynomial generators of $\mathrm{BP}_*$ are commonly denoted by $v_n$. To distinguish them, we write $v_n$ for Hazewinkel's generators and $w_n$ for Araki's, with $w_0=p$.

Over $\mathrm{BP}_*\otimes\mathbb Q$, the universal $p$-typical law $F$ has logarithm $\log_F(x)=\sum_{i\ge 0}\ell_i x^{p^i}$ with $\ell_0=1$. The two recursions hold for $n\ge 1$.

$$
\begin{aligned}
p\ell_n &= \sum_{i=0}^{n-1}\ell_i v_{n-i}^{p^i}
  &&\text{(Hazewinkel)},\\
p\ell_n &= \sum_{i=0}^{n}\ell_i w_{n-i}^{p^i}
  &&\text{(Araki)}.
\end{aligned}
$$ {.primary}

Although $w_n\equiv v_n\pmod p$ for all $n\ge 1$, already for $n=1$ we have $v_1=p\ell_1$ and $w_1=(1-p^{p-1})v_1$.

## Details

### The $p$-series {.paragraph}

Araki's generators are the coefficients in the expansion of the $p$-series using addition in $F$,

$$
[p]_F(x)=px+_F w_1x^p+_F w_2x^{p^2}+_F\cdots .
$$

### Explanation {.explanation}

Applying $\log_F$ to both sides gives $p\log_F(x)=\sum_{j\ge 0}\log_F(w_jx^{p^j})$. Comparing coefficients of $x^{p^n}$ gives Araki's recursion, in which the extra summand $\ell_n p^{p^n}$ comes from $\log_F(px)$.

### Example. Projective spaces

The Quillen projection sends $[\mathbb{CP}^m]$ to zero unless $m+1=p^n$ for some $n\ge 0$, in which case the image is $p^n\ell_n$. Hazewinkel's recursion gives the first two positive-dimensional cases

$$
\begin{aligned}
\mathrm{MU}_*\otimes\mathbb Z_{(p)} &\longrightarrow \mathrm{BP}_*,\\
[\mathbb{CP}^{p-1}] &\longmapsto v_1,\\
[\mathbb{CP}^{p^2-1}] &\longmapsto pv_2+v_1^{p+1}.
\end{aligned}
$$

### Example. The $2$-series

At $p=2$ we have $w_1=-v_1$, so the formal sum begins $2x+_F(-v_1x^2)$. In the ordinary power series there is also a cubic term,

$$
[2]_F(x)\equiv 2x-v_1x^2+2v_1^2x^3\pmod{x^4}.
$$

## Sources

- [Quillen · On the formal group laws of unoriented and complex cobordism theory (1969)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf#page=4) — Theorem 4, pp. 1296–1297, on the images of projective spaces
- [Hazewinkel · Constructing formal groups III. Applications to complex cobordism and Brown–Peterson cohomology (1977)](https://ir.cwi.nl/pub/10012/10012D.pdf#page=3) — formulas (2.2.3)–(2.2.4) and (3.1.3), giving the projective space calculation
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=373) — A2.2.1–4, including the congruence modulo $p$
- [Behrens · Some root invariants at the prime 2 (2007)](https://arxiv.org/pdf/math/0507183#page=19) — p. 19, expansion in Hazewinkel generators
