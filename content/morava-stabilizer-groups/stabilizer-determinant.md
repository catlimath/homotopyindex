---
kind: Group actions
objects:
  - morava-stabilizer
  - en
index:
  - reduced norm
names:
  - Determinant of the Morava stabilizer group
  - Reduced norm on the Honda endomorphism ring
  - G_n^1
title: The determinant and $\mathbb G_n^1$
---

# The determinant and $\mathbb G_n^1$

## Result

Regard the [Honda endomorphism ring](#reference/morava-stabilizer-groups?at=honda-stabilizer-units) as a left module over $W=W(\mathbb F_{p^n})$. For $g\in\mathbb S_n$, the reduced norm of $g$ is the determinant of the $W$-linear map $R_g(x)=xg$. We extend it to $\mathbb G_n$ by taking it to be trivial on the Galois factor.

$$
\begin{aligned}
\det:\mathbb G_n&\longrightarrow \mathbb Z_p^\times,\\
(g,\sigma^j)&\longmapsto \det_W(R_g),\\[3pt]
\mathbb G_n^1&=\ker\!\left(\mathbb G_n\xrightarrow{\det}
\mathbb Z_p^\times\longrightarrow \mathbb Z_p^\times/\mu\right),\\
\mathbb S_n^1&=\mathbb G_n^1\cap\mathbb S_n .
\end{aligned}
$$ {.primary}

Thus $g$ belongs to $\mathbb G_n^1$ precisely when $\det(g)$ has finite order. The torsion subgroup $\mu$ of $\mathbb Z_p^\times$ has order $p-1$ for odd $p$ and is $\{\pm1\}$ at $p=2$, so requiring $\det(g)=1$ would give a smaller subgroup.

## Details

### The matrix and its reduction {.paragraph}

Write $g=\sum_{r=0}^{n-1}b_rS^r$ with $b_r\in W$. In the basis $1,S,\ldots,S^{n-1}$, column $j$ of the matrix of $R_g$ consists of the coefficients of
$$
S^j g=\sum_{r=0}^{n-1}\sigma^j(b_r)S^{j+r},\qquad 0\le j<n,
$$
where we replace $S^n$ by $p$. For a Witt unit $w\in W^\times$ this matrix is diagonal, so $\det(w)=\prod_{j=0}^{n-1}\sigma^j(w)$. In particular $\det(z)=z^n$ for $z\in\mathbb Z_p^\times$. More generally, for any $g\in\mathbb S_n$ we have
$$
\det(g)\bmod p
=N_{\mathbb F_{p^n}/\mathbb F_p}(g'(0))
=g'(0)^{(p^n-1)/(p-1)}.
$$

### Explanation {.explanation}

Although $R_{gh}=R_h\circ R_g$, taking determinants gives a homomorphism since the values commute. After inverting $p$ we have $\sigma(g)=SgS^{-1}$, so the matrices of $R_{\sigma(g)}$ and $R_g$ are conjugate. Thus $\det_W(R_g)$ is fixed by $\sigma$ and lies in $\mathbb Z_p^\times$.

Modulo $p$ the terms with $j+r\ge n$ vanish, leaving a lower triangular matrix with diagonal entries $\sigma^j(b_0)\bmod p$. Their product is the field norm of $b_0\bmod p=g'(0)$.

### The $\mathbb Z_p$-quotient {.paragraph}

Identifying $\mathbb Z_p^\times/\mu$ with the additive group $\mathbb Z_p$ gives the reduced determinant $\zeta_n$ and a split extension
$$
1\longrightarrow\mathbb G_n^1\longrightarrow\mathbb G_n
\xrightarrow{\ \zeta_n\ }\mathbb Z_p\longrightarrow 0 .
$$
The center $Z(\mathbb G_n)=Z(\mathbb S_n)=\mathbb Z_p^\times$ maps under $\zeta_n$ onto $n\mathbb Z_p$, since $\det(z)=z^n$ on central units. Thus a central splitting exists exactly when $p\nmid n$, in which case $\mathbb G_n\cong\mathbb G_n^1\times\mathbb Z_p$.

One also encounters the convention $\det^\pm$, which sends Frobenius to $(-1)^{n-1}$. Since this sign belongs to $\mu$, both conventions give the same $\mathbb G_n^1$.

### Explanation {.explanation}

In $D_n^\times/\langle p\rangle$ a central class has a representative commuting with every unit of $\mathcal O_n$. Indeed its commutators with units belong to $\langle p\rangle$ and have valuation zero, so they are trivial. The units span $D_n$ over $\mathbb Q_p$, since every nonunit $x\in\mathcal O_n$ is $(1+x)-1$. Thus the representative is scalar, and modulo $\langle p\rangle$ it has a unique representative in $\mathbb Z_p^\times$. The same spanning argument gives the center of $\mathbb S_n$.

The Witt norm maps $1+pW$ onto $1+p\mathbb Z_p$, since on each successive quotient it induces the surjective residue-field trace. On Teichmüller units it induces the surjective field norm. To split $\zeta_n$, lift a topological generator of $\mathbb Z_p^\times/\mu$ to $1+pW$ and take its $p$-adic powers. When $p\nmid n$, the $n$th power map is invertible on the torsion-free factor of $\mathbb Z_p^\times$, so the lift can be central.

### Example. The strict subgroup and $\mathbb S_2^1$

For $g=a+bS\in\mathbb S_2$ with $a,b\in W(\mathbb F_{p^2})$,
$$
R_g=\begin{pmatrix}a&p\sigma(b)\\b&\sigma(a)\end{pmatrix},
\qquad \det(g)=a\sigma(a)-pb\sigma(b).
$$
At odd $p$, $1+S$ is [strict](#reference/morava-stabilizer-groups?at=honda-stabilizer-filtration), but its determinant $1-p$ has infinite order, so $1+S\notin\mathbb S_2^1$. Conversely, a nonidentity Teichmüller unit belongs to $\mathbb S_2^1$ because it has finite order, but its linear coefficient differs from $1$.

## Sources

- [Goerss–Hopkins · Comparing dualities in the $K(n)$-local category (2020)](https://arxiv.org/pdf/2011.02011) — Remark 1.8 for the center, Remark 3.1 and (3.2) for the determinant
- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004) — Definition 3.16 and (3.17)–(3.19)
- [Westerland · A higher chromatic analogue of the image of $J$ (2015)](https://arxiv.org/pdf/1210.2472) — §2.2, p. 7, for the sign convention at odd $p$. The same convention works at $p=2$ since $((-1)^{n-1})^n=1$
- [Beaudry–Bobkova–Henn · The duality resolution at $n=p=2$ (2025)](https://arxiv.org/pdf/2502.03141) — Definition 2.13 and Remark 2.14
