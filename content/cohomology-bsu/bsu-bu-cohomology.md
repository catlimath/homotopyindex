---
title: 'The first Chern class on BSU'
display: 'The first Chern class on $BSU$'
kind: Cohomology
objects: [bsu, bu, hz, cochains-bsu, cochains-bu]
aliases:
  - 'BSU->BU'
  - 'inclusion of BSU into BU'
  - 'BSU to BU cohomology'
  - 'H^*(BSU)'
  - 'H^*(BU)->H^*(BSU)'
  - 'E^*(BSU)'
  - 'E^*BSU'
  - 'BSU restriction Chern classes'
  - 'iota^*'
related: [bsu-bu-homology, bu-det, bsu-general-cohomology]
family: {space: bsu, theory: hz, variance: Cohomology, primes: all, degrees: all}
arrows:
  - {from: bsu, to: bu, role: named}
  - {from: cochains-bu, to: cochains-bsu, role: named}
names:
  - c1 on BSU
  - first Chern class on BSU
  - name: first Chern class on BSU(2) in KU
    heading: Example. Complex $K$-theory of $BSU(2)$
  - pullback in cohomology along BSU to BU
  - restriction of Chern classes to BSU
  - name: Kernel of restriction H^*(BU; Z) to H^*(BSU; Z)
    heading: Example. Integral cohomology
index:
  - term: first Chern class
    principal: true
  - determinant line bundle
  - formal group law
---

# The first Chern class on $BSU$

## Result

For complex-oriented $E$, let $\iota\colon BSU\to BU$ be the inclusion and $\bar c_i=\iota^* c_i$. In the coordinates $c_1^E(\det),c_2,c_3,\ldots$, restriction is
$$\begin{aligned}
\iota^*\colon E^*(BU)&\longrightarrow E^*(BSU)\\
E^*[[c_1^E(\det),c_2,c_3,\ldots]]&\longrightarrow E^*[[\bar c_2,\bar c_3,\ldots]]\\
c_1^E(\det)&\longmapsto 0\\
c_i&\longmapsto\bar c_i\qquad(i\ge2).
\end{aligned}$$ {.primary}

To compute $\bar c_1$ at rank $n$, write the formal sum of the Chern roots as a symmetric series
$$x_1+_E\cdots+_E x_n=c_1+h(c_1,\ldots,c_n),\qquad c_i=e_i(x_1,\ldots,x_n).$$
Then $\bar c_1$ is the unique solution with zero constant term of
$$\bar c_1=-h(\bar c_1,\bar c_2,\ldots,\bar c_n).$$ {.computation}

## Details

### Explanation {.explanation}

The [determinant relation](#reference/cohomology-bsu?at=bsu-general-cohomology) sets the formal sum equal to zero. Every monomial in $h$ has degree at least two in the roots, so successive substitution determines $\bar c_1$ one degree at a time.

### Example. Integral cohomology

The formal group law is additive. Thus $\bar c_1=0$, and restriction induces
$$H^*(BSU;\mathbb Z)\cong\mathbb Z[c_1,c_2,\ldots]/(c_1)=\mathbb Z[\bar c_2,\bar c_3,\ldots].$$

### Example. Complex $K$-theory of $BSU(2)$

For the Bott unit $u\in\pi_2\mathrm{KU}$ and the orientation $u c_1^{\mathrm{KU}}(L)=[L]-1$,
$$x+_{\mathrm{KU}} y=x+y+uxy,\qquad \bar c_1=-u\bar c_2\quad\text{on }BSU(2).$$

## Sources

- [Bruner–Catanzaro–May · Characteristic Classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, Theorem 1.1 and Corollary 1.9: restriction and stable cohomology rings.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4, paragraphs surrounding Proposition 4.1: determinant and formal sum.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, (2.3) and (2.9), for the coordinate $[L]-1$ and the multiplicative group law. The formula on $BSU(2)$ follows after Bott regrading.
