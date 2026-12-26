---
kind: Homology
browse: maps
objects: [kn, em-spaces]
aliases:
  - 'reduction and inclusion on top Morava K-homology at 2'
related: [kn-two-top-pontryagin, kn-eilenberg-maclane-coefficient-maps]
names:
  - 2-primary top Pontryagin ring coefficient maps
  - Coefficient reduction and inclusion on K(n)_*K(Z/2^r,n)
index:
  - coefficient reduction
  - Galois descent
---

# Inclusion and reduction on $K(n)_*K(\mathbb Z/2^r,n)$

## Scope

Let $X_r=K(\mathbb Z/2^r,n)$ with $n,r\ge1$. Use classical Honda $K$-theory at $p=2$ with $K(n)_*=\mathbb F_2[v_n^{\pm1}]$ and $D=|v_n|=2(2^n-1)$. Addition on $X_r$ induces the Pontryagin product.

## Result

Choose compatible labels as in the [top Pontryagin ring](#reference/morava-k-eilenberg-maclane?at=kn-two-top-pontryagin) and write
$$A_r=K(n)_0X_r\cong\{h\colon\mathbb Z/2^r\to\mathbb F_4:h((-1)^{n-1}a)=h(a)^2\}.$$
The maps $X_r\xrightarrow{\alpha\,=\,2}X_{r+1}$ and $X_{r+1}\xrightarrow{\beta\,=\,\mathrm{red}}X_r$ induce
$$\begin{aligned}
\alpha_*\colon A_r&\longrightarrow A_{r+1}, &(\alpha_*h)(a)&=h(a\bmod 2^r),\\
\beta_*\colon A_{r+1}&\longrightarrow A_r, &(\beta_*h)(a)&=h(2a).
\end{aligned}$$ {.primary}
In all degrees extend these maps $K(n)_*$-linearly. The labels require a choice; neither the factors nor embeddings of the quadratic factors are ordered canonically.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 2.4.10(c)–(e), pp. 53–54; Corollary 3.3.3, p. 76; Definition 5.3.1 and Remarks 5.3.2–4, p. 126, for the top torsion, its Cartier dual and compatible identifications after splitting. Theorem 5.3.6 and its preceding evaluation pairing, p. 127, give the dual maps on the cyclic labels.
- [Chatham–Hahn–Yuan · Wilson Spaces, Snaith Constructions, and Elliptic Orientations (2024)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CHY2.pdf) — Recollection 5.2, p. 183, for the level-one top class; proof of Proposition 5.7, p. 184, for the classical-to-two-periodic extension; Example 6.7, Constructions 6.8–9 and Theorem 6.10, pp. 190–191, for the top exterior power and rank-one Dieudonné modules; Example 6.14, p. 192, for the nonsplit height-two Honda group.
- [Cheng · Poincaré Duality in Morava K-Theory for Classifying Spaces of Orbifolds](https://arxiv.org/pdf/1305.2731) — §6.2, opening paragraphs: the standard $p$-series.
- [Oort · Finite Group Schemes and p-Divisible Groups (2020)](https://research-portal.uu.nl/ws/portalfiles/portal/235017435/ICCM-2020-0008-0001-a005.pdf) — Theorem 4.3, p. 65: in the covariant convention relative Frobenius corresponds to $V$ and module rank is the height. The determinant is taken on the integral lattice, not its mod-$2$ reduction.
