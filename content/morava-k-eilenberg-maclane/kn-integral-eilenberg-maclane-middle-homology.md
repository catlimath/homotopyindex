---
title: 'Pontryagin algebra of $K(\mathbb Z,q)$ in $K(n)$-homology below the top dimension'
kind: Homology
objects: [kn, em-spaces]
aliases:
  - 'Pontryagin algebra of K(Z,q) in Morava K-homology below the top dimension'
  - 'K(n)_* K(Z,q) for q <= n'
  - 'Morava K-homology of K(Z,3) at height 3'
  - 'Ravenel Wilson pth roots in the Pontryagin algebra'
  - 'Morava K homology of K(Z,3) at the prime 2'
related: [kn-integral-eilenberg-maclane-top-homology, kn-integral-eilenberg-maclane-bockstein-homology, kn-integral-eilenberg-maclane-cohomology, kn-two-middle-pontryagin]
names:
  - K(n)-homology of K(Z,q)
  - Morava K-homology of integral Eilenberg Mac Lane spaces
  - $K(n)$-homology of $K(\mathbb Z,q)$
  - Bockstein colimit for the integral Eilenberg Mac Lane Pontryagin ring
  - Morava K-homology of K(Z,q) below the top dimension
  - name: Pontryagin generators of K(3)_*K(Z,3) at three
    heading: Example. $K(3)_*K(\mathbb Z,3)$ at $p=3$
index:
  - Frobenius
  - nilpotence exponent
  - Pontryagin product
---

# $K(n)_*K(\mathbb Z,q)$ for $2\le q\le n$

## Answer

At odd primes the Pontryagin algebra is a tensor product of $\binom{n-1}{q-1}$ factors. Each has a class of $p$th power zero and an infinite sequence of successive $p$th roots, up to powers of $v_n$. At $p=2$, the Bocksteins identify the algebra with a direct limit of finite cyclic levels; no root presentation at $p=2$ is asserted here.

## Scope

Let $n\ge2$ and $2\le q\le n$. The product is induced by addition on $K(\mathbb Z,q)$. Write $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$.

## Result

At every prime, including $2$, the integral Bocksteins give
$$\varinjlim_r K(n)_*K(\mathbb Z/p^r,q-1)\ \xrightarrow{\ \cong\ }\ K(n)_*K(\mathbb Z,q).$$ {.primary}
The transition on coefficients sends $a\bmod p^r$ to $pa\bmod p^{r+1}$. For the finite levels at $p=2$ see the [two-primary Pontryagin calculation](#reference/morava-k-eilenberg-maclane?at=kn-two-middle-pontryagin). The [integral cup calculation](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-cohomology) gives the underlying groups in one degree at every prime.

**Odd primes.** For each $(q-1)$-element subset $S\subseteq\{0,\ldots,n-2\}$ take generators $t_{S,j}$ for $j\ge0$. Write $[a]_n$ for the residue of $a$ in $\{0,\ldots,n-1\}$. The graded Pontryagin algebra satisfies
$$\begin{aligned}
|t_{S,j}|&=2\sum_{s\in S}p^{[s-j]_n},\\
K(n)_*K(\mathbb Z,q)&\cong\bigotimes_S K(n)_*[t_{S,0},t_{S,1},\ldots]/\big(t_{S,0}^p,\ t_{S,j}^p-v_n^{\epsilon_{S,j}}t_{S,j-1}:j\ge1\big),\\
\epsilon_{S,j}&=\begin{cases}1,&[j-1]_n\in S,\\0,&[j-1]_n\notin S.\end{cases}
\end{aligned}$$ {.computation}
The tensor product over $K(n)_*$ describes the algebra only. The coproduct need not respect this decomposition.

## Details

### Example. $K(3)_*K(\mathbb Z,3)$ at $p=3$

The one factor comes from $S=\{0,1\}$. Its generators $t_0,t_1,t_2,t_3,\ldots$ have degrees $8,20,24,8,\ldots$, repeating every three terms. The first relations are
$$t_0^3=0,\qquad t_1^3=v_3t_0,\qquad t_2^3=v_3t_1,\qquad t_3^3=t_2,\qquad |v_3|=52.$$

### Choosing the classes at odd primes {.explanation}

For $S=\{s_1<\cdots<s_{q-1}\}$, the bottom class $t_{S,0}$ is the integral Bockstein image of $a_{(s_1)}\circ\cdots\circ a_{(s_{q-1})}$ from $K(\mathbb Z/p,q-1)$. Here $a_{(s)}\in K(n)_{2p^s}B(\mathbb Z/p)$ is dual to the $p^s$th power of the degree-two Euler class; the circle product is induced by ordinary cup product. With $v_n=1$, choose successive roots $t_{S,j}^p=t_{S,j-1}$ as in Ravenel–Wilson. To restore the integer grading, $p|t_{S,j}|-|t_{S,j-1}|$ is $|v_n|$ if a residue crosses from $n-1$ to $0$, and zero otherwise.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 12.1(a),(b), pp. 741–742, with the paper's $q$ equal to $q-1$ here; the preceding paragraph identifies the bottom classes. Equation (6.4), p. 713, defines each root algebra and its cyclic grading; Definition 4.2, p. 708, relates it to the integer grading. Corollary 12.2, p. 742, is the direct limit at odd primes.
- [Hopkins–Ravenel–Wilson · Morava Hopf algebras and spaces $K(n)$ equivalent to finite Postnikov systems](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hrw.pdf) — Theorem 4.14 and proof, author PDF p. 42, for the direct limit in cyclic grading and the $p$-local integral space.
- [Westerland · A higher chromatic analogue of the image of J](https://www-users.cse.umn.edu/~cwesterl/docs/imj.pdf) — §3.1, equation (3.1.2), p. 1048, for the Bockstein equivalence after $p$-completion.
