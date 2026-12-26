---
kind: Cohomology
objects: [bu, cp, cochains-bu, cochains-cp]
aliases: ['determinant BU to CP infinity on cohomology', 'first Chern class of det', 'det pullback Chern roots']
arrows:
  - {from: bu, to: cp, role: named}
  - {from: cochains-cp, to: cochains-bu, role: named}
related: [bsu-bu-homology-image, bu-det, bsu-general-cohomology, cp-bu-line-cohomology]
names:
  - name: graph of determinant pullback
    heading: Explanation
  - name: determinant coaction on cohomology of BU
    heading: Explanation
  - determinant pullback on cohomology of BU
  - first Chern class of the determinant line
index:
  - term: first Chern class
    principal: true
  - Chern roots
  - tensor product of line bundles
  - formal group law
crossReferenceTitle: 'The determinant pullback in $E^*(BU)$'
---

# The determinant pullback

## Result

Let $L$ be the tautological line on $\mathbb{CP}^\infty$ and $x=c_1^E(L)$. For complex-oriented $E$, the determinant induces
$$\begin{aligned}
\det\nolimits^*\colon E^*(\mathbb{CP}^\infty)&\longrightarrow E^*(BU)\\
E^*[[x]]&\longrightarrow E^*[[c_1,c_2,\ldots]]\\
x&\longmapsto c_1^E(\det).
\end{aligned}$$ {.primary}
On $BU(n)$ with Chern roots $x_1,\ldots,x_n$,
$$c_1^E(\det)=x_1+_E\cdots+_E x_n,\qquad c_1=x_1+\cdots+x_n.$$ {.computation}

## Details

### Explanation {.explanation}

The determinant of a sum of lines is their tensor product. The [tensor product formula](#reference/cohomology-cp?at=cp-general-cohomology) gives the formal sum of the roots.

For the diagonal $\Delta\colon BU\to BU\times BU$ and the graph $\rho=(\mathrm{id},\det)\colon BU\to BU\times\mathbb{CP}^\infty$, the identity $\rho=(\mathrm{id}\times\det)\circ\Delta$ gives
$$\rho^*(a\otimes u)=a\smile\det\nolimits^*u.$$
The dual formula gives the [determinant coaction](#reference/homology-bu?at=bsu-bu-homology-image).

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4, opening paragraph before Proposition 4.1: the Chern-root formula on the maximal torus of $U(n)$.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.3(ii)–(v): finite and stable Chern classes and power series rings.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.5(ii) and Lemmas 4.2–4.3: for the product ring, apply Lemma 4.2 to $BU$ with coefficients in the $E$-module $F(\Sigma^\infty_+\mathbb{CP}^\infty,E)$.
