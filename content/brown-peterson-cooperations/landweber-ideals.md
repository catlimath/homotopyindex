---
title: The ideals $(p,v_1,\ldots,v_{n-1})$ under the right unit of $BP_*BP$
group: Coefficient rings and orientations
keywords: Landweber invariant prime ideals BP cooperations eta right unit
objects:
  - bp
legacy: proposal
names:
  - Landweber invariant ideals
  - invariance of I_n in BP_*BP
  - name: primitive coefficients modulo I_n in BP
    heading: Invariants
  - name: multiplication by v_n on BP_*/I_n
    heading: Multiplication by $v_n$
index:
  - term: invariant prime ideal
    principal: true
  - right unit
  - Hazewinkel generators
---

# Invariant ideals and primitive coefficients

## Result

At a prime $p$, let $I_n=(p,v_1,\ldots,v_{n-1})\subset\mathrm{BP}_*$ for $n\ge1$. Modulo $I_n$ the two units agree on $v_n$ and first differ on $v_{n+1}$. In $\mathrm{BP}_*\mathrm{BP}/I_n$ the [right unit](#reference/brown-peterson-cooperations?at=bp-right-unit) satisfies
$$
\begin{aligned}
\eta_R(v_n)&=v_n,\\
\eta_R(v_{n+1})&=v_{n+1}+v_n t_1^{p^n}-v_n^p t_1 .
\end{aligned}
$$ {.primary}
The $v_i$ on the right are left unit images. These congruences hold with either Hazewinkel or Araki generators.

## Details

### Invariants {.paragraph}

The images of $I_n$ under the two units generate the same ideal in $\mathrm{BP}_*\mathrm{BP}$. Besides the $I_n$, the only homogeneous invariant prime ideals are $(0)$ and $I_\infty=\bigcup_{n\ge1} I_n$.

The coefficients on which the units agree are the primitives. For finite $n\ge1$, their description in comodule Ext is
$$
\begin{aligned}
\operatorname{Ext}^{0,*}_{\mathrm{BP}_*\mathrm{BP}}
  (\mathrm{BP}_*,\mathrm{BP}_*)&=\mathbb Z_{(p)},\\
\operatorname{Ext}^{0,*}_{\mathrm{BP}_*\mathrm{BP}}
  (\mathrm{BP}_*,\mathrm{BP}_*/I_n)&=\mathbb F_p[v_n].
\end{aligned}
$$ {.computation}

### Multiplication by $v_n$ {.paragraph}

Put $M_n=\mathrm{BP}_*/I_n$. Primitivity of $v_n$ gives a short exact sequence of comodules
$$
0\to\Sigma^{2(p^n-1)}M_n
  \xrightarrow{v_n}M_n\to M_{n+1}\to0.
$$
The connecting map takes a cobar cocycle modulo $I_{n+1}$ to the differential of a lift modulo $I_n$ divided by $v_n$.

### Example. The connecting class of $v_{n+1}$

The class $v_{n+1}$ is primitive modulo $I_{n+1}$. With $d^0=\eta_R-\eta_L$, its lift modulo $I_n$ has differential $v_n t_1^{p^n}-v_n^p t_1$. Thus
$$
\begin{gathered}
\delta(v_{n+1})=[t_1^{p^n}-v_n^{p-1}t_1]\\
{}\in\operatorname{Ext}^{1,2(p^{n+1}-p^n)}_{\mathrm{BP}_*\mathrm{BP}}
  (\mathrm{BP}_*,\mathrm{BP}_*/I_n).
\end{gathered}
$$
For the sequence given by multiplication by $p$ on $\mathrm{BP}_*$, the same calculation gives $\delta(v_1)=[t_1]$ since $d^0(v_1)=pt_1$ in Hazewinkel generators.

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004 edition)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=129) — Theorem 4.3.2 and its proof, especially the congruence with $j=1$, and Theorem A2.2.3 for comparison of generators. The example applies the connecting map to the sequence in 4.3.2(c).
