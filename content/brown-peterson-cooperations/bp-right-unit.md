---
title: The right unit on the Hazewinkel generators $v_1$ and $v_2$ in $BP_*BP$
group: Cooperations and homology comodules
keywords: BP cooperations BP_*BP right unit eta_R Hazewinkel generators logarithm
objects:
  - bp
related:
  - bp-hazewinkel
legacy: proposal
names:
  - eta_R in BP cooperations
  - right unit on v1 and v2
  - name: Hazewinkel right unit recursion
    heading: Recursion in all degrees
  - name: Araki and Hazewinkel generators at 2
    heading: Example. The two conventions at $p=2$
index:
  - term: right unit
    principal: true
  - Hazewinkel generators
  - formal group logarithm
---

# The right unit on Hazewinkel generators

## Result

In $\mathrm{BP}_*\mathrm{BP}=\mathrm{BP}_*[t_1,t_2,\ldots]$ at a prime $p$, put $w_m=\eta_R(v_m)$. The first values are
$$
\begin{aligned}
w_1&=v_1+pt_1,\\
w_2&=v_2+pt_2+v_1t_1^p
       -\frac{(v_1+pt_1)^{p+1}-v_1^{p+1}}{p}.
\end{aligned}
$$ {.primary}

Here $v_i$ stands for $\eta_L(v_i)$, and the $t_i$ describe the [strict isomorphism](#reference/brown-peterson-cooperations?at=bp-hopf-algebroid) $F_R\to F_L$.

## Details

### Recursion in all degrees {.paragraph}

Write $\log_{F_L}(x)=\sum_{m\ge0}\ell_m x^{p^m}$. Set $\ell_0=t_0=1$ and $\ell'_m=\eta_R(\ell_m)$. For $m\ge1$,
$$
\begin{aligned}
p\ell_m&=v_m+\sum_{i=1}^{m-1}\ell_i v_{m-i}^{p^i},\\
\ell'_m&=\sum_{i=0}^{m}\ell_i t_{m-i}^{p^i},\\
w_m&=p\ell'_m-\sum_{i=1}^{m-1}\ell'_i w_{m-i}^{p^i}.
\end{aligned}
$$ {.computation}

The logarithm coefficients can have powers of $p$ in their denominators. These cancel in $w_m$, so the resulting polynomial can be reduced modulo $p$.

### Explanation {.explanation}

The first equation defines the Hazewinkel generators. For $f\colon F_R\to F_L$, strictness gives $\log_{F_R}(x)=\log_{F_L}(f(x))$. The logarithm turns the $F_L$-sum into
$$
\sum_{j\ge0}\log_{F_L}(t_j x^{p^j})
  =\sum_{i,j\ge0}\ell_i t_j^{p^i}x^{p^{i+j}}.
$$
Comparing coefficients gives the second equation. Applying $\eta_R$ to the first and solving for $w_m$ gives the third. The integral right unit is determined by this calculation since the polynomial algebra is torsion-free.

### Example. The two conventions at $p=2$

For Hazewinkel generators, expansion gives
$$
\begin{aligned}
\eta_R(v_1)&=v_1+2t_1,\\
\eta_R(v_2)&=v_2+2t_2-3v_1^2t_1-5v_1t_1^2-4t_1^3.
\end{aligned}
$$
For the universal $p$-typical law $F$, the Araki generators satisfy $[p]_F(x)=px+_F v_1^{\mathrm{Ar}}x^p+_F v_2^{\mathrm{Ar}}x^{p^2}+_F\cdots$. Comparing coefficients of $x^p$ in $\log_F([p]_F(x))=p\log_F(x)$ gives $v_1^{\mathrm{Ar}}=(p-p^p)\ell_1$. Thus at $p=2$,
$$
v_1^{\mathrm{Ar}}=-v_1,\qquad
\eta_R(v_1^{\mathrm{Ar}})=v_1^{\mathrm{Ar}}-2t_1.
$$

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2#page=10) — §3, equations (3.1)–(3.3). Solving these equations gives the recursion for $w_m$ and the displayed $w_2$.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004 edition)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=171) — (5.2.4) and the note immediately following it, and (A2.2.1)–(A2.2.4) for the generator conventions.
