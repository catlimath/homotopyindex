---
kind: Coefficients
objects:
  - msu
  - mu
aliases:
  - MSU to MU
  - SU to complex bordism
  - SU forgetful map
  - K3 complex bordism class
  - S6 complex bordism class
  - $\mathrm{MSU}\to\mathrm{MU}$ on coefficients
  - MSU to MU · Forgetful map on coefficients
arrows:
  - from: msu
    to: mu
    role: named
names:
  - MSU to MU on coefficients
  - forgetful map from SU bordism to complex bordism
  - Images of K3 and S^6 on forgetting SU structure in complex bordism
index:
  - Chern numbers
  - Hazewinkel generators
  - K3 surface
  - almost complex six-sphere
crossReferenceTitle: Special unitary bordism $\mathrm{MSU}_*$ · Integral image in complex bordism
title: Integral image in complex bordism
---

# Integral image in complex bordism

## Result

Let $f\colon MSU_*\to MU_*$ forget the determinant trivialization. Write $W_d\subset MU_d$ for the subgroup on which all Chern numbers containing $c_1^2$ vanish. For $[M]\in W_d$, the class $\partial[M]\in W_{d-2}$ is represented by the zero locus of a transverse section of the determinant line of the stable tangent bundle of $M$, with its induced stable complex structure. Then

$$
\begin{gathered}
\ker f=(\eta),\\
f(MSU_d)=
\begin{cases}
\partial W_{d+2} & d\equiv4\pmod 8,\\
\ker(\partial|_{W_d}) & \text{otherwise}.
\end{cases}
\end{gathered}
$$ {.primary}

A class in $MU_d$ is a cycle in $W_d$ precisely when all its Chern numbers containing $c_1$ vanish. In degree $8k+4$ only the boundaries lift to $MSU_d$. They have index $2^{p(k)}$ in the cycles, where $p(k)$ counts partitions of $k$.

## Details

### Computing cycles and boundaries {.paragraph}

With Stong’s product $*$, the coefficients of $c_1$-spherical bordism form the polynomial ring

$$
(W_*,*)=\mathbb Z[x_1,x_3,x_4,\ldots],
\qquad |x_i|=2i.
$$

The Stong product agrees with the product in $MU_*$ whenever either factor is a cycle. The differential $\partial$ satisfies $\partial^2=0$, and we can choose generators with $x_1=[\mathbb{CP}^1]$ so that

$$
\begin{aligned}
\partial x_1&=2,\\
\partial x_{2i}&=x_{2i-1} \quad(i\ge 2),\\
\partial x_{2i-1}&=0 \quad(i\ge 2).
\end{aligned}
$$

Writing the Stong product by juxtaposition, we have

$$
\partial(ab)=(\partial a)b+a\partial b-x_1(\partial a)(\partial b).
$$

### Products with torsion {.paragraph}

For $a\in MSU_{8k}$, the product $\eta a$ vanishes precisely when $f(a)$ is a boundary. More generally, there is an isomorphism

$$
\begin{aligned}
H_{8k}(W_*,\partial)&\xrightarrow{\ \cong\ }MSU_{8k+1},\\
[f(a)]&\longmapsto\eta a.
\end{aligned}
$$

Since [all torsion classes are multiples of $\eta$](#reference/special-unitary-bordism?at=msu-low-coefficients), we can use this isomorphism to compute products with a torsion factor. For arbitrary lifts of two classes in the torsion-free quotient, their images under $f$ determine the product only modulo torsion.

### Explanation {.explanation}

The spectrum $W$ is the cofiber of $\eta\colon\Sigma MSU\to MSU$. In the convention of Chernykh and Panov, the connecting homomorphism $W_d\to MSU_{d-2}$ followed by $f$ gives $-\partial$. In degree $8k$, the forgetful map identifies $MSU_{8k}$ with the cycles. Under this identification the boundaries correspond by exactness to the kernel of multiplication by $\eta$.

In degree $8k+4$ the quotient of the cycles by the image of $f$ is the homology group $H_{8k+4}(W_*,\partial)$, which Conner and Floyd computed to be $(\mathbb Z/2)^{p(k)}$.

### Example. The square of a K3 surface

The cycle $K=x_1*x_1$ generates $W_4$ and has class

$$
K=9[\mathbb{CP}^1]^2-8[\mathbb{CP}^2]
$$

in $MU_4$. With Stong powers, $W_6=\mathbb Z\{x_1^3,x_3\}$ and

$$
\partial(x_1^3)=2K,\qquad \partial x_3=0.
$$

Thus exactly the even multiples of $K$ lift to $MSU_4$, and $f([\mathrm{K3}])=2K$. In degree eight $K^2$ itself lifts to a primitive class $w_4$. Since $f$ is injective in this degree,

$$
[\mathrm{K3}]^2=4w_4\quad\text{in }MSU_8.
$$

Thus even modulo torsion $MSU_*$ cannot be a polynomial ring over $\mathbb Z$.

## Sources

- [Chernykh, Limonchenko, and Panov · SU-bordism: structure results and geometric representatives (2019)](https://arxiv.org/pdf/1903.07178) — (0.1), Theorems 5.8, 5.10–5.11, and 6.3, the remark preceding Lemma 6.5, Proposition 6.8, Theorem 6.10, equation (6.5), and pp. 32–33.
- [Chernykh and Panov · SU-linear operations in complex cobordism and the $c_1$-spherical bordism theory (2023)](https://arxiv.org/pdf/2106.11876) — Propositions 2.1–2.2 and 2.5.
- [Zolotarev · The geometric diagonal of the special linear algebraic cobordism (2026)](https://arxiv.org/pdf/2409.16962) — Appendix B, Proposition B.9 and Remark B.11. The index and the displayed identification in degree $8k+1$ follow by taking homology and exactness, respectively.
