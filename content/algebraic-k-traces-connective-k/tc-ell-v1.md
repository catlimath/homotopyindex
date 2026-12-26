---
title: The degrees of the $\mathbb F_p[v_2]$-module generators of $V(1)_*\mathrm{TC}(\ell)$ at $p\geq 5$
group: Algebraic K-theory and the cyclotomic trace
keywords: TC topological cyclic homology Adams summand ell V(1) redshift v2 periodicity
objects:
  - ell
  - v-one
related:
  - thh-ell-hfp-coefficients
alsoIn:
  - homology
legacy: proposal
names:
  - V(1) homotopy of TC of the connective Adams summand for p at least 5
  - V(1)_*TC(ell)
  - name: algebraic K theory of the Adams summand
    heading: Algebraic $K$-theory
  - name: K(ell)
    heading: Algebraic $K$-theory
index:
  - connective Adams summand
  - v2-periodicity
aliases:
  - $V(1)_*\mathrm{TC}(\ell)_p^\wedge$ at $p\ge5$ · Free over $\mathbb F_p[v_2]$
kind: Homotopy groups
crossReferenceTitle: The degrees of the $\mathbb F_p[v_2]$-module generators of $V(1)_*\mathrm{TC}(\ell)$ at $p\geq 5$
---

# The Adams summand at $p\ge5$

## Result

Let $\ell=BP\langle1\rangle$, $\ell_p=\ell^\wedge_p$, and $V(1)=\mathbb S/(p,v_1)$. For $p\ge5$ the $V(1)$-homotopy of $p$-complete $\mathrm{TC}(\ell)$ is free over $\mathbb F_p[v_2]$ on the graded $\mathbb F_p$-vector space

$$
\begin{aligned}
&\Lambda(\partial,\lambda_1,\lambda_2)\\
&\quad\oplus\Lambda(\lambda_2)\{t^d\lambda_1\}\\
&\quad\oplus\Lambda(\lambda_1)\{t^{pd}\lambda_2\}.
\end{aligned}
$$ {.primary}

Here $\Lambda$ denotes an exterior algebra over $\mathbb F_p$ and $1\le d<p$ in each of the last two summands. The degrees are $|\partial|=-1$, $|t|=-2$, $|\lambda_i|=2p^i-1$, and $|v_2|=2p^2-2$. The class $\partial$ is the boundary of the unit in the fiber sequence defining $\mathrm{TC}$. We use powers of $t$ to indicate how the classes are detected in the circle homotopy fixed point spectral sequence. In particular $t$ itself is not a generator of $\mathrm{TC}$.

## Details

### Algebraic $K$-theory {.paragraph}

Under the [cyclotomic trace](#reference/algebraic-k-traces-connective-k?at=cyclotomic-trace-ell-ku), the free part of $V(1)_*K(\ell_p)$ maps isomorphically onto the submodule obtained by replacing the basis element $\partial$ by $v_2\partial$ in degree $2p^2-3$. Only $\partial$ itself is missing from the image, so $\partial\lambda_1$, $\partial\lambda_2$, and $\partial\lambda_1\lambda_2$ are still basis elements. The remaining summand of $V(1)_*K(\ell_p)$ is the trace kernel $\mathbb F_p\{a\}$, where $|a|=2p-3$ and $v_2a=0$.

### Detection in $\mathrm{THH}$ {.paragraph}

The Bökstedt trace to [$V(1)_*\mathrm{THH}(\ell)$](#reference/thh-adams-summand?at=thh-ell-hfp-coefficients) takes the classes $\lambda_i$ to the two exterior generators and $v_2$ to zero. In circle homotopy fixed points, however, $v_2$ is detected by $t\mu$, where $\mu$ is the polynomial generator in degree $2p^2$.

### Example. The two strings at $p=5$

The $v_2$-towers on $t^d\lambda_1$ begin in stems $7,5,3,1$, and those on their $\lambda_2$ multiples begin $49$ degrees higher. For $t^{5d}\lambda_2$ the initial stems are $39,29,19,9$, with a second tower $9$ degrees higher in each case from multiplication by $\lambda_1$. In particular $t^{20}\lambda_2$ and $\lambda_1$ give two independent classes in degree $9$.

## Sources

- [Ausoni and Rognes · Algebraic $K$-theory of topological $K$-theory (2002)](https://www.math.univ-paris13.fr/~ausoni/papers/tcl.pdf#page=33) — Propositions 2.6, 2.8, and 4.8 and Theorems 8.4 and 9.1.
