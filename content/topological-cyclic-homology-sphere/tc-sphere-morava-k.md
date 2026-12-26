---
kind: Homology
browse: trace
title: $K(n)$-homology of TC of the sphere
crossReferenceTitle: $K(n)$-homology of TC of the sphere
objects:
  - sphere
  - tc-sphere
  - kn
index:
  - Thom isomorphism
  - circle transfer
names:
  - K(n)_*TC(S)
  - Morava K homology of topological cyclic homology of the sphere
---

# $K(n)$-homology of $\mathrm{TC}(\mathbb S)$

## Result

Fix a prime $p$ and a height $n\ge 1$, and write $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$. Let $I$ be the kernel of the augmentation to $K(n)_*$.

$$
\begin{aligned}
K(n)_*(\mathrm{TC}(\mathbb S)_p^\wedge)
  &\cong K(n)_*\oplus I,\\
I &= K(n)_*\{\Sigma b_k\mid k\ge -1\},\\
|\Sigma b_k|&=2k+1,\qquad I^2=0.
\end{aligned}
$$ {.primary}

Choose a complex orientation and put $x=c_1^{K(n)}(\gamma^\vee)$, where $\gamma$ is the tautological line on $\mathbb{CP}^\infty$. In the [Thom spectrum description](#reference/topological-cyclic-homology-sphere?at=tc-sphere-splitting), $b_k$ is dual to $Ux^{k+1}$, where $U$ is the Thom class of $-\gamma$ in degree $-2$.

## Details

### Explanation {.explanation}

Since $p$-completion preserves $K(n)$-homology, $I$ is the $K(n)$-homology of $\Sigma\mathbb{CP}^\infty_{-1}$. The basis of $K(n)_*(\mathbb{CP}^\infty)$ dual to the powers of $x$ shifts down two degrees under the Thom isomorphism and back up one under suspension. Thus $I$ is concentrated in odd degrees. A product of two homogeneous elements of $I$ has even degree and still lies in $I$ by multiplicativity of the augmentation, so it vanishes.

## Sources

- [Blumberg and Mandell · The nilpotence theorem for the algebraic K-theory of the sphere spectrum (2017)](https://msp.org/gt/2017/21-6/gt-v21-n6-p06-s.pdf) — Proposition 2.2 and its proof give the parity statement. The basis and square-zero assertion follow by the same Thom isomorphism and the augmentation.
