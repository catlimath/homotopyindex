---
title: 'E^*(BSU) · Determinant relation'
display: 'The determinant relation'
kind: Cohomology
objects: [bsu, bu, cochains-bsu]
aliases:
  - 'E^*(BSU)'
  - 'E^*BSU'
  - 'E cohomology of BSU'
  - 'BSU cohomology ring'
  - 'BSU determinant class'
  - 'BSU Chern classes'
  - 'E^*(BSU(n))'
  - 'finite rank BSU(n) determinant quotient'
related: [bsu-homology, bu-six-pullback, bsu-bu-cohomology, bu-general-cohomology]
alsoIn: [maps]
family: {space: bsu, theory: general, variance: Cohomology}
names:
  - name: BSU(n) cohomology
    heading: Restriction to $BSU(n)$
  - Kernel of restriction from BU to BSU in complex oriented cohomology
  - Chern class generators of BSU(n)
  - determinant relation in cohomology of BSU
  - integral cohomology of BSU and BSU(n)
  - name: Restriction from BSU to BSU(n) on complex oriented cohomology
    heading: Restriction to $BSU(n)$
index:
  - term: determinant Euler class
    principal: true
  - first Chern class
  - Gysin sequence
  - Chern roots
crossReferenceTitle: 'The determinant relation in $E^*(BSU)$'
---

# The determinant relation

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. For the inclusion $\iota\colon BSU\to BU$, write $\bar c_i=\iota^*c_i$. Then
$$\begin{aligned}
E^*(BSU)&\cong E^*(BU)/(c_1^E(\det))\\
&\cong E^*[[\bar c_2,\bar c_3,\ldots]],\qquad |\bar c_i|=2i.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The series ring is completed with respect to $\mathrm{wt}(\bar c_i)=i$.

The unit circle bundle of the determinant line over $BU$ has total space equivalent to $BSU$. In the [Chern class presentation of $E^*(BU)$](#reference/cohomology-bu?at=bu-general-cohomology), the formal sum of the roots is $c_1$ plus terms of higher total degree in the roots. Hence $c_1^E(\det),c_2,c_3,\ldots$ are again power series coordinates. Multiplication by the first coordinate is injective, so the Gysin sequence gives the quotient.

### Restriction to $BSU(n)$

Let $V$ be the universal $n$-plane on $BU(n)$, with Chern roots $x_i$, and write $\bar c_i$ for its $E$-Chern classes restricted to $BSU(n)$. For $n\ge1$,
$$\begin{aligned}
E^*(BSU(n))&\cong E^*(BU(n))/(x_1+_E\cdots+_E x_n)\\
&\cong E^*[[\bar c_2,\ldots,\bar c_n]].
\end{aligned}$$ {.computation}
Restriction along $s\colon BSU(n)\to BSU$ is given by
$$\begin{aligned}
s^*\colon E^*(BSU)&\longrightarrow E^*(BSU(n))\\
E^*[[\bar c_2,\bar c_3,\ldots]]&\longrightarrow E^*[[\bar c_2,\ldots,\bar c_n]]\\
\bar c_i&\longmapsto\begin{cases}\bar c_i&i\le n,\\0&i>n.\end{cases}
\end{aligned}$$

### Explanation {.explanation}

The circle bundle argument applies to $\det V$ at every rank. Adding a trivial line adds a zero Chern root and hence preserves the determinant relation.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4, opening paragraphs before Proposition 4.1: finite-rank determinant quotient and formal sum of roots.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3(iii)–(v): finite-rank and stable BU cohomology and Chern class restriction; restrict the Whitney sum formula to bundles with trivialized determinant. Part III, Proposition 8.1: Milnor exact sequence.
