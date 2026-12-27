---
title: The degree and $(p-1)$st power of the higher Bott element in $V(1)_*K(ku_p^\wedge)$ at $p\geq 5$
group: Algebraic K-theory and the cyclotomic trace
keywords: redshift higher Bott element algebraic K theory connective complex K theory ku V(1) v2 Ausoni
objects:
  - ku-connective
  - v-one
legacy: proposal
names:
  - name: alg K theory of ku
    heading: Algebraic $K$-theory
  - Ausoni higher Bott class
  - higher Bott element in K theory of ku
  - name: TC(ku)
    heading: Topological cyclic homology
  - name: algebraic K theory of ku
    heading: Algebraic $K$-theory
  - name: K(ku)
    heading: Algebraic $K$-theory
index:
  - chromatic redshift
  - Smith–Toda complex
  - v2-periodicity
aliases:
  - $b^{p-1}=-v_2$ in $V(1)_*K(ku_p^\wedge)$ at $p\ge5$ · The higher Bott element
kind: Homotopy groups
crossReferenceTitle: The degree and $(p-1)$st power of the higher Bott element in $V(1)_*K(ku_p^\wedge)$ at $p\geq 5$
---

# $ku$ and the higher Bott element at $p\ge5$

## Result

Let $p\ge5$, $ku_p=ku^\wedge_p$, and $V(1)=\mathbb S/(p,v_1)$. The higher Bott element $b\in V(1)_{2p+2}K(ku_p)$ and its cyclotomic trace in $p$-complete $\mathrm{TC}(ku)$ both satisfy

$$
b^{p-1}=-v_2,\qquad |v_2|=2p^2-2.
$$ {.primary}

Compare this with the ordinary Bott class $u\in\pi_2ku_p$, for which $u^{p-1}$ is the image of $v_1$ under $\ell_p\to ku_p$. The higher Bott element comes from $K(\mathbb Z,3)$ via the units of $ku$ and has no lift to mod-$p$ or integral homotopy.

## Details

### Topological cyclic homology {.paragraph}

As an $\mathbb F_p[b]$-module, $V(1)_*\mathrm{TC}(ku)$ is free of rank $4(p+1)$ on the graded vector space

$$
\begin{aligned}
&\Lambda(\partial,\lambda_1,a_1)\\
&\quad\oplus\Lambda(a_1)\{t^d\lambda_1\}\\
&\quad\oplus\Lambda(\lambda_1)\{u^i a_0\}\\
&\quad\oplus\Lambda(\lambda_1)\{t^{p^2-p}\lambda_2\}.
\end{aligned}
$$ {.computation}

Here $1\le d<p$, $0\le i\le p-3$, and $\Lambda$ denotes an exterior algebra over $\mathbb F_p$. In particular, the last summand contributes just two generators. The degrees are determined by

$$
\begin{aligned}
|\partial|&=-1,& |t|&=-2,\\
|\lambda_j|&=2p^j-1,& |a_1|&=2p+3,\\
|u^i a_0|&=2i+3,& |b|&=2p+2 .
\end{aligned}
$$

The class $\partial$ is the boundary of the unit. The powers of $t$ and $u$ indicate spectral sequence representatives, with $a_0$ represented by $du=\sigma u$ in $\mathrm{THH}$. Neither $t$ nor $u$ is a free polynomial generator in this calculation.

### Algebraic $K$-theory {.paragraph}

The [cyclotomic trace](#reference/algebraic-k-traces-connective-k?at=cyclotomic-trace-ell-ku) identifies the free part of $V(1)_*K(ku_p)$ with the $\mathbb F_p[b]$-submodule obtained by replacing $\partial$ alone by $b\partial$ in the basis above. All other basis elements involving $\partial$ remain unchanged. The kernel is an additional summand $\mathbb F_p\{s\}$ in degree $2p-3$ with $bs=0$.

For $1\le n\le p-2$, the Bökstedt trace to $V(1)_*\mathrm{THH}(ku_p)$ satisfies

$$
\begin{aligned}
\mathrm{tr}(\sigma_n)&=d(u^n)=n u^{n-1}du,\\
\mathrm{tr}(b)&=b_1.
\end{aligned}
$$

Ausoni uses $u^{n-1}a_0$ as the label for $d(u^n)$. Since $n$ is a unit in $\mathbb F_p$ throughout this range, the classes $\sigma_n$ correspond to the same basis up to units.

### Comparison with the Adams summand {.paragraph}

Let $\Delta\subset\mathbb Z_p^\times$ be the subgroup of order $p-1$ acting by Adams operations. The inclusion $\ell_p\to ku_p$ identifies [$V(1)_*K(\ell_p)$](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1) with the $\Delta$-invariants of $V(1)_*K(ku_p)$. After inverting $b$, we recover the whole algebra from the invariants by adjoining a $(p-1)$st root of $-v_2$.

$$
\begin{gathered}
V(1)_*K(ku_p)[b^{-1}]\\
\cong
\frac{(V(1)_*K(\ell_p)[v_2^{-1}])[b]}
{(b^{p-1}+v_2)} .
\end{gathered}
$$

Before inversion the map extending scalars from $\mathbb F_p[v_2]$ to $\mathbb F_p[b]$ has finite kernel and cokernel. For example, the trace kernel generator $a$ for $\ell_p$ maps to $s$. Since $bs=0$, the nonzero element $b\otimes a$ lies in the kernel of this comparison map.

## Sources

- [Ausoni · On the algebraic $K$-theory of the complex $K$-theory spectrum (2010)](https://www.math.univ-paris13.fr/~ausoni/papers/ausoni-kku.pdf#page=49) — Theorem 1.1, Proposition 1.2, Definition 3.2, Remark 4.1, Lemmas 4.2 and 4.4, Definition 4.5, Theorems 7.9 and 8.1, and Corollary 8.2.
- [Ausoni · Topological Hochschild homology of connective complex $K$-theory (2005)](https://www.math.univ-paris13.fr/~ausoni/papers/thhku.pdf#page=5) — Theorems 1.5 and 10.2 on descent.
