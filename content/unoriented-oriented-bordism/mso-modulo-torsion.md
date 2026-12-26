---
kind: Coefficients
objects:
  - mso
aliases:
  - MSO modulo torsion
  - oriented bordism mod torsion
  - MSO invert 2
  - oriented bordism away from 2
  - Milnor Novikov oriented generators
  - CP^8 not a generator
  - $\Omega^{SO}_*$ modulo torsion and after inverting $2$
  - MSO · Polynomial ring modulo torsion and after inverting 2
related:
  - mso-low-groups
names:
  - MSO after inverting 2
  - oriented bordism modulo torsion
  - polynomial generators for torsion-free oriented cobordism
  - when is CP^(2n) a polynomial generator of oriented bordism modulo torsion
index:
  - Pontryagin numbers
  - Newton polynomials
  - complex projective space
crossReferenceTitle: Unoriented and oriented bordism · $\mathrm{MO}_*$ and $\mathrm{MSO}_*$ · Oriented bordism modulo torsion
title: Oriented bordism modulo torsion
---

# Oriented bordism modulo torsion

## Result

Let $T_*$ denote the torsion ideal of the oriented bordism ring $MSO_*=\Omega_*^{SO}$. Then

$$
\begin{gathered}
MSO_*/T_*\cong\mathbb Z[h_4,h_8,h_{12},\ldots],\\
|h_{4k}|=4k,\qquad 2T_*=0.
\end{gathered}
$$ {.primary}

The Pontryagin numbers determine an oriented bordism class modulo torsion. Together with the Stiefel–Whitney numbers they determine the integral class.

## Details

### Generator test {.paragraph}

For a closed oriented $4k$-manifold $M$ with $k\ge1$, write $s_k(p)$ for the $k$th power sum in the formal degree-four roots of $p(TM)$. We can take the image of $[M]$ modulo torsion as $h_{4k}$ precisely when

$$
|s_k(p)[M]|=
\begin{cases}
p & 2k+1=p^r,\ p\text{ prime},\ r\ge1,\\
1 & \text{otherwise}.
\end{cases}
$$

### Complex projective spaces {.paragraph}

The classes $[\mathbb{CP}^{2k}]$ for $k\ge1$ freely generate $MSO_*\otimes\mathbb Q$ as a polynomial algebra. Over $\mathbb Z$, the class of $\mathbb{CP}^{2k}$ modulo torsion is a polynomial generator precisely when $2k+1$ is prime.

### Explanation {.explanation}

Writing $x=c_1(\mathcal O(1))$, we have $p(T\mathbb{CP}^{2k})=(1+x^2)^{2k+1}$ and hence $s_k(p)[\mathbb{CP}^{2k}]=2k+1$. Thus the image of $[\mathbb{CP}^{2k}]$ in the indecomposables of $MSO_*/T_*$ is always nonzero, but it generates this copy of $\mathbb Z$ only when $2k+1$ is prime.

### Example. Degree sixteen

The first value of $k$ for which $\mathbb{CP}^{2k}$ fails the integral test is $k=4$, since $s_4(p)[\mathbb{CP}^8]=9$ and we need $3$. A smooth hypersurface $H_{3,6}$ of bidegree $(1,1)$ in $\mathbb{CP}^3\times\mathbb{CP}^6$ has $s_4(p)[H_{3,6}]=-\binom{9}{3}=-84$. Since $84-9\cdot9=3$, we can take

$$
h_{16}=-[H_{3,6}]-9[\mathbb{CP}^8]
$$

modulo torsion.

## Sources

- [Wall · Determination of the Cobordism Ring (1960)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/cobord.pdf#page=1) — p. 293, Theorem 2, and its Corollary 1.
- [Ebert and Wiemeler · On the homotopy type of the space of metrics of positive scalar curvature (2024)](https://arxiv.org/pdf/2012.00432) — Theorem 6.4 and proof of Proposition 6.6 in the linked version. The degree-sixteen combination follows from the two power sums there.
