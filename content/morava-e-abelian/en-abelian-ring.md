---
title: 'The ring $E_n^*(BA)$ for a finite abelian $p$-group'
kind: Cohomology
objects: [en, ba-finite, finite-abelian, bcp]
related: [bcp-en-cohomology, en-finite-abelian-eilenberg-maclane-maps, hkr-finite-abelian]
names:
  - Euler classes of elementary abelian p-groups in Morava E-theory
  - E_n^0(BA) monomial basis
  - Morava E theory of elementary abelian p groups
  - Euler classes of characters in E_n^0(BA)
---
# The ring $E_n^*(BA)$

## Result

Let $E=E_n$ be Morava $E$-theory of height $n\ge 1$ at $p$, with coordinate $t\in E^0(BS^1)$ on its formal group $\mathbb G$. For $A=\prod_{i=1}^r C_{p^{k_i}}$, let $\chi_i$ generate the character group of the $i$th factor and write $z_i=(B\chi_i)^*t$. Then

$$E^*(BA)\cong E_*[[z_1,\ldots,z_r]]/
\bigl([p^{k_1}]_{\mathbb G}(z_1),\ldots,[p^{k_r}]_{\mathbb G}(z_r)\bigr),
\qquad |z_i|=0.$$ {.primary}

As a graded $E_*$-module, $E^*(BA)$ is free of rank $|A|^n$ with basis
$$\bigl\{z_1^{b_1}\cdots z_r^{b_r}\mid 0\le b_i<p^{nk_i}\bigr\}.$$ {.computation}

## Details

### Explanation {.explanation}

For each [cyclic factor](#reference/cohomology-bcp?at=bcp-en-cohomology), Weierstrass preparation replaces $[p^{k_i}]_{\mathbb G}(t)$ by a monic polynomial of degree $p^{nk_i}$ up to a unit. The cyclic calculation is even and free, so the external product gives the displayed basis.

## Sources

- [Ando–Hopkins–Strickland, The sigma orientation is an H∞ map](https://arxiv.org/pdf/math/0204053) — §7, (7.1)–(7.2) and Proposition 7.3; §9, Example 9.3, (9.4), and coefficient equations (9.28)–(9.29).
- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemmas 5.7 and 5.9 and Corollaries 5.8 and 5.10, for evenness, freeness, and the external product.
