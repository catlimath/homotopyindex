---
title: 'E_*(BSU(n)) · Image in stable homology'
kind: Homology
browse: homology
objects: [bsu, bu, e-bsu, hp]
aliases:
  - 'E_*(BSU(n))'
  - 'homology of BSU(n)'
  - 'finite-rank BSU homology'
  - 'BSU(n) to BSU homology'
  - 'BSU(2) to BSU homology'
  - 'determinant cap product'
related:
  - bsu-homology
  - bsu-general-cohomology
  - bu-finite-rank-homology
  - hp-general-homology
  - bsp-bu-homology
names:
  - BSU(n) stabilization on homology
  - Homology of BSU(n)
  - name: Image of BSU(n) in BU(n) homology as determinant Euler class kernel
    heading: The image of $E_*(BSU(n))\to E_*(BU(n))$
index:
  - Kronecker pairing
  - Gysin sequence
  - Euler class
  - determinant line bundle
crossReferenceTitle: 'The basis of $E_*(BSU(n))$ and stabilization'
---

# Stabilization $BSU(n)\to BSU$

## Result

Let $E$ be complex oriented and $\bar c_i$ the restricted Chern classes on $BSU(n)$. For $\alpha=(\alpha_2,\ldots,\alpha_n)$ let $\delta_\alpha$ be dual to $\bar c^\alpha=\bar c_2^{\alpha_2}\cdots\bar c_n^{\alpha_n}$. Then
$$E_*(BSU(n))=E_*\{\delta_\alpha\mid\alpha\in\mathbb N^{n-1}\},\qquad
|\delta_\alpha|=2\sum_{i=2}^n i\alpha_i.$$ {.primary}
In the corresponding dual basis on $BSU$, indexed by finitely supported sequences $\nu=(\nu_2,\nu_3,\ldots)$, stabilization induces
$$\begin{aligned}
s_*\colon E_*(BSU(n))&\hookrightarrow E_*(BSU)\\
E_*\{\delta_\alpha\mid\alpha\in\mathbb N^{n-1}\}&\longrightarrow E_*\{\delta_\nu\}\\
\delta_\alpha&\longmapsto\delta_{(\alpha_2,\ldots,\alpha_n,0,\ldots)}.
\end{aligned}$$ {.computation}
For the diagonal $\Delta\colon BSU(n)\to BSU(n)\times BSU(n)$,
$$\begin{aligned}
\Delta_*\colon E_*(BSU(n))&\longrightarrow E_*(BSU(n)\times BSU(n))\\
E_*\{\delta_\alpha\}&\longrightarrow E_*\{\delta_\mu\otimes\delta_\nu\}\\
\delta_\alpha&\longmapsto\sum_{\mu+\nu=\alpha}\delta_\mu\otimes\delta_\nu.
\end{aligned}$$ {.computation}

## Details

### Explanation {.explanation}

[Restriction to finite rank](#reference/cohomology-bsu?at=bsu-general-cohomology) sets $\bar c_i=0$ for $i>n$. The two formulas are dual to this restriction and to multiplication of Chern monomials, respectively.

### Example. $BSU(2)$

Under $BSU(2)\simeq\mathbb{HP}^\infty$, the class dual to $\bar c_2^j$ is $(-1)^j\gamma_j$, where $\gamma_j$ is dual to $(-\bar c_2)^j$ in the [quaternionic convention](#reference/homology-hp?at=hp-general-homology).

### The image of $E_*(BSU(n))\to E_*(BU(n))$

For complex-oriented $E$ the inclusion $j\colon BSU(n)\to BU(n)$ induces an injection with image in degree $q$ given by
$$\operatorname{im}j_*=\ker\bigl(E_q(BU(n))\xrightarrow{c_1^E(\det)\,\cap\,-}E_{q-2}(BU(n))\bigr).$$ {.computation}

### Explanation {.explanation}

The homology Gysin sequence of the determinant line identifies the image with this kernel. In the power series coordinates $c_1^E(\det),c_2,\ldots,c_n$ on $BU(n)$ the cap product lowers the exponent of the determinant variable on the dual basis and kills classes with exponent zero. It is therefore surjective in every degree. Exactness gives injectivity of $j_*$ and the basis dual to the monomials in $\bar c_2,\ldots,\bar c_n$.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4, opening paragraphs: the determinant condition at finite rank in complex-oriented cohomology.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemmas 4.1–4.3: finite-rank unitary homology and the Chern-class presentation.
- [Bruner–Catanzaro–May · Characteristic classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, §1, pp. 35–36: the determinant fibration. Chapter V, §4: the generalized homology Thom isomorphism.
