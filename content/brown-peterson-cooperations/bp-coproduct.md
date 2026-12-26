---
title: Coproduct and conjugation in $\mathrm{BP}_*\mathrm{BP}$
group: Cooperations and homology comodules
keywords: BP cooperations coproduct diagonal t1 t2 strict isomorphism formal group
objects:
  - bp
related:
  - bp-hazewinkel
legacy: proposal
names:
  - coproduct in BP cooperations
  - diagonal of t2 in BP_*BP
  - Brown–Peterson coproduct on t2
  - name: conjugation on BP_*BP
    heading: Inversion
  - name: Coproduct recursion for t_n in BP cooperations
    heading: Composition in all degrees
  - name: Conjugation on t2 in BP_*BP at 2
    heading: Example. Inversion at $p=2$
index:
  - term: coproduct
    principal: true
  - Hopf algebroid
  - Hazewinkel generators
  - antipode
aliases:
  - The coproduct on $t_1$ and $t_2$ in $BP_*BP$ in the Hazewinkel convention
---

# Coproduct and conjugation

## Result

At a prime $p$, let $\Gamma=\mathrm{BP}_*[t_1,t_2,\ldots]=\mathrm{BP}_*\mathrm{BP}$. In $\Gamma\otimes_{\mathrm{BP}_*}\Gamma$ we have $\eta_R(x)\otimes1=1\otimes\eta_L(x)$. Put $a_i=t_i\otimes1$ and $b_i=1\otimes t_i$. With $v_1$ the Hazewinkel generator in the leftmost copy of $\mathrm{BP}_*$,
$$
\begin{aligned}
\Delta(t_1)&=a_1+b_1,\\
\Delta(t_2)&=a_2+b_2+a_1b_1^p\\
 &\quad-v_1\frac{(a_1+b_1)^p-a_1^p-b_1^p}{p}.
\end{aligned}
$$ {.primary}

The fraction is an integral polynomial. On coefficients, $\Delta(\eta_L(x))=\eta_L(x)\otimes1$ and $\Delta(\eta_R(x))=1\otimes\eta_R(x)$.

## Details

### Composition in all degrees {.paragraph}

For $F_0\xleftarrow{f}F_1\xleftarrow{g}F_2$ with parameters $a_i$ and $b_i$, respectively, the composite $f\circ g$ is the [formal sum in $F_0$](#reference/brown-peterson-cooperations?at=bp-hopf-algebroid) of $\Delta(t_m)x^{p^m}$ for $m\ge0$. Let $\ell_i$ be the [logarithm coefficients](#reference/brown-peterson-cooperations?at=bp-right-unit) of $F_0$. With $a_0=b_0=t_0=\ell_0=1$ and $m\ge1$,
$$
\Delta(t_m)=
  \sum_{i+j+k=m}\ell_i a_j^{p^i} b_k^{p^{i+j}}
  -\sum_{i=1}^m\ell_i\Delta(t_{m-i})^{p^i}.
$$ {.computation}
The sums have nonnegative indices. The denominators cancel, giving an element of $\Gamma\otimes_{\mathrm{BP}_*}\Gamma$.

### Explanation {.explanation}

The coefficient of $x^{p^m}$ in $\log_{F_0}(f(g(x)))$ is $\sum_{i+j=m}\ell_i\Delta(t_j)^{p^i}$. On the other hand, $\log_{F_0}\circ f=\log_{F_1}$, whose coefficient in degree $p^r$ is $\sum_{i+j=r}\ell_i a_j^{p^i}$. Applying this logarithm to each summand $b_kx^{p^k}$ of $g$ gives the triple sum. Solving for the term with $i=0$ in the first sum gives the recursion.

### Inversion {.paragraph}

Conjugation $c$ exchanges the two units. In the composition formula, $a_i=t_i$ and $b_i=c(t_i)$ give the identity series, so the expression for $\Delta(t_m)$ becomes zero for $m>0$. The coefficient of $b_m$ is $1$, determining $c(t_m)$ recursively.

### Example. Inversion at $p=2$

The mixed terms in $\Delta(t_2)$ are $a_1b_1^2-v_1a_1b_1$. Substitution of $b_1=-a_1$ gives
$$
\begin{aligned}
c(t_1)&=-t_1,\\
c(t_2)&=-t_2-t_1^3-v_1t_1^2.
\end{aligned}
$$

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004 edition)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=361) — Theorem A2.1.27(d)–(f) and its proof. The first two coproducts and the example follow by expansion.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2#page=11) — §3, p. 11, for the order of composition.
