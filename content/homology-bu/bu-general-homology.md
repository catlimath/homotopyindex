---
title: 'E_*(BU) · Polynomial ring on the line classes b_i'
display: 'The Pontryagin algebra $E_*(BU)$'
kind: Homology
objects: [bu, cp, e-bu, ku-bu, ku-periodic]
aliases:
  - 'E_*(BU)'
  - 'E_*BU'
  - 'E ⊗ Σ∞₊BU'
  - 'E\otimes\Sigma^\infty_+ BU'
  - 'E homology of BU'
  - 'BU homology ring'
  - 'polynomial generators of BU'
  - 'BU Pontryagin ring'
  - 'Whitney sum ring E_*(BU)'
  - '$\mathrm{KU}_*(BU)$ before completion'
  - '$\mathrm{KU}_*(BU)$ · Pontryagin ring before completion'
  - 'KU_*(BU) · Integral periodic K-homology'
  - '$\mathrm{KU}_*(BU)$ · Integral periodic K-homology'
  - 'KU_*(BU)'
  - 'KU_*BU'
  - 'KU ⊗ Σ∞₊BU'
  - 'KU\otimes\Sigma^\infty_+ BU'
  - 'KU_0(BU)'
  - 'KU_0BU'
  - 'K homology of BU'
  - 'periodic K-homology of BU'
  - 'integral KU-homology of BU'
  - 'KU BU Pontryagin ring'
  - 'KU[BU] homotopy groups'
  - 'E_*(BU) · Polynomial ring on the line classes h_i'
  - '$E_*(BU)$ · Polynomial generators $h_i$'
related: [bu-general-cohomology, bu-pairing, bu-coproduct, bsu-bu-homology, bu-det, cp-bu-line, ku-zero-space-hopf-ring]
family: {space: bu, theory: general, variance: Homology, includesTheories: [ku-periodic]}
names:
  - name: 'homology of BU times Z'
    heading: Relationship with $BU\times\mathbb Z$
  - Whitney sum
  - name: KU_0(BU)
    heading: Example. $\mathrm{KU}_*(BU)$ before completion
  - name: KU_*(BU)
    heading: Example. $\mathrm{KU}_*(BU)$ before completion
  - name: KU homology BU
    heading: Example. $\mathrm{KU}_*(BU)$ before completion
  - name: Uncompleted KU-homology ring of BU
    heading: Example. $\mathrm{KU}_*(BU)$ before completion
  - homology of MU
  - H_*(MU; Z)
  - integral homology of MU
  - 'E_*(MU)'
  - 'complex oriented homology of MU'
  - 'homology of complex bordism'
  - BU homology generators
  - E_*(BU)
  - Whitney sum on BU homology
index:
  - term: Whitney sum
    principal: true
  - term: Pontryagin product
    principal: true
  - coproduct
  - Kronecker pairing
---

# The Pontryagin algebra $E_*(BU)$

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. For the tautological line bundle $L$ on $\mathbb{CP}^\infty$, let $\lambda\colon\mathbb{CP}^\infty\to BU$ classify $L-1$ and let $\beta_i$ be dual to $c_1^E(L)^i$. Under Whitney sum,
$$E_*(BU)\cong E_*[b_1,b_2,\ldots],\qquad b_i=\lambda_*\beta_i,\quad |b_i|=2i.$$ {.primary}

The monomials in the $b_i$ are [dual to the monomial symmetric functions](#reference/homology-bu?at=bu-pairing).

## Details

### Example. $\mathrm{KU}_*(BU)$ before completion

For the Bott unit $u\in\pi_2\mathrm{KU}$, choose the orientation $u c_1^{\mathrm{KU}}(L)=[L]-1$. Let $b_i$ be the image of the class dual to $c_1^{\mathrm{KU}}(L)^i$ under $L\mapsto L-1$. Then
$$\begin{aligned}
\mathrm{KU}_*(BU)&=\mathbb Z[u^{\pm1}][b_1,b_2,\ldots],\\
\mathrm{KU}_0(BU)&=\mathbb Z[u^{-1}b_1,u^{-2}b_2,\ldots].
\end{aligned}$$

### Relationship with $BU\times\mathbb Z$ {.aside}

The $b_i$ lie in the rank-zero component. Let $t\in E_0(BU\times\mathbb Z)$ be the class of the trivial line in rank one. Under Whitney sum,
$$E_*(BU\times\mathbb Z)\cong E_*[b_1,b_2,\ldots,t^{\pm1}].$$
For the tensor product as well as Whitney sum, see the [integral Hopf ring](#reference/ku-zero-space-hopf-ring).

### The Thom isomorphism {.aside}

The orientation gives $E_*(\mathrm{MU})\cong E_*(BU)$ as graded $E_*$-modules. See [the Thom spaces of $\mathrm{MU}$](#reference/complex-bordism?at=mu-thom-spaces).

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, §4, for the Thom isomorphism and stabilization. Part II, (2.3) and (2.9), and Part III, §6(iii), for the Bott grading and orientation.

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.14 and Corollary 2.18 for the diagonal on the line classes; §4, opening Whitney sum diagram and Lemma 4.1(ii)–(iii) for the finite-rank products, stable polynomial ring, and coproduct.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, paragraph preceding Proposition 3.4: the polynomial generators from the map classifying $L-1$, specialized in the example to integral periodic $\mathrm{KU}$.
- [Bruner–Greenlees · The connective K-theory of finite groups](https://rrb.wayne.edu/papers/newkubg.pdf) — §0.1, p. 1: the $\mathrm{KU}$ coefficient ring and the Bott degree.
- [Lurie · Complex-Oriented Cohomology Theories (Lecture 4)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Example 6: a line bundle minus its rank as a complex orientation after Bott regrading.