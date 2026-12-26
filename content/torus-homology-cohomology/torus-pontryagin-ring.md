---
kind: Homology
objects:
  - torus
  - sphere
  - hz
aliases:
  - E_*(T^r)
  - H_*(T^n;Z)
  - homology of the torus
  - homology of tori
  - Pontryagin ring of the torus
  - sphere group ring of the circle
  - $E_*(T^r)$ under circle multiplication
related:
  - torus-cup-ring-and-power-maps
  - thh-spherical-laurent
names:
  - Pontryagin ring of a torus
  - multiplication in E_*(T^r)
index:
  - term: Pontryagin product
    principal: true
  - Hopf construction
  - stable splitting
  - Koszul sign
  - primitive elements
title: Pontryagin product and diagonal on a torus
---

# Pontryagin product and diagonal on a torus

## Result

Let $E$ be a homotopy commutative ring spectrum. Orient $S^1$ counterclockwise and let $s\in E_1(S^1)$ be the unique class of augmentation zero mapping to the suspension of $1\in E_0$ in $\widetilde E_1(S^1)$. Write $s_i$ for its image under the $i$th coordinate inclusion in $T^r=(S^1)^r$.

For complex-oriented $E$, as in ordinary homology, the Pontryagin algebra is the exterior algebra

$$
E_*(T^r)\cong\Lambda_{E_*}(s_1,\ldots,s_r),\qquad |s_i|=1.
$$

More generally, let $\eta_E\in E_1$ be the image of the stable Hopf map. The $s_i$ generate $E_*(T^r)$ as a graded commutative $E_*$-algebra with relations

$$
s_i^2=\eta_Es_i,\qquad s_is_j=-s_js_i\quad(i\ne j).
$$ {.primary}

Thus the exterior algebra formula holds whenever $\eta_E=0$, in particular when $2$ is invertible in $E_0$. In all cases the ordered products $s_I=s_{i_1}\cdots s_{i_k}$ for $I=\{i_1<\cdots<i_k\}$ form an $E_*$-basis, with $s_\varnothing=1$. For the diagonal and inversion we have

$$
\Delta_*s_i=s_i\otimes 1+1\otimes s_i,\qquad
\mathrm{inv}_*s_i=-s_i.
$$

## Details

### Explanation {.explanation}

The identity element of the circle splits the collapse map to a point, so $\Sigma^\infty_+S^1\simeq\mathbb S\oplus\Sigma\mathbb S$, with generators $1$ and $s$ in $E$-homology. Smashing $r$ copies of this splitting gives a basis of external products. The product of the coordinate inclusions indexed by $I$ is the inclusion of the corresponding subtorus, so the basis element with $s$ in those factors is precisely the Pontryagin product $s_I$.

The class $s$ is primitive because the reduced diagonal of $S^1$ is null, and inversion takes $s$ to $-s$ because it has degree $-1$. To compute $s^2$ we need the component of circle multiplication from $\Sigma^2\mathbb S$ to $\Sigma\mathbb S$. This is the Hopf construction on circle multiplication, namely $\eta$, so $s^2=\eta_Es$. The same component contributes the quadratic term in the [cohomology coproduct](#reference/torus-cohomology?at=torus-cup-ring-and-power-maps).

Since $2\eta=0$, we have $\eta_E=0$ whenever $2$ is invertible. For complex-oriented $E$ the suspended unit on $\mathbb{CP}^1$ extends over the $4$-cell of $\mathbb{CP}^2$, so its composite with the attaching map $\eta$ is null.

### Example. A torus action

A left action $\alpha\colon T^r\times X\to X$ makes $E_*(X)$ a module over the Pontryagin algebra. Thus the degree-one operators $D_i(y)=\alpha_*(s_i\otimes y)$ satisfy

$$
D_i^2=\eta_E D_i,\qquad D_iD_j=-D_jD_i\quad(i\ne j).
$$

For instance, when $S^1$ acts on itself by translation and $E=\mathbb S$, we have $D(1)=s$ and $D^2(1)=\eta s\ne 0$.

## Sources

- [Hedenlund and Rognes · A multiplicative Tate spectral sequence for compact Lie group actions (2024)](https://arxiv.org/pdf/2008.09095#page=56) — Proposition 3.3, pp. 50–52 of the preprint, gives the circle Hopf algebra. Taking tensor products gives the torus formula.
- [Carlsson, Douglas, and Dundas · Higher topological cyclic homology and the Segal conjecture for tori (2011)](https://arxiv.org/pdf/0803.2745#page=12) — §3.2, Lemma 3.1, for the stable multiplication map. The action example follows from the module structure. Compare Definition 3.3 through Remark 3.5 for the operators associated to $p$-adic tori.
