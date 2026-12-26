---
title: '$\mathrm{BP}$-homology of Moore spectra'
kind: Homology
browse: homology
objects: [moore, bp]
aliases:
  - 'BP_* S/p'
  - 'BP homology of the Moore spectrum'
  - 'BP homology of V(0)'
  - 'Moore spectrum BP comodule'
  - 'BP homology of S/p^r'
related: [bp-hazewinkel, moore-morava-k-homology, moore-ordinary-homology]
names:
  - name: Moore spectrum BP reduction
    heading: Reduction and inclusion on $\mathrm{BP}$-homology
  - BP_* S/p
  - BP_*(S/p^r)
  - 'BP homology of S/p'
  - BP comodule of S/p^r
  - BP-homology of a Moore spectrum
  - name: Coefficient reduction and inclusion between Moore spectra on BP homology
    heading: Reduction and inclusion on $\mathrm{BP}$-homology
index:
  - coefficient reduction
  - comodule
---

# $\mathrm{BP}$-homology

## Result

Let $r\ge1$ and let $\mathrm{BP}_*=\mathbb Z_{(p)}[v_1,v_2,\ldots]$ with $|v_i|=2(p^i-1)$. For the bottom-cell inclusion $i\colon\mathbb S\to\mathbb S/p^r$, let $e_0=i_*(1)$. As a left $\mathrm{BP}_*\mathrm{BP}$-comodule,
$$\mathrm{BP}_*(\mathbb S/p^r)\cong(\mathrm{BP}_*/p^r)\{e_0\},\qquad
\psi(e_0)=1\otimes e_0.$$ {.primary}

## Details

### Explanation {.explanation}

Multiplication by $p^r$ is injective on $\mathrm{BP}_*$. The bottom-cell map therefore induces a surjective comodule map from $\mathrm{BP}_*$.

### Reduction and inclusion on $\mathrm{BP}$-homology

For $s>r\ge1$ let $\rho\colon\mathbb S/p^s\to\mathbb S/p^r$ and $\iota\colon\mathbb S/p^r\to\mathbb S/p^s$ be induced on cofibers by the following squares.
$$\begin{array}{ccccccc}
\mathbb S&\xrightarrow{p^s}&\mathbb S&\qquad&\mathbb S&\xrightarrow{p^r}&\mathbb S\\
{\scriptstyle p^{s-r}}\downarrow&&\downarrow{\scriptstyle 1}&&{\scriptstyle 1}\downarrow&&\downarrow{\scriptstyle p^{s-r}}\\
\mathbb S&\xrightarrow{p^r}&\mathbb S&\qquad&\mathbb S&\xrightarrow{p^s}&\mathbb S
\end{array}$$
With the bottom-cell class $i_*(1)$ identified with $1$ in each quotient,
$$\begin{aligned}
\rho_*\colon\mathrm{BP}_*(\mathbb S/p^s)&\longrightarrow\mathrm{BP}_*(\mathbb S/p^r)\\
\mathrm{BP}_*/p^s&\longrightarrow\mathrm{BP}_*/p^r\\
x&\longmapsto x\bmod p^r,\\[3pt]
\iota_*\colon\mathrm{BP}_*(\mathbb S/p^r)&\longrightarrow\mathrm{BP}_*(\mathbb S/p^s)\\
\mathrm{BP}_*/p^r&\longrightarrow\mathrm{BP}_*/p^s\\
x&\longmapsto p^{s-r}x.
\end{aligned}$$ {.computation}

## Sources

- [Ravenel · Nilpotence and Periodicity in Stable Homotopy Theory (2020 edition)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/nilpb2020.pdf) — §5.1, Proposition B.3.10, B.5.1(a), and Theorem B.5.5 for cofiber exactness and the natural comodule structure.

- [Bhattacharya · Higher associativity of Moore spectra](https://arxiv.org/abs/1607.02702v2) — Abstract: the mod-p^r Moore spectrum is the cofiber of degree p^r on the sphere spectrum.
- [Nave · The Smith–Toda complex V((p + 1)/2) does not exist](https://annals.math.princeton.edu/wp-content/uploads/annals-v171-n1-p10-p.pdf) — §1, pp. 492–493, especially (1.1) and Definition 1.1: Brown–Peterson coefficients and the quotient comodule for $V(0)=\mathbb{S}/p$.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum](https://arxiv.org/html/1905.06698) — §3: the Hazewinkel generators and their degrees.
