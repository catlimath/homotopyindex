---
kind: Cohomology
objects:
  - bsp
  - bo
  - bu
index:
  - Pontryagin classes
  - Stiefel–Whitney classes
names:
  - Pontryagin classes of symplectic bundles
  - Stiefel Whitney classes of quaternionic vector bundles
  - Chern classes on BSp
title: Ordinary characteristic classes of symplectic bundles
---

# Ordinary Chern, Pontryagin, and Stiefel–Whitney classes

## Result

Write $f(V)=V_{\mathbb C}$ for the complex bundle underlying a quaternionic bundle $V$, and $h(W)=W\otimes_{\mathbb C}\mathbb H$ for the quaternionification of a complex bundle $W$. With $q_i(V)=(-1)^i c_{2i}(V_{\mathbb C})$, the induced maps in integral cohomology are

$$
\begin{aligned}
f\colon B\mathrm{Sp}(n)&\longrightarrow BU(2n)\\
f^*\colon \mathbb Z[c_1,\ldots,c_{2n}]&\longrightarrow\mathbb Z[q_1,\ldots,q_n]\\
c_{2i}&\longmapsto(-1)^i q_i\\
c_{2i-1}&\longmapsto 0,\\[4pt]
h\colon BU(n)&\longrightarrow B\mathrm{Sp}(n)\\
h^*\colon \mathbb Z[q_1,\ldots,q_n]&\longrightarrow \mathbb Z[c_1,\ldots,c_n]\\
q_i&\longmapsto\sum_{a+b=2i}(-1)^{i+a}c_a c_b.
\end{aligned}
$$ {.primary}

Here we take $c_0=1$ and $c_j=0$ for $j>n$ on $BU(n)$. The map $f^*$ is the quotient by $(c_1,c_3,\ldots,c_{2n-1})$, and $h^*$ is injective. The same formulas hold stably without rank bounds. See also the [integral maps in homology](#reference/homology-bsp?at=bsp-integral-maps).

## Details

### Underlying real bundle {.paragraph}

From the total symplectic class of $V$ we obtain the total Pontryagin class of $V_{\mathbb R}$ by squaring and the total Stiefel–Whitney class by reducing modulo $2$. Thus

$$
\begin{aligned}
p_k(V_{\mathbb R})&=\sum_{i+j=k}q_i(V)q_j(V),\qquad q_0=1,\\
w_{4i}(V_{\mathbb R})&=q_i(V)\bmod 2,\qquad
w_j(V_{\mathbb R})=0\quad(4\nmid j).
\end{aligned}
$$

### Explanation {.explanation}

In ordinary cohomology each pair of roots in the [complex-oriented formulas](#reference/cohomology-bsp?at=bsp-bu-cohomology) becomes $x,-x$ and contributes $(1+xT)(1-xT)=1-x^2T^2$ to the total Chern class. This gives the formula for $f^*$. For $h(W)$ the underlying complex bundle is $W\oplus\overline W$. Expanding $(-1)^i c_{2i}(W\oplus\overline W)$ gives the expression for $h^*q_i$ since $c_a(\overline W)=(-1)^a c_a(W)$.

To compute $p_k(V_{\mathbb R})$ we take $(-1)^k c_{2k}$ of the complexification $V_{\mathbb C}\oplus\overline{V_{\mathbb C}}$. Both summands have the same Chern classes, so this time we obtain $\sum_{i+j=k}q_i(V)q_j(V)$. For the Stiefel–Whitney classes we can use $V_{\mathbb C}$ directly, since $w_{2j}(V_{\mathbb R})=c_j(V_{\mathbb C})\bmod 2$ and the odd Stiefel–Whitney classes vanish.

### Example. Classes in degrees four and eight

$$
\begin{aligned}
h^*q_1&=c_1^2-2c_2,&
h^*q_2&=c_2^2-2c_1c_3+2c_4,\\
p_1(V_{\mathbb R})&=2q_1(V),&
p_2(V_{\mathbb R})&=q_1(V)^2+2q_2(V).
\end{aligned}
$$

## Sources

- [Bruner, Catanzaro, and May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=41) — Chapter IV, Theorem 2.1(v)–(vi), pp. 41–43. The real bundle formulas follow by composition with Theorems 3.1(v) and 6.3(v), pp. 46 and 66.
