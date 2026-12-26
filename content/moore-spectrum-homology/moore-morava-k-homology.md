---
title: '$K(n)$-homology of Moore spectra'
kind: Homology
browse: homology
objects: [moore, kn]
aliases:
  - 'Morava K-homology of Moore spectra'
  - 'K(n)_*(S/p)'
  - 'K(1) homology of S/2'
  - 'K(2) homology of S/p'
  - 'Morava K homology of V(0)'
  - 'Morava K homology of S/p^r'
  - 'Moore spectrum chromatic type'
related: [moore-bp-homology, moore-topological-k-homology]
names:
  - name: Moore spectrum K(n) reduction
    heading: Reduction and inclusion on $K(n)$-homology
  - K(n)_*(S/p)
  - K(n)_*(S/p^r)
  - Morava K-homology of a Moore spectrum
  - name: Coefficient reduction and inclusion between Moore spectra on Morava K homology
    heading: Reduction and inclusion on $K(n)$-homology
index:
  - coefficient reduction
  - graded field
---

# $K(n)$-homology

## Result

For $n,r\ge1$, let $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$. Let $i\colon\mathbb S\to\mathbb S/p^r$ and $\partial\colon\mathbb S/p^r\to\Sigma\mathbb S$ be the maps in the [cofiber sequence](#reference/moore-spectrum-homology?at=moore-general-homology). Let $e_0=i_*(1)$ and let $e_1$ be the unique degree-one class with $\partial_*e_1=1$. Then
$$K(n)_*(\mathbb S/p^r)\cong K(n)_*\{e_0,e_1\},\qquad |e_0|=0,\quad |e_1|=1.$$ {.primary}
At height zero $K(0)_*(\mathbb S/p^r)=0$ since $p$ is invertible in $\mathbb Q$. Thus $\mathbb S/p^r$ has type $1$.

## Details

### Reduction and inclusion on $K(n)$-homology

For $n\ge1$ and $s>r\ge1$, let $\rho\colon\mathbb S/p^s\to\mathbb S/p^r$ and $\iota\colon\mathbb S/p^r\to\mathbb S/p^s$ be the [reduction and inclusion maps](#reference/moore-spectrum-homology?at=moore-bp-homology&heading=Reduction+and+inclusion+on+%24%5Cmathrm%7BBP%7D%24-homology). For $a=r,s$, write $\mathbb S\xrightarrow{i_a}\mathbb S/p^a\xrightarrow{\partial_a}\Sigma\mathbb S$ for the bottom-cell inclusion and boundary. Let $e_0=(i_a)_*(1)$ and let $e_1\in K(n)_1(\mathbb S/p^a)$ be the unique class with $(\partial_a)_*e_1=1$. Then
$$\begin{aligned}
\rho_*\colon K(n)_*(\mathbb S/p^s)&\longrightarrow K(n)_*(\mathbb S/p^r)\\
K(n)_*\{e_0,e_1\}&\longrightarrow K(n)_*\{e_0,e_1\}\\
e_0&\longmapsto e_0,\qquad e_1\longmapsto0,\\[3pt]
\iota_*\colon K(n)_*(\mathbb S/p^r)&\longrightarrow K(n)_*(\mathbb S/p^s)\\
K(n)_*\{e_0,e_1\}&\longrightarrow K(n)_*\{e_0,e_1\}\\
e_0&\longmapsto0,\qquad e_1\longmapsto e_1.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

For the bottom-cell inclusions $i_a$ and boundaries $\partial_a$, the defining squares give
$$\begin{aligned}
\rho i_s&=i_r,&\partial_r\rho&=p^{s-r}\partial_s,\\
\iota i_r&=p^{s-r}i_s,&\partial_s\iota&=\partial_r.
\end{aligned}$$
Now $p^{s-r}=0$ in $K(n)_*$ and $\partial_*$ is an isomorphism in degree one.

## Sources

- [Bhattacharya · Higher associativity of Moore spectra](https://arxiv.org/abs/1607.02702v2) — Abstract: the mod-p^r Moore spectrum is the cofiber of degree p^r on the sphere spectrum.
- [Ravenel · Nilpotence and Periodicity in Stable Homotopy Theory](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/nilpb2020.pdf) — Proposition 1.5.2(i)–(iii), p. 8: height zero, the height-one summand of mod-p complex K-theory, and all positive-height coefficients. §5.1, p. 50: generalized homology of a cofiber sequence.
