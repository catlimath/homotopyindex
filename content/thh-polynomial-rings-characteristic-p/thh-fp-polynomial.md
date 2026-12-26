---
title: THH of polynomial rings over Fp · Bökstedt class times de Rham forms
kind: Homotopy groups
browse: trace
objects:
  - thh-fp
  - hf
related:
  - thh-bokstedt-perfect-fields
  - thh-spherical-polynomial
  - thh-fp-relative-z
aliases:
  - THH(Fp[t])
  - THH(F_p[t_1,...,t_d])
  - THH of polynomial algebra over Fp
  - THH of affine space in characteristic p
  - THH(k[t]) perfect field
  - THH polynomial ring Bokstedt HKR
  - $\mathrm{THH}(\mathbb F_p[t_1,\ldots,t_d])$ · Bökstedt class times de Rham forms
  - THH(Fp[t]) to HH(Fp[t]/Fp)
  - absolute to relative THH polynomial ring
  - HKR comparison THH
  - THH kill Bokstedt class
  - THH(R) tensor THH(Fp) Fp
  - $\mathrm{THH}(\mathbb F_p[t_1,\ldots,t_d])\to\mathrm{HH}(\mathbb F_p[t_1,\ldots,t_d]/\mathbb F_p)$ · Quotient by the Bökstedt class
  - THH of polynomial rings over Fp · Comparison with Hochschild homology over Fp (HKR)
names:
  - Bökstedt class and differential forms in THH of polynomial rings
  - THH(F_p[t])
  - THH(F_p[t_1,...,t_d])
  - THH of polynomial rings over a perfect field
  - THH(k[t]) in characteristic p
  - name: HH_*(F_p[t]/F_p)
    heading: Comparison with Hochschild homology
  - name: HKR comparison for THH of polynomial rings over F_p
    heading: Comparison with Hochschild homology
  - name: THH to Hochschild homology of F_p[t]
    heading: Comparison with Hochschild homology
index:
  - Kähler differentials
  - Hochschild–Kostant–Rosenberg theorem
  - cyclic bar construction
  - Bökstedt periodicity
  - term: Bökstedt class
    principal: true
crossReferenceTitle: THH of polynomial rings over Fp · Bökstedt class times de Rham forms
---

# Homotopy ring

## Result

Let $A=k[t_1,\ldots,t_d]$, where $k$ is a perfect field of characteristic $p>0$. We have an isomorphism of graded $A$-algebras

$$
\begin{aligned}
\pi_*\mathrm{THH}(A)
  &\cong \Omega^*_{A/k}[\sigma]\\
  &\cong A[\sigma]\otimes_A\Lambda_A(dt_1,\ldots,dt_d).
\end{aligned}
$$ {.primary}

Here $\sigma$ is the image of a Bökstedt generator in $\pi_2\mathrm{THH}(\mathbb F_p)$, and the degree-one exterior generators are $dt_i=B(t_i)$, where $B$ is the circle operator. In particular, $(dt_i)^2=0$ even at $p=2$.

A polynomial substitution $t_i\mapsto f_i$ fixes $\sigma$ and sends $dt_i$ to $df_i$. For instance, $t_i\mapsto t_i^p$ kills $dt_i$.

## Details

### Comparison with Hochschild homology {.paragraph}

Under the Hochschild–Kostant–Rosenberg isomorphism $\mathrm{HH}_q(A/k)\cong\Omega^q_{A/k}$, the natural map from $\pi_*\mathrm{THH}(A)$ to Hochschild homology is evaluation at $\sigma=0$. In particular, $f\,dt_{i_1}\cdots dt_{i_q}$ maps to the corresponding $q$-form, even when the form is exact.

### Explanation {.explanation}

Since $\pi_*\mathrm{THH}(k)=k[\sigma]$, the cofiber of multiplication by $\sigma$ on $\mathrm{THH}(k)$ is $k$. Tensoring over $\mathrm{THH}(k)$ with $\mathrm{THH}(A)$, we see that the corresponding cofiber for $A$ is $\mathrm{THH}(A)\otimes_{\mathrm{THH}(k)}k\simeq\mathrm{HH}(A/k)$.

To split the comparison on homotopy groups, we lift the Hochschild class of $1\otimes t_i$ to $B(t_i)$. To check that $B(t_i)^2=0$ it suffices to compare $\mathrm{THH}(A)$ with derived $\mathrm{HH}(A/\mathbb Z)$, since this comparison is an isomorphism through degree two. For the universal variable $t$ in $\mathbb Z[t]$, the two shuffles in the square of $1\otimes t$ cancel. Naturality gives the same vanishing for $t_i$. The lifts thus define a map from the exterior algebra of forms to $\pi_*\mathrm{THH}(A)$. Composing with the comparison to $\mathrm{HH}_*(A/k)$ gives precisely the Hochschild–Kostant–Rosenberg antisymmetrization map, with no factorials to invert.

Since the comparison is surjective in every degree, the connecting maps in the cofiber sequence vanish and multiplication by $\sigma$ is injective. By induction on degree, we can therefore write every class uniquely as a polynomial in $\sigma$ with coefficients in $\Omega^*_{A/k}$.

### Example. Two variables in degree two

For $A=k[x,y]$, the comparison kills $\sigma$ and sends $dx\,dy$ to $dx\wedge dy$, so in degree two we have

$$
\begin{aligned}
\pi_2\mathrm{THH}(A)&=A\{\sigma,dx\,dy\},\\
\mathrm{HH}_2(A/k)&=A\{dx\wedge dy\}.
\end{aligned}
$$

### Imperfect fields {.paragraph}

If we take differentials over $\mathbb F_p$, the formula
$\pi_*\mathrm{THH}(A)\cong\Omega^*_{A/\mathbb F_p}[\sigma]$ holds for any field $k$ of characteristic $p$. For instance, when $k=\mathbb F_p(s)$ we have an additional exterior generator $ds$.

### Explanation {.explanation}

Since $A$ is regular, we can write it as a filtered colimit of smooth $\mathbb F_p$-algebras. The formula then follows from the smooth case because both $\mathrm{THH}$ and differential forms commute with filtered colimits.

## Sources

- [Lars Hesselholt · On the $p$-typical curves in Quillen's $K$-theory (1996)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hesselholt96a.pdf#page=3) — Theorem B at $n=1$ and Proposition 1.4.6.
- [Bhargav Bhatt, Matthew Morrow, and Peter Scholze · Topological Hochschild homology and integral $p$-adic Hodge theory (2019)](https://arxiv.org/pdf/1802.03261#page=42) — Theorem 6.7, Construction 6.8, and Corollary 6.9.
- [Akhil Mathew · Some recent advances in topological Hochschild homology (2022)](https://arxiv.org/pdf/2101.00668#page=7) — Theorem 2.5 and p. 8, footnote 7, for the reduction to smooth algebras.
