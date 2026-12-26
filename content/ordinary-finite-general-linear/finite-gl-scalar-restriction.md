---
kind: Maps
alsoIn: [homology]
objects: [finite-gl, finite-abelian]
arrows:
  - {from: finite-abelian, to: finite-gl, role: named}
aliases: ['cohomology of finite GL restricted to scalar matrices', 'Quillen classes on the center of GL_d(F_q)', 'scalar inclusion on finite general linear group cohomology']
related: [finite-gl-mod-ell-ring, finite-gl-block-sum, finite-gl-diagonal-restriction]
names:
  - Quillen generators on central matrices
  - scalar restriction in finite GL cohomology
index:
  - restriction of characters
  - elementary symmetric functions
  - binomial coefficients
---

# Restriction to scalar matrices in $\mathrm{GL}_d(\mathbb F_q)$

## Scope

Let $k=\mathbb F_q$ and $d\ge1$. Suppose $\ell\mid q-1$. As in the [restriction to the diagonal torus](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction), let $x\in H^1(Bk^\times;\mathbb F_\ell)$ take the chosen generator of $k^\times$ to $1$, and let $y\in H^2(Bk^\times;\mathbb F_\ell)$ be the mod-$\ell$ first Chern class of the chosen character.

## Result

For $s\colon k^\times\hookrightarrow\mathrm{GL}_d(k)$, $a\mapsto aI_d$, restriction to the center is
$$\begin{aligned}
(Bs)^*\colon H^*(B\mathrm{GL}_d(k);\mathbb F_\ell)&\longrightarrow H^*(Bk^\times;\mathbb F_\ell),\\
c_i&\longmapsto\binom di\,y^i,\\
e_i&\longmapsto i\binom di\,x y^{i-1}\qquad(1\le i\le d).
\end{aligned}$$ {.primary}
Here $y=x^2$ if $\ell=2$ and $q\equiv3\pmod4$. In the other cases $H^*(Bk^\times;\mathbb F_\ell)\cong\mathbb F_\ell[y]\otimes\Lambda(x)$. The image is
$$\operatorname{im}(Bs)^*=\begin{cases}
H^*(Bk^\times;\mathbb F_\ell)&\ell\nmid d,\\
\mathbb F_\ell[y^{\ell^{v_\ell(d)}}]&\ell\mid d.
\end{cases}$$ {.computation}

## Details

### Counting the repeated characters {.explanation}

On restricting further from the [diagonal torus](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction) to the scalar subgroup, every torus coordinate becomes the same character. Substituting $y_j=y$ in the elementary symmetric polynomial for $c_i$ gives $\binom di y^i$. Each $i$-element subset has $i$ choices of the distinguished degree-one factor in $e_i$, so the odd coefficient is $i\binom di=d\binom{d-1}{i-1}$. When $\ell\nmid d$, $c_1,e_1$ already map to unit multiples of $y,x$.

When $\ell\mid d$ the odd coefficient vanishes. Let $h=\ell^{v_\ell(d)}$. In $\mathbb F_\ell[t]$ we have $(1+t)^d=(1+t^h)^{d/h}$, so the only nonzero even images have exponents divisible by $h$. The coefficient of $t^h$ is $d/h\not\equiv0\pmod\ell$, giving $y^h$ in the image.

### Example. For $d=2$, $q=3$, and $\ell=2$, restriction to $C_2$ gives
$$c_1,e_1,e_2\longmapsto0,\qquad c_2\longmapsto x^4,\qquad\operatorname{im}(Bs)^*=\mathbb F_2[x^4].$$

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — Theorem 4.8, p. 18; Theorem 8.6 and Remark 8.7, p. 34; Theorem 8.8 and the torus formulas following it, pp. 34–35. These give the chosen restrictions of $c_i,e_i$ in both cases at $\ell=2$ and at odd primes. The scalar-subgroup formulas above are obtained by restricting along the diagonal $k^\times\to(k^\times)^d$.
