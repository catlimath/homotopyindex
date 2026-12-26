---
kind: Duality
objects: [kn, sphere, hf]
related: [brown-comenetz-characters, monochromatic-mu, chromatic-vanishing]
crossReferenceTitle: 'The Gross–Hopkins dual of a spectrum'
names:
  - name: 'Gross Hopkins dualizing spectrum'
    heading: 'The dualizing spectrum $I_n$'
  - Homotopy groups of the Gross Hopkins dual
  - Brown Comenetz dual of the monochromatic layer
  - Gross Hopkins dual and Spanier Whitehead dual
  - name: Gross Hopkins dual of Morava K theory
    heading: Example. $\mathbb F_p$ and $K(n)$
  - name: Gross Hopkins dual of the mod p Eilenberg MacLane spectrum
    heading: Example. $\mathbb F_p$ and $K(n)$
index:
  - Brown–Comenetz dual
  - monochromatic layer
  - Spanier–Whitehead duality
---

# Computing the dual

## Result

Fix a prime $p$ and a height $n\ge1$. The Gross–Hopkins dual of $X$ is the [Brown–Comenetz dual](#reference/brown-comenetz-duality?at=brown-comenetz-characters) of its [monochromatic layer](#reference/monochromatic-layers)
$$M_nX=\operatorname{fib}(L_nX\longrightarrow L_{n-1}X).$$
Writing $I_n=I(M_n\mathbb S)$ for the dualizing spectrum, we have
$$\begin{aligned}
F(X,I_n)&\simeq I(M_nX),\\
\pi_t F(X,I_n)&\cong\operatorname{Hom}\bigl(\pi_{-t}M_nX,\mathbb Q/\mathbb Z\bigr).
\end{aligned}$$ {.primary}

## Details

### Example. $\mathbb F_p$ and $K(n)$

For $n\ge1$, both the Eilenberg–MacLane spectrum $\mathbb F_p$ and [Morava $K$-theory](#reference/brown-comenetz-duality?at=brown-comenetz-kn) are Brown–Comenetz self-dual. Their Gross–Hopkins duals differ because only $K(n)$ has nonzero [$K(n)$-homology](#reference/kn-localization?at=chromatic-vanishing).
$$\begin{aligned}
M_n\mathbb F_p&\simeq0, & F(\mathbb F_p,I_n)&\simeq0,\\
M_nK(n)&\simeq K(n), & F(K(n),I_n)&\simeq K(n).
\end{aligned}$$

### Explanation {.explanation}

The spectrum $\mathbb F_p$ is rationally trivial and has zero $K(i)$-homology for every $i\ge1$, so $L_n\mathbb F_p\simeq L_{n-1}\mathbb F_p\simeq0$. On the other hand, $L_nK(n)\simeq K(n)$ and $L_{n-1}K(n)\simeq0$.

### The dualizing spectrum $I_n$ {.paragraph}

For a $K(n)$-local spectrum $X$, write $D_nX=F(X,L_{K(n)}\mathbb S)$ for its $K(n)$-local Spanier–Whitehead dual. Since $I_n$ is invertible, we have
$$F(X,I_n)\simeq D_nX\otimes I_n.$$ {.computation}
Here and below, tensor products of local spectra are taken in the $K(n)$-local category.

## Sources

- [Strickland · Gross–Hopkins duality (2000)](https://arxiv.org/pdf/math/0011108#page=1) — Definition preceding Proposition 1 and Proposition 1. Applying the defining isomorphism to $\Sigma^tX$ gives the grading above.
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425#page=6) — Lemma 2.2(ii)–(iv), (viii) and its proof for bounded above spectra and distinct heights.
- [Hovey–Strickland · Morava K-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf#page=54) — Theorem 10.2(c) and its proof for the layer and self-duality of $K(n)$.
- [Mahowald–Rezk · Brown–Comenetz duality and the Adams spectral sequence (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/MahowaldRezk99.pdf#page=14) — §5.1 for the ordinary Brown–Comenetz dual of $\mathbb F_p$.
