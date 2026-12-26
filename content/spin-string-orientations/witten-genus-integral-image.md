---
kind: Orientation
objects:
  - mstring
  - tmf-connective
aliases:
  - Witten genus image
  - integral modular forms from string bordism
  - MString to tmf
  - Witten genus in all weights
  - sigma orientation
  - The integral image of the Witten genus
  - The integral image of the Witten genus MString → MF_*
  - The Witten genus of string $24$-manifolds
  - The image of string bordism under the Witten genus in weight $12$
  - pi_24(MString)
arrows:
  - from: mstring
    to: tmf-connective
    role: named
names:
  - Witten genus
  - image of string bordism in integral modular forms
  - which modular forms are Witten genera
  - name: Witten genus in weight 12
    heading: Example. Dimension $24$
index:
  - term: Witten genus
    principal: true
  - integral modular forms
  - modular discriminant
  - Eisenstein series
  - string orientation
  - string bordism
title: The Witten genus of string manifolds
---

# The Witten genus of string manifolds

## Result

Let $E_4$ and $E_6$ be the Eisenstein series with constant term $1$, and write $\Delta=(E_4^3-E_6^2)/1728$. The image of the Witten genus $\phi_W\colon\Omega_{2*}^{\mathrm{String}}\to\mathrm{MF}_*$ is

$$
\begin{aligned}
\operatorname{im}\phi_W
 &=\bigoplus_{\substack{i,k\ge0\\j=0,1}}
 \mathbb Z\bigl\{a_{i,j,k}E_4^i E_6^j\Delta^k\bigr\},\\
a_{i,j,k}
 &=\begin{cases}
 1 & i>0,\ j=0,\\
 2 & j=1,\\
 24/\gcd(24,k) & i=j=0.
 \end{cases}
\end{aligned}
$$ {.primary}

The generator $a_{i,j,k}E_4^iE_6^j\Delta^k$ has weight $4i+6j+12k$ and occurs in dimension $8i+12j+24k$. In particular, $\frac{24}{\gcd(24,k)}\Delta^k$ is the least positive multiple of $\Delta^k$ realized by a string manifold.

## Details

### Explanation {.explanation}

Since the Ando–Hopkins–Rezk orientation is surjective on homotopy groups, the image of the Witten genus is precisely the image of the edge homomorphism $\mathrm{tmf}_{2*}\to\mathrm{MF}_*$ computed by Hopkins and Mahowald.

### Characteristic series {.paragraph}

For a closed string manifold $M$ of even dimension, let $\pm x_i$ be the roots of $TM\otimes\mathbb C$. The $q$-expansion is

$$
\begin{aligned}
\phi_W(M)(q)&=\left\langle\prod_i Q_W(x_i,q),[M]\right\rangle,\\
Q_W(x,q)&=\frac{x/2}{\sinh(x/2)}
\prod_{n\ge1}\frac{(1-q^n)^2}{(1-e^xq^n)(1-e^{-x}q^n)}.
\end{aligned}
$$

The constant term is $\widehat A(M)$. For the coefficient of $q$ only the factor with $n=1$ contributes, giving $\widehat A(M,TM\otimes\mathbb C)-(\dim M)\widehat A(M)$, where $\widehat A(M,V)$ denotes the index of the Dirac operator twisted by $V$.

### Example. Dimension $24$

In weight $12$ the image is $\mathbb Z\{E_4^3,24\Delta\}$. Comparing the first two coefficients of the genus with those of $E_4^3=1+720q+\cdots$ and $\Delta=q+\cdots$ gives

$$
\phi_W(M)=\widehat A(M)(E_4^3-744\Delta)
 +\widehat A(M,TM\otimes\mathbb C)\Delta.
$$

Since $24$ divides $744$, the condition on the coefficient of $\Delta$ is precisely that $24$ divide $\widehat A(M,TM\otimes\mathbb C)$. Every pair of indices in $\mathbb Z\times24\mathbb Z$ occurs.

## Sources

- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=10) — Proposition 4.6 for the edge image and §6.2, after Remark 6.22, for the characteristic series.
- [Devalapurkar · The Ando–Hopkins–Rezk orientation is surjective (2020)](https://arxiv.org/pdf/1911.10534) — Theorems 1.1 and 6.11, and Corollary 6.3.
- [Burklund and Senger · On the high-dimensional geography problem (2024)](https://msp.org/gt/2024/28-9/gt-v28-n9-p05-p.pdf#page=17) — Definition 3.5, Theorems 3.6 and 3.7, Lemma 3.10, and Corollary 3.11. The converse follows from the full image in weight $12$.
