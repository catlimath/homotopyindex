---
kind: Cohomology
objects: [bu, cochains-bu, torus]
aliases: ['E^*(BU(n))', 'finite-rank BU cohomology', 'BU(n) to BU restriction of Chern classes', 'splitting principle for BU(n)']
related: [bu-finite-rank-homology, bu-general-cohomology, ku-bu-n-representation]
names:
  - name: Chern roots BU
    heading: Splitting into $n$ lines
  - name: monomial symmetric functions in the Chern roots of BU
    heading: Monomial symmetric functions
  - stabilization in cohomology of BU(n)
  - E^*(BU(n))
  - restriction of Chern classes to BU(n)
  - splitting principle for the universal n plane bundle
  - name: maximal torus splitting map on complex oriented Chern classes of BU(n)
    heading: Splitting into $n$ lines
index:
  - term: Chern class
    principal: true
  - splitting principle
  - maximal torus
  - monomial symmetric functions
crossReferenceTitle: 'Chern roots and symmetric functions in $E^*(BU(n))$'
---

# Chern roots and symmetric functions

## Result

For complex-oriented $E$, the universal Chern classes $c_i$ correspond to the elementary symmetric functions $e_i$ in the Chern roots. At finite rank this gives
$$\begin{aligned}
E^*(BU(n))&\cong \big(E^*[[x_1,\ldots,x_n]]\big)^{\Sigma_n},\\
c_i&\longleftrightarrow e_i(x_1,\ldots,x_n).
\end{aligned}$$ {.primary}

## Details

### Monomial symmetric functions

For a partition $\lambda=(\lambda_1,\ldots,\lambda_r)$, let $m_\lambda$ be the monomial symmetric function. In $n\ge r$ variables it is the sum of the distinct monomials obtained by permuting the exponents $(\lambda_1,\ldots,\lambda_r,0,\ldots,0)$ among all $n$ variables. Every class $f\in E^*(BU)$ has a unique expansion
$$f=\sum_\lambda a_\lambda m_\lambda,\qquad
a_\lambda=\langle b_{\lambda_1}\cdots b_{\lambda_r},f\rangle,$$ {.computation}
where the $b_i$ are the [homology generators from $L-1$](#reference/homology-bu?at=bu-pairing). On $BU(n)$ the sum runs over partitions of length at most $n$.

### Explanation {.explanation}

Restriction from $BU(n+1)$ to $BU(n)$ sets the last root to zero. Each $m_\lambda$ therefore defines a compatible family of symmetric series. In each total degree in the roots, a symmetric polynomial has one coefficient for each orbit of monomials. Pairing with the product of the $b_{\lambda_i}$ extracts that coefficient.

### Example

$$c_1^2=m_{(2)}+2m_{(1,1)},\qquad c_2=m_{(1,1)}.$$

### Splitting into $n$ lines

Let $j\colon BT^n\to BU(n)$ be induced by the inclusion of the diagonal torus. For $1\le i\le n$ let $L_i$ be the pullback of the tautological line along the $i$th projection $(\mathbb{CP}^\infty)^n\to\mathbb{CP}^\infty$ and put $x_i=c_1^E(L_i)$. Then
$$\begin{aligned}
j^*\colon E^*(BU(n))&\hookrightarrow E^*(BT^n)\\
E^*[[c_1,\ldots,c_n]]&\longrightarrow E^*[[x_1,\ldots,x_n]]\\
c_i&\longmapsto e_i(x_1,\ldots,x_n).
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The universal $n$-plane pulls back to $\bigoplus_{i=1}^n L_i$. The Whitney sum formula gives $j^*c_i=e_i$, and the fundamental theorem of symmetric polynomials identifies the image degree by degree in the roots.

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.2 and Lemma 4.3(i)–(v): the finite-rank and stable power series rings and vanishing above the rank. The torus substitution follows from Lemma 4.3(ii),(iii),(v) by multiplying the total Chern classes of the lines; the elementary symmetric functions are algebraically independent, giving injectivity degree by degree. Set one root to zero for the adjacent-rank restriction.
