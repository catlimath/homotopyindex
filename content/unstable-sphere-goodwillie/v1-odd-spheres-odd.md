---
title: 'Odd-primary $v_1$-periodic homotopy groups of odd spheres'
display: '$v_1^{-1}\pi_*(S^{2m+1};p)$'
kind: Homotopy groups
objects: [sphere]
aliases:
  - 'v1-periodic homotopy groups of odd spheres'
  - 'unstable v1-periodic homotopy of spheres at odd primes'
  - 'Thompson v1-periodic homotopy of an unstable sphere'
related: [goodwillie-sphere-odd-layers]
names:
  - odd-primary v1-periodic homotopy of spheres of odd dimension
  - v1^-1 π_*(S^(2m+1)) at odd primes
  - name: comparison of ordinary and v1-periodic groups of S^5 in low degrees at 3
    heading: Example. $S^3$ and $S^5$ at $p=3$
index:
  - Adams module
  - Pontryagin duality
  - image of J
  - v1-periodic homotopy exponent
---

# $v_1$-periodic homotopy groups at odd primes

## Result

For an odd prime $p$ and $m\ge1$, the [height-one calculation](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-periodic&heading=The+boundary+at+height+one) gives the same completed $E_1$-homology in every even degree. To compute the individual $v_1$-periodic homotopy groups one must also take account of the Adams operations.

Write $q=2(p-1)$ and let $\nu_p$ be the $p$-adic valuation, with $\nu_p(0)=\infty$. In the Davis–Mahowald convention, Thompson’s calculation gives
$$v_1^{-1}\pi_j(S^{2m+1};p)\cong
\begin{cases}
\mathbb Z/p^{\min(m,\,1+\nu_p(i))}&j=2m+qi-\epsilon,\quad i\in\mathbb Z,\quad\epsilon\in\{0,1\},\\
0&\text{otherwise}.
\end{cases}$$ {.primary}
Here $v_1^{-1}\pi_j$ is the direct limit of the $v_1$-periodic groups with coefficients in $\mathbb Z/p^e$ in degree $j+1$. For $i=0$ both groups have order $p^m$.

For $i\ge1$ the even degree $2m+qi$ is stem $qi-1$ of $S^{2m+1}$. When $m\ge1+\nu_p(i)$ the order $p^{1+\nu_p(i)}$ agrees with the $p$-primary part of [the image of $J$](#reference/periodic-stable-families?at=image-j-bernoulli) in that stem. The odd partner, in degree $2m+qi-1$, has no image-of-$J$ counterpart.

## Coverage

Additive groups in every degree for every odd sphere $S^{2m+1}$, $m\ge1$, at every odd prime. No generators, compositions or comparison with $\pi_*\Phi_1$ gradings.

## Details

### Derivation from the Adams module {.explanation}

For $X=S^{2m+1}$ at an odd prime, Davis uses Bousfield’s theorem to identify $v_1^{-1}\pi_{2t}(X;p)$ and $v_1^{-1}\pi_{2t-1}(X;p)$ as the Pontryagin duals of the cokernel and kernel of $\phi_t=\psi^r-r^t$ on $PK^1(X;\widehat{\mathbb Z}_p)/\operatorname{im}\psi^p$. Here $r$ generates $(\mathbb Z/p^2)^\times$. Davis normalizes the operations on $K^1$ so that $\psi^k$ on $K^1(X)$ is $\psi^k/k$ on $K^{-1}(X)=\widetilde K^0(\Sigma X)$. In this convention the Adams module of $S^{2m+1}$ is $\widehat{\mathbb Z}_p$ with $\psi^k=k^m$; the corresponding class in $\widetilde K^0(S^{2m+2})$ has $\psi^k=k^{m+1}$. Thus the quotient is $\mathbb Z/p^m$ and $\phi_t$ is multiplication by $r^m-r^t$. Both kernel and cokernel are $\mathbb Z/p^{\min(m,\nu_p(r^m-r^t))}$. The valuation is $0$ unless $t=m+(p-1)i$. In that case $r^{p-1}=1+pu$ with $u$ a $p$-adic unit, so $\nu_p(r^m-r^t)=\nu_p\bigl((1+pu)^i-1\bigr)=1+\nu_p(i)$. Setting $2t=2m+qi$ gives the result.

### Example. $S^3$ and $S^5$ at $p=3$

Here $q=4$. As $i$ increases from $1$ to $3$ the order of each group increases for $S^5$ and stays the same for $S^3$.
$$\begin{array}{c|cc|cc}
i&j\ (S^3)&\text{order}&j\ (S^5)&\text{order}\\\hline
0&2,1&3&4,3&9\\
1&6,5&3&8,7&3\\
3&14,13&3&16,15&9
\end{array}$$
For $i=1$, the groups in even degree agree with the $3$-primary parts of [$\pi_6S^3\cong\mathbb Z/12$](#reference/spheres?table=unstable&degree=6&dimension=3) and [$\pi_8S^5\cong\mathbb Z/24$](#reference/spheres?table=unstable&degree=8&dimension=5). In contrast, $\pi_5S^3\cong\mathbb Z/2$, and the ordinary groups of $S^5$ in degrees $4$ and $3$ vanish.

## Sources

- [Davis · From representation theory to homotopy groups](https://arxiv.org/abs/math/9812057) — Theorem 4.1: Bousfield's presentation of $v_1^{-1}\pi_{2t}$ and $v_1^{-1}\pi_{2t-1}$; display (5.7) in the proof of Proposition 5.5: the groups of $S^{2m+1}$, using $PK^1(S^{2m+1};\widehat{\mathbb Z}_p)$ cyclic with $\psi^k=k^m$.
- [Davis · Homotopy type and v₁-periodic homotopy groups of p-compact groups](https://www.lehigh.edu/~dmd1/pcpt.pdf) — §2, author’s PDF p. 3: the groups of odd spheres are originally due to Thompson at odd primes; proof of Theorem 4.9, p. 21: $\psi^k$ on $K^1$ is $\psi^k/k$ on $K^{-1}$.
- [Thompson · The v₁-periodic homotopy groups of an unstable sphere at odd primes](https://doi.org/10.2307/2001253) — Trans. Amer. Math. Soc. 319 (1990), pp. 535–559: the original computation; the statement used above is taken from Davis.
- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Example 8.2 for the degree convention in the direct limit.
