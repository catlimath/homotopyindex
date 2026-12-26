---
kind: Cohomology
objects: [finite-abelian, real-projective, bcp, ko-periodic, ku-periodic]
aliases:
  - 'Real $K$-cohomology of $B(C_2)^r$ and $\mathbb{RP}^\infty$'
  - 'KO^*(RP^∞)'
  - 'real K-theory of infinite real projective space'
  - 'KO^*(B(C_2)^r)'
  - 'periodic real K-cohomology of the Klein four group'
  - 'real K-theory of BO(1)'
related: [ko-bg-finite-completion, ko-homology-elementary-two, ku-b-finite-abelian, real-projective-ko-groups, ku-ko-coefficients]
names:
  - KO-cohomology of elementary abelian 2-groups
  - Real K-theory of RP infinity
  - name: matrix pullback of real sign lines on KO^0 of elementary abelian 2-groups
    heading: Pullback of sign lines
  - name: realification and complexification on K cohomology of elementary abelian 2-groups
    heading: Complexification and realification
index:
  - sign representation
  - augmentation ideal
  - realification
  - complexification
---

# $\mathrm{KO}$-cohomology of $B(C_2)^r$ and $\mathbb{RP}^\infty$

## Scope

Let $\lambda_i$ be the real line bundle on $B(C_2)^r$ associated to the $i$th sign character. Write $y_i=[\lambda_i]-1$ and $y_S=\prod_{i\in S}y_i$ for $S\subseteq\{1,\ldots,r\}$.

## Result

$$\begin{aligned}
\mathrm{KO}^0(B(C_2)^r)&\cong\mathbb Z\oplus\!\!\bigoplus_{\varnothing\ne S\subseteq\{1,\ldots,r\}}\mathbb Z_2\,y_S,\qquad y_i^2=-2y_i,\\
\mathrm{KO}^*(B(C_2)^r)&\cong\mathrm{KO}^0(B(C_2)^r)\otimes_{\mathbb Z}\mathrm{KO}_*.
\end{aligned}$$ {.primary}

$$\mathrm{KO}^j(B(C_2)^r)\cong\begin{cases}
\mathbb Z\oplus\mathbb Z_2^{2^r-1}& j\equiv0,4\pmod8,\\
(\mathbb Z/2)^{2^r}&j\equiv6,7\pmod8,\\
0&\text{otherwise}.
\end{cases}$$

## Details

### Explanation {.explanation}

Every irreducible real representation of $(C_2)^r$ is a sign character of real type. Thus the equivariant coefficient ring is $\mathrm{RO}((C_2)^r)\otimes_{\mathbb Z}\mathrm{KO}_*$. The square-free monomials $y_S$ give an integral basis of the representation ring. Since $y_i^2=-2y_i$, the augmentation ideal $I=(y_1,\ldots,y_r)$ satisfies
$$I^n=\bigoplus_{S\ne\varnothing}2^{\max(0,n-|S|)}\mathbb Z\,y_S\qquad\text{for }n\ge1.$$
Completing at $I$ therefore completes each nonconstant coefficient at $p=2$.

### Example. Real projective space

For $BC_2=\mathbb{RP}^\infty$ the degree-zero ring is $\mathbb Z\oplus\mathbb Z_2 y$ with $y^2=-2y$. Let $\alpha$ generate $\mathrm{KO}_4$. Restriction to $\mathbb{RP}^4$ sends $y$ to a class of exact order $8$, and $\alpha y$ to one of order $2$. The [finite-skeleton table](#reference/lens-projective-cohomology?at=real-projective-ko-groups) gives both orders for every dimension.

### Pullback of sign lines

Let $f\colon(C_2)^s\to(C_2)^r$ have matrix $(a_{ij})$ over $\mathbb F_2$. Write $y_i$ and $z_j$ for the reduced sign lines on $B(C_2)^r$ and $B(C_2)^s$, respectively. Then

$$\begin{aligned}
(Bf)^*\colon\mathrm{KO}^0(B(C_2)^r)&\longrightarrow\mathrm{KO}^0(B(C_2)^s)\\
\mathbb Z[[y_1,\ldots,y_r]]/(y_i^2+2y_i)_i&\longrightarrow\mathbb Z[[z_1,\ldots,z_s]]/(z_j^2+2z_j)_j\\
y_i&\longmapsto \prod_{j:\,a_{ij}=1}(1+z_j)-1.
\end{aligned}$$ {.computation}

### Example. Multiplication

For $\mu\colon C_2\times C_2\to C_2$ given by multiplication, $(B\mu)^*y=z_1+z_2+z_1z_2$.

### Complexification and realification

Let $\lambda_i$ denote the real sign line on $B(C_2)^r$ corresponding to the $i$th projection. Complexification induces an isomorphism

$$\begin{aligned}
c\colon\mathrm{KO}^0(B(C_2)^r)&\xrightarrow{\sim}\mathrm{KU}^0(B(C_2)^r)\\
[\lambda_i]-1&\longmapsto[\lambda_i\otimes_{\mathbb R}\mathbb C]-1.
\end{aligned}$$ {.computation}

Let $v\in\mathrm{KU}_2$ be the Bott class and $\eta,\alpha,\beta$ the [coefficient classes](#reference/periodic-topological-k-theory?at=ku-ko-coefficients) in $\mathrm{KO}_1,\mathrm{KO}_4,\mathrm{KO}_8$. With the degree-zero rings identified by $c$, the graded maps are

$$\begin{aligned}
c\colon\mathrm{KO}^*(B(C_2)^r)&\longrightarrow\mathrm{KU}^*(B(C_2)^r)\\
\mathrm{KO}^0(B(C_2)^r)\otimes_{\mathbb Z}\mathrm{KO}_*&\longrightarrow\mathrm{KU}^0(B(C_2)^r)[v^{\pm1}]\\
\eta&\longmapsto0,\quad\alpha\longmapsto2v^2,\quad\beta\longmapsto v^4.
\end{aligned}$$ {.computation}

For $a\in\mathrm{KU}^0(B(C_2)^r)$ and $k\in\mathbb Z$,

$$\begin{aligned}
\operatorname{real}\colon\mathrm{KU}^*(B(C_2)^r)&\longrightarrow\mathrm{KO}^*(B(C_2)^r)\\
\mathrm{KU}^0(B(C_2)^r)[v^{\pm1}]&\longrightarrow\mathrm{KO}^0(B(C_2)^r)\otimes_{\mathbb Z}\mathrm{KO}_*\\
av^{4k}&\longmapsto 2a\beta^k,\\
av^{4k+1}&\longmapsto a\eta^2\beta^k,\\
av^{4k+2}&\longmapsto a\alpha\beta^k,\\
av^{4k+3}&\longmapsto 0.
\end{aligned}$$ {.computation}

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — §6, p. 13, for the real representation ring with trivial involution; Theorem 7.1 and Remark (i), p. 14, for graded augmentation completion; §8 and Proposition 8.1, p. 15, for the real-type summands.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Lemma 4.5 and Remark 4.6, p. 12, for the coefficient ring and both coefficient maps, here written in cohomological degrees.
- [Fujii · $K_O$-groups of projective spaces (1967)](https://doi.org/10.18910/6753) — Theorem 1(1–2), pp. 141–142, and §2(iv), pp. 143–144, for the generators and their orders on the finite skeleta.
