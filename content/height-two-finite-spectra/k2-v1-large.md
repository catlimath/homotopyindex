---
kind: Homotopy groups
objects:
  - kn
  - v-one
aliases:
  - K(2)-local V(1) at large odd primes
  - E(2)-localization of V(1) for primes at least five
  - Homotopy groups of the height-two Smith Toda complex
  - $\pi_*L_{K(2)}V(1)$ at $p\ge5$
  - $K(2)$-local homotopy of the Smith–Toda complex at $p\ge5$
  - Determinant and duality shifts of $\mathbb{S}/p$ and $V(1)$ at $p\ge5$
  - Determinant and duality shifts of the Moore and Smith–Toda spectra at $p\ge5$
  - Gross Hopkins dual of the mod p Moore spectrum and V(1) at large primes
  - K(2)-local determinant twist of V(0), V(1) and generalized Moore spectra
  - Brown Comenetz shift of M(1,p^k)
names:
  - K(2) local V(1) homotopy for p ≥ 5
  - height two local Smith Toda homotopy groups at large primes
  - one period of K(2)-local V(1) homotopy groups at the prime five
index:
  - v2-periodicity
  - Smith–Toda complex
  - zeta classes
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · $V(1)$ at $p\ge5$
title: $V(1)$ at $p\ge5$
---

# $V(1)$ at $p\ge5$

## Result

Let $V(1)=\mathbb S/(p,v_1)$ be the Smith–Toda complex obtained as the cofiber of the Adams self-map of $V(0)$. For $p\ge5$ we have

$$
\begin{aligned}
\pi_* L_{E(2)}V(1)&\cong \pi_* L_{K(2)}V(1)\\
&\cong \mathbb F_p[v_2^{\pm1}]
    \otimes \Lambda(\zeta)\otimes B,\\
B&=\mathbb F_p\{1,h_0,h_1,g_0,g_1,h_0g_1\}.
\end{aligned}
$$ {.primary}

Each $v_2$-period of length $D=2(p^2-1)$ contains twelve generators, six from $B$ and their $\zeta$ translates one stem lower. Writing $q=2(p-1)$, the stems of the six generators are

$$
\begin{aligned}
 |1|&=0,& |h_0g_1|&=-3,\\
 |h_0|&=q-1,& |h_1|&=-q-1,\\
 |g_0|&=q-2,& |g_1|&=-q-2.
\end{aligned}
$$

We use Behrens’s notation for the detecting classes. In particular, his $h_1$ is $v_2^{-1}$ times the class sometimes called $h_1$ in stem $pq-1$.

## Details

### Explanation {.explanation}

Since $V(1)$ is rationally trivial and $K(1)$-acyclic, its $E(1)$-localization vanishes. Chromatic fracture then gives $L_{E(2)}V(1)\simeq L_{K(2)}V(1)$.

For Morava $E$-theory $E=E_2$ we have $E_*V(1)=E_*/(p,v_1)$. In Ravenel’s calculation of the stabilizer cohomology with these coefficients, the internal degrees are divisible by $q$ and the filtrations range from $0$ to $4$. Since $q\ge8$, there is no room for differentials in the descent spectral sequence, and each stem occurs in at most one filtration. Thus there are no additive extensions, and subtracting filtration from internal degree gives the stems above.

### Example. $p=5$

In a period of length $48$, the groups in stems $6$ and $-10$ both have rank two over $\mathbb F_5$, with bases $g_0,\zeta h_0$ and $g_1,\zeta h_1$, respectively.

## Sources

- [Ravenel · The cohomology of the Morava stabilizer algebras (1977)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/cohom.pdf#page=7) — Theorem 3.2.
- [Behrens · The homotopy groups of $S_{E(2)}$ at $p\ge5$ revisited (2012)](https://arxiv.org/pdf/1002.0807#page=4) — conventions at the end of §1 and Theorem 2.1.
- [Hovey and Strickland · Morava $K$-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn-private.pdf#page=85) — §15.2, pp. 76–77, for the passage to homotopy groups.
