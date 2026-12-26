---
title: '$K(n)$-homology of $K(\mathbb Z/p,q)$ at odd primes'
kind: Homology
browse: homology
objects: [kn, em-spaces]
aliases:
  - 'Morava K-homology of K(Z/p,q) below the height'
  - 'Morava K homology Eilenberg Mac Lane below height'
  - 'Ravenel Wilson truncated polynomial basis'
  - 'rank of K(n)_* K(Z/p,q)'
  - 'K(3)_* K(Z/p,2)'
names:
  - K(n)_*K(Z/p,q) at odd primes
  - Morava K-homology of K(Z/p,n) at height n and odd p
  - Morava K-homology of K(Z/p,q) above the height at odd primes
  - Morava K-homology of K(Z/p,q) below the height at odd primes
  - Ravenel Wilson Hopf algebra below height
  - name: Diagonal coproduct on Ravenel Wilson generators of K(n)_*K(Z/p,q) below height at odd primes
    heading: Coproduct from the diagonal
  - name: K(3) homology of K(Z/p,2) at odd primes
    heading: Example. Height $3$, degree $2$
index:
  - truncated polynomial algebra
  - circle product
  - term: coproduct
    principal: true
  - primitive elements
  - term: Morava K-acyclicity
    principal: true
  - Pontryagin product
---

# The Hopf algebra $K(n)_*K(\mathbb Z/p,q)$

## Answer

At odd primes the Pontryagin algebra is truncated polynomial below height $n$, has one primitive generator at $q=n$, and consists only of coefficients above the height.

## Scope

Fix an odd prime $p$ and $n,q\ge1$. Use the Ravenel–Wilson orientation, with $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ and $|v_n|=2(p^n-1)$.

## Result

For $I=(i_1,\ldots,i_q)$ put $\rho(I)=\min\{s\ge1:n-s\notin I\}$. The Pontryagin algebra is
$$K(n)_*K(\mathbb Z/p,q)\cong
\begin{cases}
\displaystyle\bigotimes_{0<i_1<\cdots<i_q<n}K(n)_*[a_I]/(a_I^{p^{\rho(I)}}),&q<n,\\[6pt]
K(n)_*[a_I]/(a_I^p+(-1)^nv_na_I),&q=n,\\[4pt]
K(n)_*,&q>n.
\end{cases}$$ {.primary}
At $q=n$ the single generator has index $I=(0,1,\ldots,n-1)$ and is primitive. In all cases the tensor products and ranks are over $K(n)_*$.
$$|a_I|=2\sum_{k=1}^q p^{i_k},\qquad \operatorname{rank}_{K(n)_*}K(n)_*K(\mathbb Z/p,q)=p^{\binom nq}.$$

Let $z$ be the Euler class of the standard character of $C_p$. In [$K(n)_*(BC_p)$](#reference/homology-bcp?at=bcp-kn-homology) let $a_m$ be dual to $z^m$ for $0\le m<p^n$. The ordinary cup product induces the circle pairing, and
$$a_I=a_{p^{i_1}}\circ\cdots\circ a_{p^{i_q}},\qquad a_{(i)}=a_{p^i},\qquad a_0=1.$$

## Details

### Coproduct from the diagonal

The diagonal $\Delta\colon K(\mathbb Z/p,q)\to K(\mathbb Z/p,q)^2$ induces the multiplicative coproduct
$$\Delta_*(a_I)-a_I\otimes1-1\otimes a_I=\sum_{0<j_k<p^{i_k}\ (1\le k\le q)} (a_{j_1}\circ\cdots\circ a_{j_q})\otimes(a_{p^{i_1}-j_1}\circ\cdots\circ a_{p^{i_q}-j_q}).$$
For circle products with strictly increasing indices, $a_I$ is primitive exactly when $i_1=0$. Thus the polynomial generators for $q<n$ are nonprimitive.

### Primitivity {.explanation}

Apply $\Delta_*a_m=\sum_{j=0}^m a_j\otimes a_{m-j}$ to each circle factor. The circle pairing factors through the smash product, so a tensor with a mixture of unit and positive-index inputs on one side vanishes. There are no signs from rearranging tensor factors because the homological degrees are even. Extend the coproduct by multiplicativity for the Pontryagin product. The formula shows primitivity when $i_1=0$; when $i_1>0$ the nonzero Verschiebung of Theorem 9.2(f), after setting $v_n=1$, rules out primitivity: the dual of the $p$th-power map kills primitives.

### Example. Height $3$, degree $2$

The sole generator $a_{(1,2)}$ has degree $2(p+p^2)$. Its [$p^2$th power](#reference/morava-k-eilenberg-maclane?at=kn-eilenberg-maclane-circle-frobenius) is nonzero and primitive, and $a_{(1,2)}^{p^3}=0$.

## Coverage

Full Pontryagin algebra and a diagonal coproduct formula in circle products at odd primes. The formula does not expand the coproduct into the polynomial monomial basis.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 9.2(a)–(c), (e), (f), p. 720; §9, p. 719 for the generators; equation (5.1) and Lemma 5.2(c), p. 709, and Theorem 5.7(b), (c), pp. 710–711 for the dual basis and cyclic coproduct; equation (1.3), p. 699 for the smash-product pairing.
