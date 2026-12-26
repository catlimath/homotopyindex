---
kind: Cohomology
objects:
  - kn
  - em-spaces
aliases:
  - 'Morava K-cohomology of K(Z,q): power series generators'
  - K(n)^* K(Z,q)
  - K(n)^* K(Z,n+1)
  - Morava K-theory of integral Eilenberg Mac Lane spaces
  - K(2)^* K(Z,3)
  - The cup product ring $K(n)^*K(\mathbb Z,q)$
  - '$K(n)$-cohomology of $K(\mathbb Z,q)$: power series generators'
related:
  - kn-integral-eilenberg-maclane-top-homology
  - kn-finite-abelian-eilenberg-maclane
  - cp-general-cohomology
names:
  - K(n)-cohomology of K(Z,q)
  - Morava K-cohomology of integral Eilenberg Mac Lane spaces
  - $K(n)$-cohomology of $K(\mathbb Z,q)$
  - Cup product in Morava K-theory of K(Z,q)
  - Power series generators for K(n)^*K(Z,q)
  - nonvanishing degrees of K(n)^*K(Z,q) and K(n)_*K(Z,q)
  - name: Morava K-cohomology of K(A,q) with free and torsion summands
    heading: Mixed groups
index:
  - graded power series ring
  - indecomposables
  - Bockstein homomorphism
title: $K(\mathbb Z,q)$ and finitely generated abelian groups
---

# $K(\mathbb Z,q)$ and finitely generated abelian groups

## Result

Let $p$ be any prime and $n,q\ge 1$. We have $K(n)^*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=-2(p^n-1)$. Then

$$
K(n)^*(K(\mathbb Z,q))\cong
\begin{cases}
K(n)^*[e]/(e^2), & q=1,\\
K(n)^*[[x_S]], & 2\le q\le n+1,\\
K(n)^*, & q>n+1.
\end{cases}
$$ {.primary}

For $q=1$ the space is $S^1$ and $|e|=1$. For $2\le q\le n+1$ there are $\binom{n-1}{q-2}$ coordinates, indexed by the $(q-2)$-element subsets $S$ of $\{1,\ldots,n-1\}$, with

$$
|x_S|=2\Bigl(1+\sum_{i\in S}p^i\Bigr).
$$

The power series ring is completed degree by degree at the augmentation ideal. Its degree-$k$ part is the product of the $\mathbb F_p$-lines spanned by $v_n^{(|m|-k)/(2(p^n-1))}m$ over monomials $m$ in the $x_S$ with $|m|\equiv k\pmod{2(p^n-1)}$.

## Details

### Mixed groups {.paragraph}

For $A=\mathbb Z^d\oplus B$ with $B$ finite abelian, $K(n)^*(K(A,q))$ is the completed graded tensor product over $K(n)^*$ of $d$ copies of the ring above and the [ring for $K(B,q)$](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-finite-abelian-eilenberg-maclane).

### Example. $K(\mathbb Z,3)$

At height one the ring is $K(1)^*$. For $n\ge 2$ the indexing subsets are singletons, so with $x_i=x_{\{i\}}$ we have

$$
K(n)^*(K(\mathbb Z,3))\cong K(n)^*[[x_1,\ldots,x_{n-1}]],\qquad |x_i|=2(1+p^i).
$$

At height two this gives one coordinate of degree $2(1+p)$, whereas [the calculation for $K(\mathbb Z/p^r,3)$](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-finite-abelian-eilenberg-maclane) gives only $K(2)^*$.

## Sources

- [Ravenel and Wilson · The Morava K-Theories of Eilenberg-MacLane Spaces and the Conner-Floyd Conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — pp. 693–696 for products, Theorems 12.1 and 12.4 for integral inputs.
- [Johnson and Wilson · The Brown-Peterson Homology of Elementary p-Groups (1985)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-epg.pdf) — Appendix, pp. 451–452, on the calculation at $p=2$.
- [Hopkins and Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory (2013)](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 2.4.10 (pp. 53–54), for the corresponding Prüfer group, related to the integral input by the Bockstein.
