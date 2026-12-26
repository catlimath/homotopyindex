---
kind: Maps
alsoIn: [homology]
objects: [finite-gl]
arrows:
  - {from: finite-gl, to: finite-gl, role: named}
aliases:
  - 'field extension on cohomology of finite general linear groups'
  - 'restriction from GL_d(F_{q^m}) to GL_d(F_q)'
  - 'subfield restriction of Quillen classes'
  - 'field inclusion on Quillen generators c_i and e_i'
related: [finite-gl-mod-ell-ring, finite-gl-diagonal-restriction]
names:
  - field inclusion on Quillen cohomology generators
  - restriction from GL_d(F_(q^m)) to GL_d(F_q)
index:
  - Brauer lift
  - diagonal torus
  - restriction of characters
---

# Field extensions on the cohomology of $B\mathrm{GL}_d(\mathbb F_q)$

## Scope

Let $k=\mathbb F_q\subset L=\mathbb F_{q^m}$, $m,d\ge1$, and let $\ell$ be a prime dividing $q-1$. Fix the same embedding $\overline{\mathbb F}_q^\times\hookrightarrow\mathbb C^\times$ for both Brauer lifts.

## Result

Fix a generator $t$ of $L^\times$. For the [Quillen generators](#reference/ordinary-finite-general-linear?at=finite-gl-mod-ell-ring) over $k$ and $L$, let the degree-one classes on each torus factor satisfy
$$x_L(t)=x_k(t^{(q^m-1)/(q-1)})=1.$$
The inclusion $j\colon\mathrm{GL}_d(k)\hookrightarrow\mathrm{GL}_d(L)$ induces
$$\begin{aligned}
(Bj)^*\colon H^*(B\mathrm{GL}_d(L);\mathbb F_\ell)&\longrightarrow H^*(B\mathrm{GL}_d(k);\mathbb F_\ell),\\
c_i^L&\longmapsto c_i^k,\\
e_i^L&\longmapsto m\,e_i^k\qquad(1\le i\le d).
\end{aligned}$$ {.primary}

If $\ell\nmid m$, then $(Bj)^*$ is an isomorphism. If $\ell\mid m$, its image is $\mathbb F_\ell[c_1^k,\ldots,c_d^k]$.

## Details

### Restriction to diagonal matrices {.explanation}

On each factor of the split torus $T_F=(F^\times)^d$ for $F=k,L$, let $y_F$ be the mod-$\ell$ first Chern class of the chosen character. By compatibility of the two characters, $y_L$ pulls back to $y_k$. For $D=(q^m-1)/(q-1)$ we have $x_L(t^D)=D\bmod\ell=m\bmod\ell$, since $q\equiv1\pmod\ell$.

The [split-torus formulas](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction) express $c_i$ as the $i$th elementary symmetric polynomial in the $y$'s. Every monomial in the restriction of $e_i$ has exactly one $x$ factor. Pulling back along $T_k\hookrightarrow T_L$ thus leaves $c_i$ unchanged and multiplies $e_i$ by $m$. Restriction from $\mathrm{GL}_d(k)$ to $T_k$ is injective because $\ell\mid q-1$, so these formulas determine $(Bj)^*$.

### Example. The quadratic extension of $\mathbb F_3$

For $\mathrm{GL}_1(\mathbb F_3)\hookrightarrow\mathrm{GL}_1(\mathbb F_9)$ the mod-$2$ map is

$$\mathbb F_2[y]\otimes\Lambda(x)\longrightarrow\mathbb F_2[u],\qquad y\longmapsto u^2,\quad x\longmapsto0,$$

where $|y|=2$ and $|x|=|u|=1$.

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — §2, Theorem 2.3 and the following paragraph, p. 10: the fixed character embedding for the Brauer lift. Theorem 4.8, p. 18: injectivity of split-torus restriction when $\ell\mid q-1$. Theorem 8.6, Remark 8.7 and Theorem 8.8 with the subsequent paragraph, pp. 34–35: restrictions of both generator families, including both square relations at $\ell=2$. The field-extension formula follows by applying these restrictions to the inclusion of tori.
