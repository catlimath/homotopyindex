---
kind: Homology
browse: trace
title: Mod p homology of THH of BP
crossReferenceTitle: Mod p homology of THH of BP
objects:
  - thh-bp
  - bp
index:
  - Steenrod coaction
names:
  - H_*(THH(BP);F_p)
  - mod p homology of THH(BP)
  - THH(BP;F_p)
---

# Mod $p$ homology of $\mathrm{THH}(\mathrm{BP})$

## Result

For any prime $p$, write $H_*(-)=H_*(-;\mathbb F_p)$. Then as a comodule algebra over the dual Steenrod algebra,

$$
H_*(\mathrm{THH}(\mathrm{BP}))
\cong H_*(\mathrm{BP})\otimes
\Lambda_{\mathbb F_p}(\sigma u_n\mid n\ge1).
$$ {.primary}

Here $H_*(\mathrm{BP})=\mathbb F_p[u_1,u_2,\ldots]$, where we take $u_n$ to be the conjugate Milnor generator $\bar\xi_n$ at odd primes and its square $\bar\xi_n^2$ at $p=2$. The circle operator on homology takes each $u_n$ to a primitive class $\sigma u_n$ of degree $2p^n-1$.

## Details

### Hurewicz images {.paragraph}

The mod $p$ Hurewicz homomorphism sends the [homotopy generator](#reference/thh-brown-peterson?at=thh-bp-coefficients) $\lambda_n$ detected by $[t_n]$ to $\sigma u_n$.

### Explanation {.explanation}

Since $H_*(\mathrm{BP})$ is polynomial, its Hochschild homology is exterior over $H_*(\mathrm{BP})$ on the classes $\sigma u_n$ in filtration one. The Bökstedt spectral sequence therefore collapses by multiplicativity. Even at $p=2$ the odd classes square to zero, since they lift to classes in $H_*(\mathrm{THH}(\mathrm{BP});\mathbb Z_{(p)})$, which is torsion free.

To compute the coaction on $\sigma u_n$ we apply $1\otimes\sigma$ to the coaction on $u_n$. Apart from $1\otimes u_n$, every term has a $p$th power in the right factor, so we are left with $1\otimes\sigma u_n$.

At odd primes the Hurewicz formula is Proposition 3.2 of Angelini-Knoll and coauthors. At $p=2$, let $A=H_*(\mathrm{BP})$ with augmentation $\epsilon$ and augmentation ideal $A_+$. In filtration one the projection to indecomposables is

$$
\begin{aligned}
\mathrm{HH}_1(A)&\longrightarrow A_+/A_+^2\\
a\,db&\longmapsto\epsilon(a)[b]\qquad(b\in A_+).
\end{aligned}
$$

Augmenting the first factor amounts to reducing the left factor of $\mathrm{BP}_*\mathrm{BP}$ along $\mathrm{BP}\to\mathbb F_2$. This sends $t_n$ to a polynomial generator of $A$, so the image of $[t_n]$ in $\mathrm{HH}_1(A)$ has nonzero projection. Thus the Hurewicz image of $\lambda_n$ is a nonzero primitive in filtration one.

Since $A$ embeds in the dual Steenrod algebra, its only comodule primitives are scalars. The primitives in filtration one are therefore spanned over $\mathbb F_2$ by the classes $\sigma u_i$. In degree $2^{n+1}-1$ this leaves only $\sigma u_n$.

### THH with field coefficients {.paragraph}

If we regard $\mathbb F_p$ as a $\mathrm{BP}$-bimodule via $\mathrm{BP}\to\mathbb F_p$, we obtain

$$
\pi_*\mathrm{THH}(\mathrm{BP};\mathbb F_p)
\cong \Lambda_{\mathbb F_p}(\lambda_n\mid n\ge1).
$$

Here $\lambda_n$ denotes the image of the homotopy generator under base change along $\mathrm{BP}\to\mathbb F_p$. Simply reducing $\pi_*\mathrm{THH}(\mathrm{BP})$ modulo $p$ would leave the factor $\mathbb F_p[v_1,v_2,\ldots]$.

## Sources

- [McClure and Staffeldt · On the topological Hochschild homology of bu, I (1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/McClure-Staff.pdf#page=24) — Remark 4.3, pp. 23–24, for torsion freeness of ordinary homology.
- [Lunøe-Nielsen and Rognes · The Segal conjecture for topological Hochschild homology of complex cobordism (2011)](https://arxiv.org/pdf/1010.5635#page=19) — Lemma 6.7.
- [Lunøe-Nielsen and Rognes · Continuous homology of topological periodic homology of complex cobordism (preprint, 2026)](https://arxiv.org/pdf/2606.30240#page=82) — equations (10.5)–(10.7) and proof of Theorem 10.9 for the convention at $p=2$.
- [Angelini-Knoll, Ausoni, Culver, Höning, and Rognes · Algebraic $K$-theory of elliptic cohomology (2025)](https://arxiv.org/pdf/2204.05890#page=9) — Propositions 3.1–3.2 for odd primes and Proposition 3.3 for the images in truncated Brown–Peterson spectra with Smith–Toda coefficients.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://arxiv.org/pdf/1905.06698#page=26) — Lemma 7.2 for the image of $t_n$ in ordinary homology.
- [Angelini-Knoll, Hahn, and Wilson · Syntomic cohomology of Morava $K$-theory (preprint, 2024)](https://arxiv.org/pdf/2410.07048#page=9) — Recollection 2.2.1 and the beginning of §2.3.
