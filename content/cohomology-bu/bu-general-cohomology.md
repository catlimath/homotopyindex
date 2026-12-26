---
title: 'E^*(BU) · Universal Chern classes'
display: 'Universal Chern classes'
kind: Cohomology
objects: [bu, cochains-bu]
aliases:
  - 'E^*(BU)'
  - 'E^*BU'
  - 'E cohomology of BU'
  - 'BU cohomology ring'
  - 'BU Chern classes'
related: [bu-general-homology, bsu-general-cohomology, bsu-bu-cohomology]
family: {space: bu, theory: general, variance: Cohomology}
names:
  - name: 'cohomology of BU times Z'
    heading: Relationship with $BU\times\mathbb Z$
  - cohomology of MU
  - H^*(MU; Z)
  - integral cohomology of MU
  - 'E^*(MU)'
  - 'complex oriented cohomology of MU'
  - 'cohomology of complex bordism'
  - integral cohomology ring of BU in Chern classes
  - universal Chern classes
index:
  - term: Whitney sum
    principal: true
  - term: Chern class
    principal: true
  - elementary symmetric functions
crossReferenceTitle: 'The universal Chern classes in $E^*(BU)$'
---

# Universal Chern classes

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. Write $c_i$ for the universal $E$-Chern classes. Then

$$\begin{aligned}
E^*(BU)&\cong E^*[[c_1,c_2,\ldots]],\\
E^*(BU(n))&\cong E^*[[c_1,\ldots,c_n]],
\end{aligned}\qquad |c_i|=2i.$$ {.primary}
Restriction to $BU(n)$ sets $c_i=0$ for $i>n$.

## Details

### Explanation {.explanation}

The series ring is completed with respect to $\mathrm{wt}(c_i)=i$.

Restriction from $BU(n+1)$ to $BU(n)$ sets $c_{n+1}=0$ and fixes $c_1,\ldots,c_n$. These maps are surjective, so the Milnor exact sequence gives
$$E^q(BU)\cong\varprojlim_n E^q(BU(n)).$$
Each monomial involves finitely many Chern classes, so a compatible family of series specifies exactly one coefficient for every monomial.

### Relationship with $BU\times\mathbb Z$ {.aside}

The virtual rank indexes the factors in
$$E^*(BU\times\mathbb Z)\cong\prod_{r\in\mathbb Z}E^*(BU).$$

### The Thom isomorphism {.aside}

The orientation gives $E^*(\mathrm{MU})\cong E^*(BU)$ as graded $E^*$-modules. See [the Thom spaces of $\mathrm{MU}$](#reference/complex-bordism?at=mu-thom-spaces).

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, §4, for the Thom isomorphism and stabilization, especially Lemma 4.3(i)–(v) for the power series rings, splitting into lines, and Whitney sum. Part III, Proposition 8.1, gives the Milnor exact sequence.
