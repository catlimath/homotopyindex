---
title: 'The motivic associated graded of $A(1)_*\mathrm{TC}(ko)$ at $p=2$: rank and generator degrees over $\mathbb F_2[v_2^4]$'
group: Algebraic K-theory and the cyclotomic trace
keywords: TC ko redshift at 2 connective real K theory A(1) A1 motivic spectral sequence associated graded
objects:
  - ko-connective
legacy: proposal
names:
  - associated graded A(1)_*TC(ko)
  - motivic filtration on A(1) homotopy of TC(ko)
  - K(ko) at 2
  - TC(ko)
  - A(1) homotopy of TC(ko)
index:
  - motivic filtration
  - A(1) complex
  - v2-periodicity
aliases:
  - $\operatorname{Gr}^*_{\mathrm{mot}}A(1)_*\mathrm{TC}(ko)$ at $p=2$ · Free of rank $52$ over $\mathbb F_2[v_2^4]$
kind: Homotopy groups
crossReferenceTitle: 'The motivic associated graded of $A(1)_*\mathrm{TC}(ko)$ at $p=2$: rank and generator degrees over $\mathbb F_2[v_2^4]$'
---

# $ko$ at $p=2$

## Result

Let $A(1)$ be any of the four finite type-two spectra $A(1)[ij]=((\mathbb S/2)\otimes C\eta)/v_1$, where $C\eta$ is the cofiber of $\eta$. With $\mathrm{TC}$ taken $2$-complete, the **motivic associated graded** of $A(1)_*\mathrm{TC}(ko)$ is free of rank $52$ over $\mathbb F_2[v_2^4]$, with $|v_2|=6$. An $\mathbb F_2$-basis is given by the following classes for $i\ge0$.

$$
\begin{aligned}
&v_2^i &&i\equiv0,1\pmod4,\\
&v_2^i x &&x\in B_1\cup B_2,\\
&v_2^i\nu^2w &&i\equiv2,3\pmod4.
\end{aligned}
$$ {.primary}

The first and last families lie in motivic filtrations $0$ and $3$, respectively. In the middle family, the classes with $x\in B_j$ lie in filtration $j$, where

$$
\begin{aligned}
B_1&=\{\partial,\varsigma,\nu,\lambda'_1,w,\lambda_2\},\\
B_2&=\{\varsigma\nu,\nu^2,\partial\lambda_2,\nu w,
             \nu\lambda_2,\lambda'_1\lambda_2\}.
\end{aligned}
$$

In this order the elements of $B_1$ have degrees $-1,1,3,5,5,7$ and those of $B_2$ have degrees $4,6,6,8,10,12$. The class $\nu^2w$ has degree $11$.

## Details

### The motivic differential {.paragraph}

On the syntomic $E_2$-page all fourteen families occur for every $i\ge0$. The only nonzero differentials are

$$
d_3(v_2^i)=v_2^{i-2}\nu^2w
\qquad (i\equiv2,3\bmod 4).
$$

### Explanation {.explanation}

For $i=2,3$ these are the images under the unit of the Novikov differentials on $v_2^2$ and $v_2^3$. They repeat under multiplication by $v_2^4$, so in every block of four exponents we lose two sources and two targets. This leaves $4\cdot14-4=52$ classes.

### Additive extensions {.paragraph}

On the homotopy groups themselves a degree-$192$ self-map gives a $(\mathbb Z/4)[v_2^{32}]$-module structure. To recover the additive groups from the associated graded we must still resolve extensions. In the notation $A(1)[ij]$, the indices $i$ and $j$ specify the actions of $\mathrm{Sq}^4$ on the mod-$2$ cohomology generators in degrees zero and two, respectively.

### Example. The sixth stem

For $A(1)[10]$ and $A(1)[11]$ the classes $v_2$ and $\nu^2$ are related by $2v_2=\nu^2$, so that

$$
A(1)_6\mathrm{TC}(ko)
 \cong\mathbb Z/4\{v_2\}\oplus\mathbb Z/2\{\partial\lambda_2\}.
$$

### The cyclotomic trace {.paragraph}

For $R=ko$ or $ko^\wedge_2$, the trace $A(1)_*K(R)\to A(1)_*\mathrm{TC}(ko)$ has cokernel $\mathbb F_2\{\partial,\varsigma\}$ in degrees $-1,1$. Completing $ko$ before applying $K$ adds a degree-one class to the kernel, giving

$$
\ker(\mathrm{trc}_*)\cong
\begin{cases}
\Sigma^3\mathbb F_2 & R=ko,\\
\Sigma\mathbb F_2\oplus\Sigma^3\mathbb F_2
 & R=ko^\wedge_2 .
\end{cases}
$$ {.computation}

## Sources

- [Angelini-Knoll, Ausoni, and Rognes · Algebraic $K$-theory of real topological $K$-theory (2026)](https://arxiv.org/pdf/2309.11463#page=52) — Notation 2.20, Theorem 6.12 and Table 6.1, Theorem 7.2, Remark 7.3, and Theorems 7.4–7.5.
