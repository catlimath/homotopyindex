---
title: 'The image of BU(n) in BU · E_*(BU(n)) inside E_*(BU)'
display: 'Stabilization $BU(n)\to BU$'
kind: Homology
browse: homology
objects: [bu, e-bu]
aliases:
  - 'E_*(BU(n))'
  - 'homology of BU(n)'
  - 'finite-rank BU homology'
  - 'BU(n) to BU homology'
  - 'finite rank BU monomial basis'
  - 'image of BU(n) in BU'
related: [bu-finite-rank-cohomology, bu-general-homology, bu-general-cohomology, bsu-finite-rank-homology]
names:
  - 'image of BU(n) in stable BU homology'
  - 'H_*(BU(n))'
  - BU(n) stabilization on homology
  - Homology of BU(n)
  - name: Pairing between monomial symmetric functions and the BU(n) homology basis
    heading: Pairing at rank $n$
index:
  - monomial symmetric functions
  - Kronecker pairing
  - Chern roots
crossReferenceTitle: 'The image of $E_*(BU(n))$ in $E_*(BU)$'
---

# Stabilization $BU(n)\to BU$

## Result

Let $E$ be complex oriented. Write $b_i$ for the image of the class dual to $c_1^E(L)^i$ under $L\mapsto L-1$. For a partition $\lambda$ of length $r$, let $b_\lambda=b_{\lambda_1}\cdots b_{\lambda_r}$, with $b_\varnothing=1$.

Let $m_\lambda^\vee$ be dual to the monomial symmetric function $m_\lambda$ in the $n$ Chern roots. Stabilization induces
$$\begin{aligned}
s_*\colon E_*(BU(n))&\hookrightarrow E_*(BU)\\
E_*\{m_\lambda^\vee\mid\ell(\lambda)\le n\}&\longrightarrow E_*[b_1,b_2,\ldots]\\
m_\lambda^\vee&\longmapsto b_\lambda.
\end{aligned}$$ {.primary}

## Details

### Pairing at rank $n$

For partitions $\lambda,\mu$ of length at most $n$, let $m_\mu$ be the monomial symmetric function in the $n$ Chern roots. Identifying $m_\lambda^\vee$ with its image,
$$\langle b_\lambda,m_\mu\rangle=\delta_{\lambda\mu}.$$

### Explanation {.explanation}

In the [stable pairing](#reference/homology-bu?at=bu-pairing), a product of $r$ generators extracts the coefficient of a monomial in $r$ distinct roots. Restriction to $BU(n)$ kills exactly the basis elements $m_\mu$ of length greater than $n$. The dual inclusion therefore selects the products of at most $n$ generators.

### Whitney sum at finite rank

For $\ell(\lambda)\le m$ and $\ell(\mu)\le n$, Whitney sum $\oplus\colon BU(m)\times BU(n)\to BU(m+n)$ induces
$$\begin{aligned}
\oplus_*\colon E_*(BU(m)\times BU(n))&\longrightarrow E_*(BU(m+n))\\
E_*\{b_\lambda\otimes b_\mu\}&\longrightarrow E_*\{b_\nu\mid\ell(\nu)\le m+n\}\\
b_\lambda\otimes b_\mu&\longmapsto b_\lambda b_\mu.
\end{aligned}$$ {.computation}

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.1(i)–(ii): the finite-rank module and the stable polynomial ring; Lemma 4.3: symmetric functions in the Chern roots.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, paragraph preceding Proposition 3.4: the convention L − 1 for the stable line generators.
- [Lurie · Complex-Oriented Cohomology Theories (Lecture 4)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Final paragraphs, p. 4: the sorted monomial basis for the homology of BU(n).
