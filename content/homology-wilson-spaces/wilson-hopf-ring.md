---
kind: Homology
objects:
  - wilson-spaces
  - bp-truncated
names:
  - Wilson space Hopf ring
  - Hopf ring relations for truncated BP spaces
title: Hopf ring generators and relations
---

# Hopf ring generators and relations

## Result

For $F=\mathrm{MU}$ or $\mathrm{BP}$ write $\underline F_d=\Omega^\infty\Sigma^d F$ for $d$ even. Let $E$ be a complex-oriented, homotopy commutative ring spectrum, $p$-local when $F=\mathrm{BP}$. In the Hopf ring formed by the $E_*(\underline F_d)$ we have both the Pontryagin product $*$ within each space and the product $\circ$ induced by spectrum multiplication $\underline F_d\wedge\underline F_e\to\underline F_{d+e}$.

Let $\beta_j\in E_{2j}(\mathbb{CP}^\infty)$ be dual to the $j$th power of the chosen orientation $x_E$. Along with the point classes $[a]$ for $a\in\pi_*F$, the images of the $\beta_j$ under the standard orientation $x_F\colon\mathbb{CP}^\infty\to\underline F_2$ generate the Hopf ring. Write
$$
b_j=(x_F)_*(\beta_j)\in E_{2j}(\underline F_2),
\qquad
\Delta b_j=\sum_{i=0}^j b_i\otimes b_{j-i}.
$$

Since $x_F$ restricts to the unit on $S^2$, the bottom class of $\underline F_{2k}$ is $b_1^{\circ k}$ for $k>0$. In the notation $b_{(r)}=b_{p^r}$ this is $b_{(0)}^{\circ k}$.

For $b(s)=\sum_{j\ge0}b_js^j$ with $b_0=[0]_2$, all relations over the point classes follow from the Hopf ring axioms and the coefficients of the Ravenel–Wilson identity
$$
b(s+_E t)=b(s)+_{[F]}b(t).
$$ {.primary}

On the left, $+_E$ is the formal group law of $E$. On the right, evaluate the formal group law of $F$ using $*$ for addition, $\circ$ for multiplication, and the point class $[a]$ for each coefficient $a$.

## Details

### Point classes {.paragraph}

A coefficient $a\in\pi_m F$ indexes a component of $\underline F_{-m}$, and $[a]\in E_0(\underline F_{-m})$ is the group-like class of a point in this component. Thus $[a]*[c]=[a+c]$ for $a,c$ of the same degree and $[a]\circ[c]=[ac]$. The units for $*$ in $\underline F_d$ and for $\circ$ are $[0]_d$ and $[1]$, respectively.

### Truncation {.paragraph}

For $W_{h,2k}=\Omega^\infty\Sigma^{2k}\mathrm{BP}\langle h\rangle$, impose the relations
$$
[v_i]=[0]_{-2(p^i-1)}\qquad(i>h)
$$
on the entire $\mathrm{BP}$ Hopf ring, where the $v_i$ are the Hazewinkel generators. These relations concern point classes and leave $E_*$ unchanged. For $1\le k\le 1+p+\cdots+p^h$ the part of this quotient with space index $2k$ is $E_*(W_{h,2k})$. The image of $b_1^{\circ k}$ is the [bottom class](#reference/homology-wilson-spaces?at=wilson-bottom) of $W_{h,2k}$.

### Example. A spherical class in degree four

Let $a_{11}\in\pi_2\mathrm{MU}$ be the coefficient of $st$ in $s+_{\mathrm{MU}}t$. In integral homology with $F=\mathrm{MU}$, comparing coefficients of $st$ in the Ravenel–Wilson identity gives
$$
2b_2=b_1*b_1+[a_{11}]\circ b_1\circ b_1
\quad\text{in }H_4(\underline{\mathrm{MU}}_2;\mathbb Z).
$$
Since $b_1$ comes from the bottom cell, the last term is the Hurewicz image of $a_{11}$ viewed as an element of $\pi_4(\underline{\mathrm{MU}}_2)$. Modulo Pontryagin decomposables this image is therefore $2b_2$.

## Sources

- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://math.jhu.edu/~wsw/papers2/math/13-hopfring-R4W-1977.pdf#page=16) — Definition 3.7, Theorem 3.8, and Corollary 4.7. The example takes a coefficient of Theorem 3.8.
- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava K-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf#page=37) — Lemma 8.2.1 and the preceding paragraph, pp. 183–184.
- [Chatham, Hahn, and Yuan · Wilson spaces, Snaith constructions, and elliptic orientations (2024)](https://arxiv.org/pdf/1910.04616v2#page=38) — §8.2, especially Definition 8.10 and Remark 8.12.
