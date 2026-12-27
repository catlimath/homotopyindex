---
title: 'E_*(CP∞) · Dual basis and tensor product'
display: '$E_*(\mathbb{CP}^n)$ and $E_*(\mathbb{CP}^\infty)$'
kind: Homology
objects: [cp, e-cp]
aliases:
  - 'E_*(CP∞)'
  - 'E_*CP^infty'
  - 'E homology of CP infinity'
  - 'CP infinity homology ring'
  - 'CP infinity Pontryagin product'
  - 'divided powers'
  - 'E_*(CP^n)'
  - 'complex oriented homology of finite complex projective space'
related: [cp-general-cohomology, cp-bu-line, bu-det, bcp-general-homology]
family: {space: cp, theory: general, variance: Homology}
names:
  - E_*(CP^∞)
  - Homology dual basis of CP infinity
  - name: cap product on CP infinity homology
    heading: Diagonal and cap product
  - name: diagonal on CP infinity homology
    heading: Diagonal and cap product
  - name: Pontryagin product on CP infinity homology
    heading: Pontryagin product
  - name: Inclusion of finite complex projective space in CP infinity on E-homology
    heading: The inclusion $\mathbb{CP}^n\to\mathbb{CP}^\infty$
  - name: Divided power product in integral homology of CP infinity
    heading: Example. Integral homology
index:
  - term: Pontryagin product
    principal: true
  - formal group law
  - tensor product of line bundles
  - Kronecker pairing
  - coproduct
  - divided power algebra
---

# $E_*(\mathbb{CP}^n)$ and $E_*(\mathbb{CP}^\infty)$

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. Let $L$ denote the tautological line bundle on $\mathbb{CP}^\infty$ and its restrictions to $\mathbb{CP}^n$, and write $x=c_1^E(L)$ for the orientation. For $n\ge0$,
$$\begin{aligned}
E_*(\mathbb{CP}^\infty)&\cong E_*\{\beta_0,\beta_1,\ldots\},\\
E_*(\mathbb{CP}^n)&\cong E_*\{\beta_0,\ldots,\beta_n\},\qquad |\beta_i|=2i.
\end{aligned}$$ {.primary}
Here $\langle\beta_i,x^j\rangle=\delta_{ij}$. Reduced homology omits $\beta_0$.

## Details

### The inclusion $\mathbb{CP}^n\to\mathbb{CP}^\infty$

With $\beta_i$ dual to $c_1^E(L)^i$ for the tautological line on each space, the inclusion induces
$$\begin{aligned}
\iota_*\colon E_*(\mathbb{CP}^n)&\longrightarrow E_*(\mathbb{CP}^\infty)\\
E_*\{\beta_0,\ldots,\beta_n\}&\longrightarrow E_*\{\beta_0,\beta_1,\ldots\}\\
\beta_i&\longmapsto\beta_i.
\end{aligned}$$ {.computation}

### Diagonal and cap product

For $0\le n\le\infty$, let $\beta_i$ be dual to $x^i$, where $x=c_1^E(L)$ for the tautological line bundle $L$ on $\mathbb{CP}^n$. The diagonal $\Delta\colon\mathbb{CP}^n\to\mathbb{CP}^n\times\mathbb{CP}^n$ induces
$$\begin{aligned}
\Delta_*\colon E_*(\mathbb{CP}^n)&\longrightarrow E_*(\mathbb{CP}^n\times\mathbb{CP}^n)\\
E_*\{\beta_i\mid 0\le i\le n\}&\longrightarrow E_*\{\beta_r\otimes\beta_s\mid 0\le r,s\le n\}\\
\beta_i&\longmapsto\sum_{r+s=i}\beta_r\otimes\beta_s.
\end{aligned}$$ {.computation}
Cap product with $x$ gives $x\frown\beta_i=\beta_{i-1}$, with $\beta_{-1}=0$.

### Pontryagin product

Let $\mu$ classify the tensor product of the two pullbacks of the tautological line $L$ on $\mathbb{CP}^\infty$. For $\beta_i$ dual to $c_1^E(L)^i$, the Pontryagin product is
$$\begin{aligned}
\mu_*\colon E_*(\mathbb{CP}^\infty\times\mathbb{CP}^\infty)&\longrightarrow E_*(\mathbb{CP}^\infty)\\
E_*\{\beta_i\otimes\beta_j\mid i,j\ge0\}&\longrightarrow E_*\{\beta_0,\beta_1,\ldots\}\\
\beta_i\otimes\beta_j&\longmapsto\beta_i\beta_j
=\sum_{r=0}^{i+j}\bigl([s^it^j](s+_E t)^r\bigr)\beta_r.
\end{aligned}$$ {.computation}
Here $[s^it^j]$ extracts a coefficient and $\beta_0=1$. In particular, $\beta_1^2=2\beta_2+a_{11}\beta_1$ for $a_{11}=[st](s+_E t)$.

### Example. Integral homology

The additive formal group law gives $H_*(\mathbb{CP}^\infty;\mathbb Z)$ as the divided power algebra on $\beta_1$, with $\beta_i$ dual to $c_1(L)^i$ and
$$\beta_i\beta_j=\binom{i+j}{i}\beta_{i+j}.$$

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.14(ii)–(v): Kronecker-dual basis, projective stages and products; Corollary 2.18 for the diagonal. Pairing the first factor with $x$ gives the cap product.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §2, Definition 2.1, Lemma 2.2 and Example 2.3: Pontryagin product and divided powers.
