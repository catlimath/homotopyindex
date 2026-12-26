---
kind: Homology
objects: [bsu, e-bsu]
crossReferenceTitle: 'Choosing polynomial generators of $E_*(BSU)$'
related: [bsu-cocycle, bsu-bu-homology]
names:
  - BSU d_k
  - Polynomial generators for BSU homology
  - Bézout formula for BSU homology
  - Change of generators in BSU homology
  - name: H_*(BSU; F_p)
    heading: Generators in characteristic $p$
  - name: mod p homology generators of BSU
    heading: Generators in characteristic $p$
  - name: Change from cocycle to polynomial generators in E-homology of BSU through degree eight
    heading: Example. Changing generators in degrees four, six, and eight
index:
  - Bézout coefficients
---

# Choosing polynomial generators

## Result

For complex-oriented $E$, let $b_{i,j}$ be the [cocycle generators](#reference/homology-bsu?at=bsu-cocycle) of $E_*(BSU)$ associated to $(1-L_1)(1-L_2)$. For each $k\ge2$, choose integers $n_k^i$ satisfying
$$\sum_{i=1}^{k-1}n_k^i\binom{k}{i}=\gcd_{1\le i<k}\binom{k}{i}.$$
The classes
$$d_k=\sum_{i=1}^{k-1}n_k^i\,b_{i,k-i},\qquad |d_k|=2k,$$ {.primary}
freely generate $E_*(BSU)$ over $E_*$ under Whitney sum.

## Details

### Example. Changing generators in degrees four, six, and eight

In terms of the [cocycle generators](#reference/homology-bsu?at=bsu-cocycle), one choice is
$$\begin{aligned}
d_2&=b_{1,1},\qquad d_3=b_{1,2},\qquad d_4=b_{2,2}-b_{1,3}.
\end{aligned}$$
Conversely, with $a_{11}=[xy](x+_E y)$ and $a_{12}=[xy^2](x+_E y)$,
$$\begin{aligned}
b_{1,3}&=2d_4-d_2^2-a_{11}d_3-a_{12}d_2,\\
b_{2,2}&=3d_4-d_2^2-a_{11}d_3-a_{12}d_2.
\end{aligned}$$

### Explanation {.explanation}

The coefficient of $xyz^2$ in the cocycle identity gives
$$2b_{2,2}-3b_{1,3}=d_2^2+a_{11}d_3+a_{12}d_2.$$
Together with $d_4=b_{2,2}-b_{1,3}$ this gives the two inverse formulas.

### Generators in characteristic $p$ {.aside}

Let $E$ be complex oriented with $E_0$ of prime characteristic $p$. One can choose a single [cocycle generator](#reference/homology-bsu?at=bsu-cocycle) in each degree $2k$ for $k\ge2$. The classes
$$b_{i,k-i},\qquad i=\begin{cases}
p^{s-1}&k=p^s,\ s\ge1,\\
p^{\nu_p(k)}&\text{otherwise},
\end{cases}$$
freely generate $E_*(BSU)$ over $E_*$, where $\nu_p(k)$ is the $p$-adic valuation.

### Explanation {.explanation}

Let $g=\gcd_{1\le j<k}\binom{k}{j}$. For $k=p^s$, the binomial coefficient $\binom{k}{p^{s-1}}$ is divisible by $p$ exactly once and $g=p$. Otherwise $\binom{k}{p^{\nu_p(k)}}$ is prime to $p$ by Lucas’s theorem.

Thus $\binom{k}{i}/g$ is a unit modulo $p$. Choosing an inverse $a$ modulo $p$ makes $1-a\binom{k}{i}/g$ a multiple of $p$. Since the normalized binomial coefficients have gcd $1$, this difference is an integral linear combination of them with all coefficients divisible by $p$. Hence we can choose $d_k=a b_{i,k-i}$ in $E_*(BSU)$.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — Theorem 1.1, equations (1)–(3), and §3, Lemma 3.9. The argument in characteristic $p$ also covers powers of primes other than $p$.
