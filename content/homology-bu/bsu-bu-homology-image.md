---
title: The homology image of BSU in BU and the determinant
kind: Homology
browse: maps
objects: [bsu, bu, cp, hz, e-bsu, e-bu]
aliases:
  - 'which classes of BU come from BSU'
  - 'detect image of BSU in BU'
  - 'homology coinvariants of determinant'
  - 'BSU kernel determinant counterexample'
  - 'BSU image test'
related: [bu-det-cohomology, bsu-bu-homology]
arrows:
  - {from: bsu, to: bu, role: named}
  - {from: e-bsu, to: e-bu, role: named}
names:
  - Determinant coaction on BU homology
  - Image of BSU in BU homology
  - name: Determinant coaction on the polynomial generators of E_*(BU)
    heading: The coaction in complex-oriented homology
  - name: Splitting of the determinant fibration BU as BSU times CP infinity
    heading: Proof using the section on spaces
  - name: Degree six BU homology class in the determinant kernel but not the BSU image
    heading: Example. A counterexample in degree six
index:
  - coinvariants
  - determinant line bundle
crossReferenceTitle: 'The determinant coaction and the image of $E_*(BSU)$ in $E_*(BU)$'
---

# The image of $BSU$ and the determinant coaction

## Result

Let $E$ be any unital ring spectrum. Write $\rho=(\mathrm{id},\det)\colon BU\to BU\times\mathbb{CP}^\infty$ and let $*\colon BU\to\mathbb{CP}^\infty$ classify the trivial line. The inclusion $\iota\colon BSU\to BU$ induces an injection with image
$$\operatorname{im}\bigl(E_*(BSU)\xrightarrow{\iota_*} E_*(BU)\bigr)
=\{a\in E_*(BU)\mid \rho_*a=(\mathrm{id},*)_*a\}.$$ {.primary}
The equality is in $E_*(BU\times\mathbb{CP}^\infty)$. For complex-oriented $E$, see also the [cap product description](#reference/homology-bsu?at=bsu-bu-homology).

## Details

### Proof using the section on spaces {.explanation}

The section $L\mapsto L-1$ gives an equivalence
$$BSU\times\mathbb{CP}^\infty\xrightarrow{\sim}BU,\qquad (V,L)\longmapsto V+(L-1).$$
Its inverse is $(r,\det)$, where $r(V)=V-(\det V-1)$. Thus $r\iota\simeq\mathrm{id}$ and $\rho_*\iota_*b=(\mathrm{id},*)_*\iota_*b$. Conversely, applying $(r\times\mathrm{id})_*$ to $\rho_*a=(\mathrm{id},*)_*a$ gives $(r,\det)_*a=(\mathrm{id},*)_*r_*a$, so $a=\iota_*r_*a$.

### The coaction in complex-oriented homology

Let $\beta_j$ be dual to $c_1^E(L)^j$ and let $b_j$ be its image under $L\mapsto L-1$, with $b_0=\beta_0=1$. For complex-oriented $E$, the graph $\rho=(\mathrm{id},\det)$ induces the algebra map
$$\begin{aligned}
\rho_*\colon E_*(BU)&\longrightarrow E_*(BU)\otimes_{E_*} E_*(\mathbb{CP}^\infty)\\
E_*[b_1,b_2,\ldots]&\longrightarrow E_*[b_1,b_2,\ldots]\otimes_{E_*} E_*\{\beta_0,\beta_1,\ldots\}\\
b_k&\longmapsto\sum_{i+j=k}b_i\otimes\beta_j.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

For the diagonal $\Delta\colon BU\to BU\times BU$ we have $\rho=(\mathrm{id}\times\det)\circ\Delta$. Thus the formula follows from $\Delta_*b_k=\sum_{i+j=k}b_i\otimes b_j$ and $\det_*b_j=\beta_j$.

### Example. A counterexample in degree six

In $H_6(BU;\mathbb Z)$ the class $a=b_1(2b_2-b_1^2)$ satisfies
$$\det\nolimits_*a=0,\qquad a\notin\operatorname{im}\iota_*.$$

### Explanation {.explanation}

In integral homology $\beta_1^2=2\beta_2$, so $\det_*a=0$. But $\iota^*(c_1c_2)=0$ and the [pairing with symmetric functions](#reference/homology-bu?at=bu-pairing) gives $\langle a,c_1c_2\rangle=2-3=-1$.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3 before Proposition 3.4 for the space splitting with $1-L$ and the alternate generators from $L-1$; Lemma 5.9 for the homology module splitting; Example 2.3 for the ordinary divided powers.
- [Bruner–Catanzaro–May · Characteristic Classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, Theorem 1.1 and Corollary 1.9 for integral Chern classes and their restriction to BSU.
