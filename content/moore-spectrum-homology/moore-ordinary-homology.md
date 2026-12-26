---
title: Ordinary homology and the Bockstein of Moore spectra
kind: Homology
browse: homology
objects: [moore, hz, hf]
aliases:
  - 'Moore spectrum ordinary homology'
  - 'integral homology of S/p'
  - 'mod p homology of S/p'
  - 'mod p homology of V(0)'
  - 'Moore spectrum Bockstein'
  - 'Sq1 Moore spectrum'
related: [moore-bp-homology, moore-morava-k-homology, moore-topological-k-homology]
names:
  - H_*(S/p)
  - ordinary homology of the Moore spectrum
  - mod p homology of the Moore spectrum
  - H_*(S/p; F_p)
  - Integral homology of Moore spectra
  - name: Moore spectrum Bockstein
    heading: The Bocksteins $\tilde\beta$ and $\beta$ on $H_1(\mathbb{S}/p^r;\mathbb F_p)$
  - name: Homology of a mod p power Moore spectrum with arbitrary abelian coefficients
    heading: $H_*(\mathbb{S}/p^r;G)$ for an abelian group $G$
  - name: Integral versus first mod p Bockstein on H_1 of a Moore spectrum
    heading: The Bocksteins $\tilde\beta$ and $\beta$ on $H_1(\mathbb{S}/p^r;\mathbb F_p)$
index:
  - term: Bockstein homomorphism
    principal: true
  - cellular homology
---

# Ordinary homology

## Result

Let $r\ge1$. For the bottom cell $e_0$ and top cell $e_1$ of the mod-$p^r$ Moore spectrum,
$$H_*(\mathbb S/p^r;\mathbb Z)\cong(\mathbb Z/p^r)\{e_0\},\qquad
H_*(\mathbb S/p^r;\mathbb F_p)\cong\mathbb F_p\{e_0,e_1\},\qquad |e_i|=i.$$ {.primary}

## Details

### The Bocksteins $\tilde\beta$ and $\beta$ on $H_1(\mathbb{S}/p^r;\mathbb F_p)$

The cells $e_0,e_1$ of $\mathbb S/p^r$ are oriented so that $d(e_1)=p^re_0$ in the integral cellular chain complex. For $0\to\mathbb Z\xrightarrow{p}\mathbb Z\to\mathbb F_p\to0$, the connecting homomorphism $\tilde\beta$ and its mod-$p$ reduction $\beta$ are
$$\begin{aligned}
\tilde\beta\colon H_1(\mathbb S/p^r;\mathbb F_p)&\longrightarrow H_0(\mathbb S/p^r;\mathbb Z)\\
\mathbb F_p\{e_1\}&\longrightarrow(\mathbb Z/p^r)\{e_0\}\\
e_1&\longmapsto p^{r-1}e_0,\\[3pt]
\beta\colon H_1(\mathbb S/p^r;\mathbb F_p)&\longrightarrow H_0(\mathbb S/p^r;\mathbb F_p)\\
\mathbb F_p\{e_1\}&\longrightarrow\mathbb F_p\{e_0\}\\
e_1&\longmapsto\begin{cases}e_0&r=1,\\0&r>1.\end{cases}
\end{aligned}$$ {.computation}
At $p=2$, the operation $\beta$ is dual to $\mathrm{Sq}^1$.

### $H_*(\mathbb{S}/p^r;G)$ for an abelian group $G$

For the cellular differential $p^r\colon G\to G$,
$$H_d(\mathbb S/p^r;G)\cong
\begin{cases}G/p^rG&d=0,\\
\ker(G\xrightarrow{p^r}G)&d=1,\\
0&\text{otherwise}.\end{cases}$$ {.computation}

## Sources

- [Bhattacharya · Higher associativity of Moore spectra](https://arxiv.org/abs/1607.02702v2) — Abstract: the mod-p^r Moore spectrum is the cofiber of degree p^r on the sphere spectrum.
- [Ravenel · Nilpotence and Periodicity in Stable Homotopy Theory (2020 edition)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/nilpb2020.pdf) — §5.1 for the exact sequence in generalized homology. The kernel, cokernel, and duality statements are direct applications to the defining cofiber.
- [Hatcher · Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) — Theorem 4L.12: identification of the mod-2 cohomological Bockstein with the first Steenrod square.
