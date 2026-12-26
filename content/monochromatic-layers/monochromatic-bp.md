---
kind: Homotopy groups
objects: [bp, johnson-wilson]
related: [ln-height-one, height-localization]
names:
  - 'Brown–Peterson and Johnson–Wilson theory'
  - Monochromatic layers of BP
  - M_1 BP
  - Monochromatic layers of Johnson Wilson theory
index:
  - monochromatic layer
  - chromatic tower
---

# $\mathrm{BP}$ and $E(h)$

## Result

Write $\mathrm{BP}_*=\mathbb Z_{(p)}[v_1,v_2,\ldots]$, where $|v_i|=2(p^i-1)$. The fraction formula for $\mathrm{BP}$ gives
$$\pi_*M_n\mathrm{BP}\cong\Sigma^{-n}\bigoplus_{\mathbf b}(\mathbb Q/\mathbb Z_{(p)})\{v_1^{b_1}v_2^{b_2}\cdots\},\qquad n\ge1,$$ {.primary}
where $\mathbf b$ has finite support and
$$b_i<0\ \ (1\le i<n),\qquad b_n\in\mathbb Z,\qquad b_i\ge0\ \ (i>n).$$
In particular $v_n$ acts invertibly, and multiplication by $v_i$ for $1\le i<n$ kills a monomial with $b_i=-1$.

## Details

### Johnson–Wilson theory {.paragraph}

For $E(h)_*=\mathbb Z_{(p)}[v_1,\ldots,v_{h-1},v_h^{\pm1}]$ and $1\le n\le h$, the same formula holds with monomials ending at $v_h$ and $b_h\in\mathbb Z$. For $n>h$ the layer is zero, since $v_h$ is already a unit and $\Gamma_{v_h}E(h)=0$.

### Example. The map $M_1\mathrm{BP}\to L_1\mathrm{BP}$

The [height-one pullback](#reference/ln-localization?at=ln-height-one) identifies this map in odd degrees with the quotient
$$\Sigma^{-1}\frac{A[1/p,1/v_1]}{A[1/v_1]}
\longrightarrow
\Sigma^{-1}\frac{A[1/p,1/v_1]}{A[1/v_1]+A[1/p]},\qquad A=\mathrm{BP}_*.$$
For instance, $1/(pv_1)$ represents a nonzero class in degree $1-2p$ on both sides. Its $v_1$-multiple is $1/p$ in $\pi_{-1}M_1\mathrm{BP}$, a class of order $p$ whose image in $\pi_{-1}L_1\mathrm{BP}$ is zero.

## Sources

- [Ravenel · Localization with respect to certain periodic homology theories (1984)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/loc.pdf#page=31) — (5.6)–(5.7), Theorems 5.10 and 6.1. The fiber convention here introduces the shift by $-n$.
- [Barthel–Stapleton · Centralizers in good groups are good (2016)](https://msp.org/agt/2016/16-3/agt-v16-n3-p09-p.pdf#page=7) — Proposition 3.4(1) and Lemma 3.6. The quotient map follows by taking the fiber over the rational vertex of the pullback.
