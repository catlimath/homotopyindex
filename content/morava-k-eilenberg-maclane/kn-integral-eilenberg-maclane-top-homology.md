---
title: '$K(n)$-homology of $K(\mathbb Z,n+1)$: the Pontryagin algebra at odd primes'
kind: Homology
objects: [kn, em-spaces]
aliases:
  - 'Morava K-homology of K(Z,n+1): the Pontryagin algebra at odd primes'
  - 'K(n)_* K(Z,n+1)'
  - 'Morava K homology of integral Eilenberg Mac Lane spaces'
  - 'Ravenel Wilson integral top degree b_k'
  - 'Ravenel Wilson integral top degree z_k'
  - 'K(2)_* K(Z,3)'
  - 'Morava K homology of CP infinity Pontryagin product'
related: [kn-integral-eilenberg-maclane-cohomology, kn-integral-eilenberg-maclane-bockstein-homology, cp-general-homology]
names:
  - Morava K-homology of K(Z,n+1) at odd primes
  - Top integral Eilenberg Mac Lane Pontryagin generators at odd primes
  - name: Morava K homology Pontryagin powers of projective space with the BP orientation
    heading: Comparison with $K(\mathbb Z,2)\simeq\mathbb{CP}^\infty$
index:
  - term: Pontryagin product
    principal: true
  - Frobenius
  - Kronecker pairing
  - Morava K-acyclicity
---

# The Pontryagin algebra $K(n)_*K(\mathbb Z,n+1)$ at odd primes

## Answer

At odd primes there is one Pontryagin generator $b_k$ for each $k\ge0$, with $b_k^p=(-1)^{n-1}v_n^{p^k}b_k$. Above $n+1$ the reduced $K(n)$-homology of $K(\mathbb Z,q)$ vanishes.

## Scope

Fix an odd prime $p$ and $n\ge1$. Write $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$.

## Result

$$K(n)_*K(\mathbb Z,n+1)\cong\bigotimes_{k\ge0} K(n)_*[b_k]/\bigl(b_k^p+(-1)^nv_n^{p^k}b_k\bigr),\qquad |b_k|=2p^k\frac{p^n-1}{p-1}.$$ {.primary}
In Sati–Westerland’s normalization the powers are Pontryagin powers and the tensor product is algebraic. With $x$ the homogeneous generator in Sati–Westerland’s normalization of [$K(n)^*K(\mathbb Z,n+1)$](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-cohomology), $b_k$ is dual to $(-1)^{k(n-1)}x^{p^k}$. In particular $b_0$ is primitive for the diagonal coproduct. For $q>n+1$ collapse to a point gives $K(n)_*K(\mathbb Z,q)\cong K(n)_*$.

**Example.** At $p=3$, $K(2)_*K(\mathbb Z,3)$ has $|b_0|=8$, $|b_1|=24$, $|v_2|=16$, with $b_0^3=-v_2b_0$ and $b_1^3=-v_2^3b_1$. The first two factors have rank $9$ over $K(2)_*$; the full algebra has infinitely many factors.

## Details

### Comparison with $K(\mathbb Z,2)\simeq\mathbb{CP}^\infty$

At height one $b_k=\beta_{p^k}$. At arbitrary height, let $\beta_m$ denote the $K(n)$-homology class of projective space dual to the $m$th power of the $BP$-induced orientation. Then $K(n)_*\mathbb{CP}^\infty$ is the commutative Pontryagin algebra on $\beta_{p^k}$, $k\ge0$, with $|\beta_{p^k}|=2p^k$ and defining relations
$$\beta_{p^k}^{\,p}=\begin{cases}0,&0\le k<n-1,\\ v_n^{p^{k-n+1}}\beta_{p^{k-n+1}},& k\ge n-1.\end{cases}$$ {.computation}
For projective space the relation also holds at $p=2$.

### Projective-space powers {.explanation}

To read the Pontryagin power against an orientation monomial, restrict the iterated formal sum to the diagonal. In characteristic $p$, the terms with unequal exponents cancel in cyclic orbits of size $p$, leaving the equal-exponent coefficients determined by the $p$-series $[p](x)=v_nx^{p^n}$. For example, at height two and odd $p$ $\beta_1^p=0$ on projective space, whereas $b_0^p=-v_2 b_0$ on $K(\mathbb Z,3)$.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 12.1(a), pp. 741–742: integral homology, cyclic grading, including vanishing of the reduced groups; Lemma 5.2(c),(e) and Theorem 5.6, pp. 709–710: Pontryagin algebra and dual basis for projective space.
- [Sati–Westerland · Twisted Morava K-theory and E-theory](https://www-users.cse.umn.edu/~cwesterl/docs/twisted.pdf) — §3.2(i),(ii) and Remark 3.2, p. 894: the graded generators, Pontryagin relations and pairing; proof of Theorem 3.1, p. 893: the range of vanishing.
