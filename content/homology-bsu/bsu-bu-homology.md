---
title: 'BSU → BU · Pushforward in E-homology'
display: 'The inclusion $BSU\to BU$'
kind: Homology
objects: [bsu, bu, e-bsu, e-bu]
aliases:
  - 'BSU->BU'
  - 'inclusion of BSU into BU'
  - 'BSU to BU homology'
  - 'BSU -> BU homology'
  - 'E_*(BSU)->E_*(BU)'
  - 'inclusion BSU BU pushforward'
  - 'iota_*'
  - 'map on b_ij'
  - 'map on z_ij'
  - 'image of d_2'
related: [bu-det, bu-general-homology, bsu-homology, bsu-bu-cohomology, bsu-bu-homology-image]
arrows:
  - {from: bsu, to: bu, role: named}
  - {from: e-bsu, to: e-bu, role: named}
names:
  - name: Degree four kernel of the determinant on integral BU homology
    heading: Example. The image in integral degree four
  - name: integral homology indecomposables BSU to BU
    heading: Indecomposables in integral homology
  - name: determinant cap product on BU homology
    heading: The image in complex-oriented homology
  - BSU generator images in BU
  - Inclusion BSU to BU on homology
  - name: Image of H_4(BSU; Z) in H_4(BU; Z)
    heading: Example. The image in integral degree four
index:
  - symmetric 2-cocycle
  - formal group law
  - determinant line bundle
crossReferenceTitle: 'The inclusion $BSU\to BU$ on homology'
---

# The inclusion $BSU\to BU$

## Result

For complex-oriented $E$, let $\beta_i$ be dual to $c_1^E(L)^i$. Write $b_i$ and $b_{i,j}$ for the images of $\beta_i$ and $\beta_i\otimes\beta_j$ under the maps classifying $L-1$ and $(L_1-1)(L_2-1)$, respectively. Here $L_1,L_2$ are pulled back from the two projective factors. Let $J$ be the ideal of [cocycle relations](#reference/homology-bsu?at=bsu-cocycle). With $B(x)=1+\sum_{i\ge1}b_ix^i$, the inclusion induces the injection
$$\begin{aligned}
\iota_*\colon E_*(BSU)&\hookrightarrow E_*(BU)\\
E_*[b_{i,j}\mid i,j\ge1]/J&\longrightarrow E_*[b_1,b_2,\ldots]\\
b_{i,j}&\longmapsto [x^iy^j]\frac{B(x+_E y)}{B(x)B(y)}.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The [splitting of the determinant](#reference/homology-bu?at=bsu-bu-homology-image) gives injectivity. In the identity
$$(L_1-1)(L_2-1)=(L_1\otimes L_2-1)-(L_1-1)-(L_2-1),$$
the first term contributes $B(x+_E y)$. The [series for $1-L$](#reference/homology-bu?at=bu-coproduct) is $B(x)^{-1}$, so the last two terms contribute $B(x)^{-1}B(y)^{-1}$.

### Example. The image in integral degree four

The coefficient of $xy$ gives $\iota_*d_2=2b_2+a_{11}b_1-b_1^2$ for $d_2=b_{1,1}$ and $a_{11}=[xy](x+_E y)$. In integral homology $a_{11}=0$, so
$$\iota_*H_4(BSU;\mathbb Z)=\mathbb Z\{2b_2-b_1^2\}
=\{m b_2+n b_1^2\mid m+2n=0\}.$$

### Indecomposables in integral homology

For $X=BSU$ or $BU$, let $I_X=H_{>0}(X;\mathbb Z)$ and $QH_*(X;\mathbb Z)=I_X/I_X^2$ for the Whitney sum product. Let $d_k$ be the [polynomial generators of $H_*(BSU;\mathbb Z)$](#reference/homology-bsu?at=bsu-polynomial-generators) with the positive gcd convention and $b_k\in H_{2k}(BU;\mathbb Z)$ the classes from $L-1$. For $k\ge2$, the inclusion induces
$$\begin{aligned}
Q\iota_*\colon QH_*(BSU;\mathbb Z)&\longrightarrow QH_*(BU;\mathbb Z)\\
\mathbb Z\{[d_2],[d_3],\ldots\}&\longrightarrow\mathbb Z\{[b_1],[b_2],\ldots\}\\
[d_k]&\longmapsto\begin{cases}
p[b_k]&k=p^r\text{ for a prime }p,\ r\ge1,\\
[b_k]&\text{otherwise}.
\end{cases}
\end{aligned}$$ {.computation}

### Explanation {.explanation}

For the additive formal group law, the coefficient of $x^iy^{k-i}$ in $B(x+y)/(B(x)B(y))$ is $\binom{k}{i}b_k$ modulo products of positive-degree classes for $0<i<k$. The defining linear combination for $d_k$ gives the gcd of these binomial coefficients.

### The image in complex-oriented homology

Let $E$ be complex oriented. For the inclusion $\iota\colon BSU\to BU$,
$$\operatorname{im}\bigl(E_q(BSU)\xrightarrow{\iota_*} E_q(BU)\bigr)=
\ker\bigl(E_q(BU)\xrightarrow{c_1^E(\det)\,\cap\,-}E_{q-2}(BU)\bigr).$$ {.computation}
For arbitrary unital ring spectra see the [determinant coaction](#reference/homology-bu?at=bsu-bu-homology-image).

### Explanation {.explanation}

The unit circle bundle of the determinant line over $BU$ has total space equivalent to $BSU$. Exactness of its homology Gysin sequence gives the formula.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — Theorem 1.1: polynomial generators. Proposition 3.4, proof, and preceding paragraph: pushforward and reciprocal-series convention. Corollary 3.5 in positive degrees for integral homology, with $b_k$ here denoted by $b^\prime_k$ there.
- [Bruner–Catanzaro–May · Characteristic Classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, Theorem 1.1 and Corollary 1.9: the integral restriction whose graded dual is the homology inclusion.
- [Bruner–Catanzaro–May · Characteristic classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, §1, pp. 35–36: the determinant fibration. Chapter V, §4: the generalized homology Thom isomorphism.
