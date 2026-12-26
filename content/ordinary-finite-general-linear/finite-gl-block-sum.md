---
kind: Maps
alsoIn: [homology]
objects: [finite-gl]
aliases: ['block sum on finite GL cohomology', 'coproduct of Quillen Chern and odd classes', 'block diagonal inclusion of finite general linear groups']
related: [finite-gl-diagonal-restriction, finite-gl-mod-ell-ring, finite-gl-scalar-restriction]
names:
  - GL block sum
  - block diagonal pullback of Quillen classes
  - block sum on cohomology of GL over a finite field
index:
  - term: coproduct
    principal: true
  - elementary symmetric functions
  - diagonal torus
---

# Block sum on the cohomology of finite general linear groups

## Scope

Let $G_d=\mathrm{GL}_d(\mathbb F_q)$, and let $\ell$ be a prime dividing $q-1$. Let $c_i,e_i$ be the [Quillen generators](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction) of degrees $2i,2i-1$ defined using the same character and degree-one class in every rank. Set $c_0=1$, $e_0=0$, and $c_i=e_i=0$ for $i>d$ on $BG_d$.

## Result

For $m,n\ge1$, the block sum $\beta\colon G_m\times G_n\to G_{m+n}$ induces
$$\begin{aligned}
(B\beta)^*\colon H^*(BG_{m+n};\mathbb F_\ell)&\longrightarrow H^*(BG_m;\mathbb F_\ell)\otimes_{\mathbb F_\ell}H^*(BG_n;\mathbb F_\ell),\\
c_i&\longmapsto\sum_{a+b=i}c_a\otimes c_b,\\
e_i&\longmapsto\sum_{a+b=i}(e_a\otimes c_b+c_a\otimes e_b).
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

On the [diagonal torus](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction), $c_i$ restricts to the $i$th elementary symmetric polynomial in the $y_j$. Its terms with $a$ indices in the first block and $b$ in the second give $c_a\otimes c_b$. For $e_i$, one of these indices carries $x_j$ in place of $y_j$. Its two possible blocks give the two summands. Restriction to the product of the diagonal tori is injective by the Künneth isomorphism and injectivity in each factor.

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — Lemma 8.4 and the coproduct formulas on pp. 33–34. Theorem 4.8, p. 18, on detection by diagonal matrices. In §8 the proof just before Theorem 8.6, p. 34, gives the coproduct of the total odd class; Theorem 8.6, Remark 8.7, Theorem 8.8 and the paragraph on p. 35 identify the finite-rank generators, including the square relations at $\ell=2$.
