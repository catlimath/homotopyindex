---
kind: Homotopy groups
browse: trace
title: Cyclotomic trace for the Adams summand and ku
aliases:
  - The cyclotomic trace for $\ell$ and $ku$ at $p\ge5$
crossReferenceTitle: Cyclotomic trace for the Adams summand and ku
objects:
  - ell
  - ku-connective
  - v-one
index:
  - chromatic redshift
names:
  - cyclotomic trace for ku
  - cyclotomic trace for the Adams summand
---

# The cyclotomic trace for $\ell$ and $ku$ at $p\ge5$

## Result

Let $R$ be the connective Adams summand $\ell$ or connective complex $K$-theory $ku$, and write $R_p=R^\wedge_p$. We take $\mathrm{TC}$ to be $p$-complete, so the completion map induces an equivalence $\mathrm{TC}(R)\simeq\mathrm{TC}(R_p)$. For $p\ge5$ and $V(1)=\mathbb S/(p,v_1)$, the cyclotomic trace is a map of $\mathbb F_p[v_2]$-modules with $|v_2|=2p^2-2$. Its kernel and cokernel are given by

$$
\begin{gathered}
V(1)_*K(R_p)\xrightarrow{\mathrm{trc}_*}
 V(1)_*\mathrm{TC}(R),\\
\ker(\mathrm{trc}_*)\cong\Sigma^{2p-3}\mathbb F_p,\\
\operatorname{coker}(\mathrm{trc}_*)\cong\Sigma^{-1}\mathbb F_p .
\end{gathered}
$$ {.primary}

The target is free of rank $4(p+1)$ for [$\ell$](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1) and $4(p^2-1)$ for [$ku$](#reference/algebraic-k-traces-connective-k?at=k-ku-higher-bott). In each case the source is the direct sum of a free module of the same rank and the kernel displayed above. After inverting $v_2$ the trace is an isomorphism.

## Details

### The connective cover {.paragraph}

Before taking $V(1)$-homotopy the completed trace fits into a cofiber sequence

$$
K(R_p)^\wedge_p\xrightarrow{\mathrm{trc}}
 \mathrm{TC}(R)\longrightarrow\Sigma^{-1}\mathbb Z_p .
$$

Thus $K(R_p)^\wedge_p$ is the connective cover of $\mathrm{TC}(R)$. The kernel in positive degree appears when we take $V(1)$-homotopy.

### Explanation {.explanation}

Since $R_p\to\mathbb Z_p$ induces an isomorphism on $\pi_0$, the Dundas–Goodwillie–McCarthy theorem identifies the cofiber of the completed trace for $R_p$ with that for $\mathbb Z_p$. Hesselholt and Madsen compute the latter to be $\Sigma^{-1}\mathbb Z_p$.

Using the cofiber sequence defining $V(1)$, we find that $V(1)_*(\Sigma^{-1}\mathbb Z_p)$ consists of one copy of $\mathbb F_p$ in each of degrees $-1$ and $2p-2$. The degree $-1$ class is the image of $\partial$ in $\mathrm{TC}$. The other class has nonzero boundary for $\mathbb Z_p$ and hence, by naturality, for $R_p$. This boundary generates the kernel in degree $2p-3$.

### Example. Two classes in one stem

At $p=5$ the group $V(1)_7K(\ell_5)$ has basis $a$ and [$t\lambda_1$](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1). The trace kills $a$ and takes $t\lambda_1$ to a generator of $V(1)_7\mathrm{TC}(\ell)$.

## Sources

- [Rognes · Algebraic $K$-theory of strict ring spectra (2014)](https://arxiv.org/pdf/1403.5998#page=9) — Definition 4.1 and Theorems 4.2–4.3.
- [Ausoni and Rognes · Algebraic $K$-theory of topological $K$-theory (2002)](https://www.math.univ-paris13.fr/~ausoni/papers/tcl.pdf#page=34) — §2 and Theorems 8.4 and 9.1, including the comparison with $\mathbb Z_p$.
- [Ausoni · On the algebraic $K$-theory of the complex $K$-theory spectrum (2010)](https://www.math.univ-paris13.fr/~ausoni/papers/ausoni-kku.pdf#page=52) — Proof of Proposition 4.6 and Theorems 7.9 and 8.1.
