---
kind: Cohomology
objects: [finite-gl]
aliases: ['H^*(BGL_d(F_q); F_ell)', 'cohomology of GL over a finite field', 'mod 2 cohomology of finite general linear groups', 'Quillen exterior generators GL']
related: [finite-gl-diagonal-restriction, en-finite-gl-cohomology]
names:
  - H^*(BGL_d(F_q);F_ell) away from the field characteristic
  - Quillen's mod ell cohomology ring of GL_d(F_q)
index:
  - Brauer lift
  - exterior algebra
  - Poincaré series
---
# The cup product ring of $B\mathrm{GL}_d(\mathbb F_q)$ away from the field characteristic

## Scope

Let $q$ be a prime power, $G_d=\mathrm{GL}_d(\mathbb F_q)$ for $d\ge1$, and $\ell$ a prime with $\ell\nmid q$. Write $r=\operatorname{ord}_\ell(q)$ and $m=\lfloor d/r\rfloor$.

## Result

Let $c_i$ be the mod-$\ell$ Chern classes of the Brauer lift of the standard representation, and let $e_i$ be the odd generators specified by [restriction to tori](#reference/ordinary-finite-general-linear?at=finite-gl-diagonal-restriction) (Mitchell’s $d_i$).

If $\ell$ is odd, or if $\ell=2$ and $q\equiv1\pmod4$, then
$$\begin{aligned}
H^*(BG_d;\mathbb F_\ell)&\cong\mathbb F_\ell[c_r,c_{2r},\ldots,c_{mr}]\otimes\Lambda(e_r,e_{2r},\ldots,e_{mr}),\\
|c_{jr}|&=2jr,\qquad |e_{jr}|=2jr-1\quad (1\le j\le m).
\end{aligned}$$ {.primary}

If $\ell=2$ and $q\equiv3\pmod4$, let $c_0=1$ and $c_j=0$ for $j>d$. Then
$$\begin{aligned}
H^*(BG_d;\mathbb F_2)&\cong\mathbb F_2[c_1,\ldots,c_d,e_1,\ldots,e_d]/I,\\
I&=\left(e_i^2-\sum_{a=0}^{i-1}c_a c_{2i-1-a}\ \middle|\ 1\le i\le d\right),\\
|c_i|&=2i,\qquad |e_i|=2i-1.
\end{aligned}$$ {.computation}

In both cases an $\mathbb F_\ell$-basis is
$$\left\{\prod_{j=1}^m c_{jr}^{a_j}e_{jr}^{\epsilon_j}\ \middle|\ a_j\geq0,\quad\epsilon_j\in\{0,1\}\right\}.$$
The Poincaré series is
$$\sum_{k\ge0}\dim_{\mathbb F_\ell}H^k(BG_d;\mathbb F_\ell)\,t^k=\prod_{j=1}^m\frac{1+t^{2jr-1}}{1-t^{2jr}}.$$

## Details

### Examples

- For $\ell=3$ and $q=2$, the order is $r=2$, so $H^*(B\mathrm{GL}_3(\mathbb F_2);\mathbb F_3)\cong\mathbb F_3[c_2]\otimes\Lambda(e_2)$.
- For $\ell=2$, $q=3$, and $d=2$, the relations are $e_1^2=c_1$ and $e_2^2=c_1c_2$.

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — §2 after Theorem 2.3, pp. 10–11: the Brauer lifts of the standard representations. §8, Theorems 8.1, 8.6 and 8.8, pp. 32–35: the stable classes, restriction to finite rank, generators and square relations. The surjectivity and the classes killed on restriction are in the proof of Theorem 8.6.
- [Tezuka–Yagita · The etale cohomology of the general linear group over a finite field and the Deligne and Lusztig variety (preprint, 2011)](https://arxiv.org/abs/1104.1487) — Theorem 1.1, Eq. (1.1), quoting Quillen: generator indices and degrees. The square relations in characteristic two above use Mitchell’s separate cases.
