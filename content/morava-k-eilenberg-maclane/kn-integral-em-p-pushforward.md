---
kind: Homology
browse: maps
objects: [kn, em-spaces]
aliases: ['$[p]\colon K(\mathbb Z,q)\to K(\mathbb Z,q)$ · Morava $K$-homology', 'multiplication by p on Morava K homology of K(Z,q)', 'signed Frobenius on the dual Ravenel Wilson coordinates']
related: [kn-integral-eilenberg-maclane-multiplication, kn-integral-eilenberg-maclane-middle-homology, kn-integral-eilenberg-maclane-top-homology]
names:
  - Multiplication by p on K(Z,q) in Morava K-homology at odd primes
  - Pushforward along [p] on K(n)_*K(Z,q) at odd p for 3 <= q <= n+1
index:
  - Frobenius
  - Kronecker pairing
  - p-series
---

# $[p]\colon K(\mathbb Z,q)\to K(\mathbb Z,q)$ · $K(n)$-homology

## Scope

At an odd prime $p$, let $3\le q\le n+1$ and take the homogeneous Ravenel–Wilson cohomology coordinates $x_S$ for $K(n)$ of height $n$. Here $S=(s_1,\ldots,s_{q-2})$ with $0<s_1<\cdots<s_{q-2}<n$, and $|x_S|=2(1+\sum_i p^{s_i})$.

## Result

Let $\langle\delta_I,x^J\rangle=\delta_{IJ}$ for monomials in the completed cohomology ring. Put $T(S)=(s_2-s_1,\ldots,s_{q-2}-s_1,n-s_1)$. Multiplication by $p$ on the fundamental class induces
$$\begin{aligned}
K(n)_*K(\mathbb Z,q)&\xrightarrow{[p]_*}K(n)_*K(\mathbb Z,q),\\
\delta_I&\longmapsto\sum_J\left([x^I]\prod_S\left((-1)^q v_n x_{T(S)}^{p^{s_1}}\right)^{J_S}\right)\delta_J.
\end{aligned}$$ {.primary}
Only $J$ with $I_{T(S)}=p^{s_1}J_S$ for every $S$ contribute. The formula transposes the [signed Frobenius substitution](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-multiplication) on finite-support duals; the coefficient $v_n$ has homological degree $2(p^n-1)$.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Definition 4.2, Lemma 7.1(c), Theorem 12.4(a)–(b) and Corollary 13.1: take the coefficient functional of the homogeneous pullback, using the coordinate convention stated on the cohomology page.
