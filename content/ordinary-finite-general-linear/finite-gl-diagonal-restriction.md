---
kind: Maps
alsoIn: [homology]
objects: [finite-gl, finite-abelian]
arrows:
  - {from: finite-abelian, to: finite-gl, role: named}
aliases: ['restrict Quillen classes to diagonal matrices', 'Chern and exterior generators on the finite split torus', 'restriction of BGL(F_q) cohomology to the diagonal subgroup']
related: [finite-gl-mod-ell-ring, finite-abelian-mod-p-cohomology]
names:
  - GL torus restriction
  - torus GL
  - name: nonsplit torus restriction for finite general linear groups
    heading: Nonsplit tori for $\ell\nmid q-1$
  - Quillen classes on diagonal matrices over F_q
  - split torus restriction for finite general linear groups
index:
  - term: diagonal torus
    principal: true
  - elementary symmetric functions
  - Chern class
---
# Restriction to tori

## Scope

Let $G=\mathrm{GL}_d(\mathbb F_q)$ and let $\iota\colon T=(\mathbb F_q^\times)^d\hookrightarrow G$ be the diagonal inclusion. Suppose first that $\ell\mid q-1$.

## Result

Let $\lambda\colon\mathbb F_q^\times\hookrightarrow\mathbb C^\times$ be the restriction of the embedding used for the Brauer lift. Fix a generator $g$ of $\mathbb F_q^\times$ and let
$$x\in H^1(B\mathbb F_q^\times;\mathbb F_\ell),\qquad x(g)=1,\qquad y=c_1(\lambda)\bmod\ell.$$
Write $x_j,y_j$ for their pullbacks along the $j$th projection. Then
$$H^*(BT;\mathbb F_\ell)\cong\begin{cases}
\mathbb F_\ell[y_1,\ldots,y_d]\otimes\Lambda(x_1,\ldots,x_d)&\ell\ne2\text{ or }4\mid q-1,\\
\mathbb F_2[x_1,\ldots,x_d],\quad y_j=x_j^2&\ell=2,\ q\equiv3\pmod4.
\end{cases}$$

For the [Quillen generators](#reference/ordinary-finite-general-linear?at=finite-gl-mod-ell-ring) of degrees $|c_i|=2i$, $|e_i|=2i-1$, restriction is the injection
$$\begin{aligned}
(B\iota)^*\colon H^*(BG;\mathbb F_\ell)&\longrightarrow H^*(BT;\mathbb F_\ell),\\
c_i&\longmapsto \sigma_i(y_1,\ldots,y_d),\\
e_i&\longmapsto \sum_{j=1}^d x_j\,\sigma_{i-1}(y_1,\ldots,\widehat y_j,\ldots,y_d).
\end{aligned}$$ {.primary}
Here $\sigma_i$ is the $i$th elementary symmetric polynomial, with $\sigma_0=1$. The formula for $(B\iota)^*e_i$ specifies the choice of odd generator for $1\le i\le d$.

For odd $\ell$,
$$\operatorname{im}(B\iota)^*=H^*(BT;\mathbb F_\ell)^{\Sigma_d}.$$

## Details

### Example. An invariant outside the image

For $\ell=2$, $d=2$, and $q\equiv1\pmod4$, the invariant $x_1x_2$ lies outside the image. In degree two the image is $\mathbb F_2\{y_1+y_2\}$.

### Nonsplit tori for $\ell\nmid q-1$

Let $\ell\nmid q$ be odd, $r=\operatorname{ord}_\ell(q)>1$, and $m=\lfloor d/r\rfloor$. The inclusion $T=(\mathbb F_{q^r}^\times)^m\hookrightarrow\mathrm{GL}_d(\mathbb F_q)$ is given by the action on
$$\mathbb F_q^d\cong\mathbb F_{q^r}^{\oplus m}\oplus\mathbb F_q^{d-mr}$$
by coordinatewise multiplication on the first summand and trivially on the second.

Choose a generator of $\mathbb F_{q^r}^\times$. In factor $j$ let $x_j$ be the degree-one class taking this generator to $1$, and let $y_j$ be the mod-$\ell$ first Chern class of the Brauer character. Put $Y_j=(-1)^{r-1}y_j^r$. For the odd generators obtained by restriction from $\mathrm{GL}_d(\mathbb F_{q^r})$, the injection is
$$\begin{aligned}
H^*(B\mathrm{GL}_d(\mathbb F_q);\mathbb F_\ell)&\longrightarrow H^*(BT;\mathbb F_\ell)\\
\mathbb F_\ell[c_{jr}\mid1\le j\le m]\otimes\Lambda(e_{jr}\mid1\le j\le m)&
\longrightarrow\mathbb F_\ell[y_1,\ldots,y_m]\otimes\Lambda(x_1,\ldots,x_m)\\
c_{ir}&\longmapsto\sigma_i(Y_1,\ldots,Y_m),\\
e_{ir}&\longmapsto(-1)^{r-1}r\sum_{j=1}^m x_j y_j^{r-1}
\sigma_{i-1}(Y_1,\ldots,\widehat Y_j,\ldots,Y_m).
\end{aligned}$$ {.computation}
Here $1\le i\le m$. The same generator and character determine the split classes over $\mathbb F_{q^r}$.

### Explanation {.explanation}

After extension to $\mathbb F_{q^r}$ the $j$th block splits into the $r$ conjugate characters. Their classes are $q^a y_j$ and $q^a x_j$ for $0\le a<r$. The even generating polynomial for this block is
$$\prod_{a=0}^{r-1}(1+q^a y_j t)=1-(-y_jt)^r.$$
Replacing one degree-two factor by its degree-one counterpart and summing gives $(-1)^{r-1}r x_j y_j^{r-1}$ in index $r$. The restriction is injective by Mitchell’s Theorem 8.6, since the $\ell$-primary subgroup of each multiplicative group detects the cohomology of its extension by the Galois group of order $r$.

### Example. $\mathrm{GL}_3(\mathbb F_2)$ at $\ell=3$

Here $r=2$ and $m=1$. Restriction to $\mathbb F_4^\times$ sends $c_2$ to $-y^2$ and $e_2$ to $xy$.

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — §2, p. 10: character embedding for the Brauer lift. §4, pp. 15–16, the lemma preceding Theorem 4.2, and §8, Theorem 8.6 and Remark 8.7, p. 34: the odd-prime invariant subring and its symmetric generators, with the choice of odd classes immediately before Theorem 8.6. The nonsplit block formulas follow by extending the field. Theorem 8.8 and the paragraph following the theorem, pp. 34–35: both restrictions at $\ell=2$ and why invariance is not sufficient.
