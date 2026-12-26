---
title: The polynomial generators and units of $\mathrm{BP}_*\mathrm{BP}$
kind: Cooperations
browse: homology
objects:
  - bp
related:
  - bp-hazewinkel
aliases:
  - BP_*BP
  - BP Hopf algebroid
  - BP counit
  - BP antipode
  - BP conjugation
  - inverse strict isomorphism
  - BP logarithm
  - 'Brown–Peterson cooperations: presentation and conjugation'
names:
  - polynomial generators of BP cooperations
  - name: universal strict isomorphism in BP cooperations
    heading: The strict isomorphism
  - name: stable operations in Brown–Peterson theory
    heading: Stable operations
index:
  - term: Hopf algebroid
    principal: true
  - term: strict isomorphism of formal group laws
    principal: true
  - right unit
  - formal group logarithm
---

# The polynomial algebra and its two units

## Result

At a prime $p$, the coefficient ring of $\mathrm{BP}$ and its algebra of cooperations are
$$
\begin{aligned}
\mathrm{BP}_*&=\mathbb Z_{(p)}[v_1,v_2,\ldots],\\
\mathrm{BP}_*\mathrm{BP}&=\mathrm{BP}_*[t_1,t_2,\ldots],\\
|v_i|&=|t_i|=2(p^i-1)\qquad(i\ge 1).
\end{aligned}
$$ {.primary}

The $v_i$ are Hazewinkel generators, and the polynomial presentation is over the left unit. If $\iota\colon\mathbb S\to\mathrm{BP}$ is the unit, the two coefficient maps are
$$
\begin{aligned}
\eta_L&=\pi_*(1\otimes\iota)\colon \mathrm{BP}_*\longrightarrow\mathrm{BP}_*\mathrm{BP},
& v_i&\longmapsto v_i,\\
\eta_R&=\pi_*(\iota\otimes1)\colon \mathrm{BP}_*\longrightarrow\mathrm{BP}_*\mathrm{BP},
& v_i&\longmapsto w_i.
\end{aligned}
$$
For instance, $w_1=v_1+pt_1$. The [right unit formulas](#reference/brown-peterson-cooperations?at=bp-right-unit) determine every $w_i$.

## Details

### The strict isomorphism {.paragraph}

Let $F$ be the universal $p$-typical formal group law over $\mathrm{BP}_*$, and let $F_L$ and $F_R$ be its images under the two units. The universal strict isomorphism is
$$
\begin{aligned}
f\colon F_R&\longrightarrow F_L,\\
x&\longmapsto x+_{F_L}t_1x^p+_{F_L}t_2x^{p^2}+_{F_L}\cdots .
\end{aligned}
$$ {.computation}

The sum is taken in $F_L$. As an ordinary power series, $f$ can have terms in degrees other than powers of $p$.

The counit classifies the identity, so $\epsilon(v_i)=v_i$ and $\epsilon(t_i)=0$ for $i\ge1$. [Conjugation](#reference/brown-peterson-cooperations?at=bp-coproduct) interchanges the units and classifies $f^{-1}$.

### Stable operations {.paragraph}

Each monomial $t^I=\prod_i t_i^{I_i}$ in the left $\mathrm{BP}_*$-basis has a dual stable operation $r_I$ of cohomological degree $|t^I|$. On coefficients,
$$
\eta_R(a)=\sum_I r_I(a)t^I,\qquad a\in\mathrm{BP}_*.
$$
For example, the coefficient of $t_1$ in $w_2$ shows that the operation dual to $t_1$ takes $v_2$ to $-(p+1)v_1^p$.

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004 edition)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=121) — Theorems 4.1.18 and 4.1.19, and Lemma A2.1.26 through Theorem A2.1.27. The strict series here is Ravenel’s inverse series.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2#page=10) — §3, pp. 10–11, for the direction of the strict isomorphism and the choice of generators.
- [Quillen · On the formal group laws of unoriented and complex cobordism theory (1969)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf#page=5) — §6, Theorem 5, for the coefficient operations.
