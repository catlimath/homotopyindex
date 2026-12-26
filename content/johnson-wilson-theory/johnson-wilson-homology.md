---
kind: Homology
objects:
  - johnson-wilson
  - bp
names:
  - E(n) homology of X
  - Landweber exactness of E(n)
crossReferenceTitle: Johnson–Wilson theory $E(n)$ · $E(n)$-homology from $\mathrm{BP}$-homology
title: $E(n)$-homology from $\mathrm{BP}$-homology
---

# $E(n)$-homology from $\mathrm{BP}$-homology

## Result

Fix a prime $p$ and $n\ge 1$. For every spectrum $X$ there is a natural isomorphism of graded $E(n)_*$-modules

$$
\begin{aligned}
E(n)_*(X)
 &\cong \mathrm{BP}_*(X)\otimes_{\mathrm{BP}_*}E(n)_*\\
 &\cong \big(\mathrm{BP}_*(X)/(v_{n+1},v_{n+2},\ldots)\big)[v_n^{-1}].
\end{aligned}
$$ {.primary}

Here we use the [Hazewinkel generators](#reference/brown-peterson-coefficients?at=bp-hazewinkel) $v_i$ to describe the coefficient map $\mathrm{BP}_*\to E(n)_*$.

## Details

### Explanation {.explanation}

By the Landweber exact functor theorem it suffices to check that multiplication by $v_i$ is injective on $E(n)_*/I_i$ for every $i\ge 0$, where $v_0=p$, $I_0=0$, and $I_i=(v_0,\ldots,v_{i-1})$ for $i>0$. For $i<n$ the quotient is a domain in which $v_i$ is nonzero. Since $v_n$ is a unit, multiplication by $v_n$ is an isomorphism for $i=n$ and the quotients themselves vanish for $i>n$.

### Before inverting $v_n$ {.paragraph}

The truncated coefficient ring is $\mathrm{BP}\langle n\rangle_*=\mathbb Z_{(p)}[v_1,\ldots,v_n]$. For a finite complex $X$ the natural map

$$
\mathrm{BP}_*(X)\otimes_{\mathrm{BP}_*}\mathrm{BP}\langle n\rangle_*
\longrightarrow \mathrm{BP}\langle n\rangle_*(X)
$$

is an isomorphism precisely when $\mathrm{BP}_*(X)$ has projective dimension at most $n+1$ over $\mathrm{BP}_*$.

### Example. Quotients by height ideals

Suppose $\mathrm{BP}_*(X)\cong\mathrm{BP}_*/I_k$ as graded $\mathrm{BP}_*$-modules, where $I_k=(p,v_1,\ldots,v_{k-1})$ for some $k\ge 1$. Then $E(n)_*(X)\cong E(n)_*/I_k$, so

$$
E(n)_*(X)\cong
\begin{cases}
\mathbb F_p[v_i\mid k\le i<n][v_n^{\pm1}] & 1\le k\le n,\\
0 & k>n.
\end{cases}
$$

Indeed, if $k>n$ then $I_k$ contains $v_n$, which is a unit in $E(n)_*$.

## Sources

- [Johnson and Wilson · Projective dimension and Brown–Peterson homology (1973)](https://math.jhu.edu/~wsw/papers2/math/03-proj-dim-J1W-1973.pdf#page=21) — Proposition 5.12 and Remark 5.13, with $T_n$ the powers of their $x_n$
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=136) — §4.2, p. 116, for the Landweber exactness test
