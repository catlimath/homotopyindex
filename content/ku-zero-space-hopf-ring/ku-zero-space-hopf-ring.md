---
kind: Hopf rings
objects:
  - ku-zero-space
  - bu
  - ku-periodic
  - cp
  - hz
related:
  - bu-general-homology
  - cp-general-homology
  - cp-bu-line
  - mu-hopf-ring
aliases:
  - Hopf ring of Z x BU
  - Hopf ring of Z×BU
  - Hopf ring of the zeroth space of KU
  - tensor product on H_*(Z x BU)
  - Whitney sum and tensor product in homology
  - The integral Hopf ring of $BU\times\mathbb Z$
  - Hopf ring of BU × ℤ · integral homology, direct sum and tensor product
names:
  - Integral homology of BU times Z with both products
  - Tensor product on homology of BU x Z
  - Integral homology of Z times BU with both products
  - Tensor product on homology of Z x BU
  - circle products of the P_i classes in the Hopf ring of the KU zeroth space
index:
  - term: circle product
    principal: true
  - term: Whitney sum
    principal: true
  - Hopf ring distributivity
  - tensor product of vector bundles
  - antipode
title: Whitney sum and tensor product
---

# Whitney sum and tensor product

## Result

Let $E$ be a homotopy commutative ring spectrum with complex orientation $x\in\widetilde E^2(\mathbb{CP}^\infty)$ and formal group law $s+_E t$. Let $L\colon\mathbb{CP}^\infty\to BU\times\mathbb Z$ classify the universal line in rank one and put $z_i=L_*(\beta_i)$, where $\beta_i\in E_{2i}(\mathbb{CP}^\infty)$ is dual to $x^i$.

Whitney sum and tensor product induce the products $*$ and $\circ$, respectively. With $z(t)=\sum_{i\ge0}z_it^i$ and polynomial multiplication given by $*$, we have

$$
\begin{aligned}
E_*(BU\times\mathbb Z)&=E_*[z_0^{\pm1},z_1,z_2,\ldots],\\
z(s)\circ z(t)&=z(s+_E t),\\
\Delta z_n&=\sum_{i+j=n}z_i\otimes z_j.
\end{aligned}
$$ {.primary}

The point class in rank $m$ is $[m]=z_0^{*m}$. In particular the units for $*$ and $\circ$ are $[0]$ and $[1]=z_0$, respectively, and $[-1]$ is the $*$-inverse of $z_0$. The counit sends $z_0$ to $1$ and $z_i$ to $0$ for $i>0$.

## Details

### Explanation {.explanation}

For $i>0$ the translates $z_i*[-1]$ are the usual polynomial generators of $E_*(BU)$. Since multiplication by $z_0$ under $*$ raises the rank by one, we obtain the homology of all the components by adjoining $z_0$ and its inverse. The formula for $\Delta z_n$ follows from the corresponding formula for $\Delta\beta_n$, dual to multiplication of powers of $x$.

To compute $z_i\circ z_j$, let $\mu\colon\mathbb{CP}^\infty\times\mathbb{CP}^\infty\to\mathbb{CP}^\infty$ classify the tensor product of the two universal lines. Pairing $\mu_*(\beta_i\otimes\beta_j)$ with $x^n$ gives the coefficient of $s^it^j$ in $(s+_E t)^n$. Thus $z_i\circ z_j=L_*\mu_*(\beta_i\otimes\beta_j)$ is the coefficient of $s^it^j$ in $z(s+_E t)$.

### Products of sums {.paragraph}

Both products preserve the coproduct. Writing $\Delta a=\sum a'\otimes a''$, we have the following distributivity formulas on the even generators and their monomials.

$$
\begin{aligned}
a\circ(b*c)&=\sum(a'\circ b)*(a''\circ c),\\
[m]\circ z(t)&=z(t)^{*m},\qquad m\in\mathbb Z.
\end{aligned}
$$

For the second formula we use $[m]=[1]^{*m}$ and $\Delta z(t)=z(t)\otimes z(t)$, taking negative powers in the $*$-algebra of series. In particular $[-1]\circ(-)$ is the antipode for $*$.

### Example. Two copies of a line and its tensor square

In integral homology $s+_E t=s+t$, so $z_i\circ z_j=\binom{i+j}{i}z_{i+j}$. For instance, the images of $\beta_2$ under the maps classifying $L\oplus L$ and $L\otimes L$ are the coefficients of $t^2$ in $z(t)*z(t)$ and $z(t)\circ z(t)=z(2t)$, respectively. We obtain

$$
\begin{aligned}
(L\oplus L)_*(\beta_2)&=2z_0*z_2+z_1*z_1,\\
(L\otimes L)_*(\beta_2)&=4z_2.
\end{aligned}
$$

## Sources

- [Miller · Notes on Cobordism (2001)](https://rezk.web.illinois.edu/miller-lecture-notes.pdf#page=74) — Chapter 2, §7, pp. 69–70, for the polynomial generators on $BU$.
- [Rezk · Supplementary Notes for Math 512 (2007)](https://rezk.web.illinois.edu/512-spr2001-notes.pdf#page=18) — §6.8, especially Propositions 6.10–6.11, pp. 18–19, for localization and rank translation in even periodic theories.
- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hopfring.pdf#page=15) — Lemmas 1.12 and 3.3 and Theorem 3.4. The circle formula follows by mapping the tensor product of lines into rank one.
- [Strickland · Bott Periodicity and Hopf Rings (1992)](https://strickland1.org/research/thesis.pdf#page=33) — Proposition 3.3.1 and Theorem 3.3.2 give the integral formulas with $y_{2i}$ for $z_i$.
