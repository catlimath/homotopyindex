---
kind: Power operations
objects: [hf, sphere, bsigma]
related: [dyer-lashof-operations, bsigma-mod2-dyer-lashof]
names:
  - Dyer Lashof operations from the extended square
  - Homology generators of the extended square
index:
  - Dyer–Lashof operations
  - extended power
---

# The classes giving Dyer–Lashof operations

## Result

The mod-$2$ homology generators of the extended square give the [Dyer–Lashof operations](#reference/dyer-lashof-algebra?at=dyer-lashof-operations). Let $R$ be an $\mathbb E_\infty$ ring and $x\in H_d(R,\mathbb F_2)$ with $d\ge0$. The map $\Sigma^d\mathbb S\to\mathbb F_2\otimes R$ representing $x$ extends to a map from the free commutative ring spectrum
$$\mathrm{Sym}(\Sigma^d\mathbb S)\simeq\bigoplus_{m\ge0}D_m(\Sigma^d\mathbb S)\longrightarrow\mathbb F_2\otimes R.$$
On the extended square summand, the $\mathbb F_2$-linear extension
$$\mathbb F_2\otimes D_2(\Sigma^d\mathbb S)\longrightarrow\mathbb F_2\otimes R$$
induces
$$\begin{aligned}
H_{2d+i}(D_2(\Sigma^d\mathbb S),\mathbb F_2)&\longrightarrow H_{2d+i}(R,\mathbb F_2)\\
a_i^\vee&\longmapsto Q^{d+i}x,
\end{aligned}$$ {.primary}
where $a_i^\vee$ is the unique nonzero class in degree $2d+i$ of the source, dual to $a_i$ for $i\ge0$. In particular, the bottom cell gives $Q^d x=x^2$.

## Details

### Example. The free commutative ring on $\Sigma\mathbb S$

Let $x$ be the degree-one generator. The cells in degrees two and three of the extended square give the classes $x^2$ and $Q^2x$ in the homology of the free ring.

### Example. The free commutative ring on $\mathbb S$

For the degree-zero generator $[1]$, the extended square gives the [weight-two basis](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) of $H_*(B\Sigma_2,\mathbb F_2)$, namely $[1]^2$ in degree zero and $Q^i[1]$ in each degree $i\ge1$.

## Sources

- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889) — Remark 7.30 for the decomposition of the free algebra.
- [Rezk · Lectures on power operations (2024)](https://rezk.web.illinois.edu/power-operation-lectures.pdf#page=34) — §11, pp. 34–35 for the generators of the extended powers and the indexing of the operations.
- [Steinberger · Homology operations for $H_\infty$ and $H_n$ ring spectra (1986)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BMMS4.pdf#page=2) — Chapter III, Theorem 1.1(2)–(4) for degrees, vanishing and the bottom operation.
