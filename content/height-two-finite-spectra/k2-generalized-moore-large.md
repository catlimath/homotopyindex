---
kind: Homotopy groups
objects:
  - moore
  - v-one
  - kn
aliases:
  - Generalized Moore spectrum M(1,N) at height two
  - 'Adams self-map cofiber: projection and boundary in homotopy'
  - Bockstein of the Smith Toda complex
  - $\pi_* L_{K(2)}\mathbb{S}/(p,v_1^N)$ and its cofiber maps
  - Homotopy groups of $L_{K(2)}\mathbb{S}/(p,v_1^N)$ and the two cofiber maps at $p\ge5$
related:
  - k2-moore-large
  - k2-v1-large
names:
  - K(2) local generalized Moore spectrum for powers of v1 at p ≥ 5
  - cofiber maps of L_K(2)S/(p,v1^N) at large primes
  - K(2)-local boundary homomorphism from V(1) to the shifted Moore spectrum for p≥5
  - boundary on v_2^5 for height two generalized Moore spectra at 5
  - E(2)-local maps in the cofiber sequence for a power of the Adams self map at p≥5
index:
  - generalized Moore spectrum
  - v1-torsion
  - cobar complex
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · $\mathbb S/(p,v_1^N)$ at $p\ge5$
title: $\mathbb S/(p,v_1^N)$ at $p\ge5$
---

# $\mathbb S/(p,v_1^N)$ at $p\ge5$

## Result

Let $p\ge5$, $q=2(p-1)$, and $N\ge1$. Form $M_N=\mathbb S/(p,v_1^N)$ by taking the cofiber of the $N$th iterate of the Adams self-map of $V(0)$. Since $M_N$ has type two, $L_{E(2)}M_N\simeq L_{K(2)}M_N$.

For any $k\ge0$ with $p^k\ge N$, the local $v_2^{p^k}$ equivalence gives a period $2(p^2-1)p^k$. Thus one may reduce the stem modulo this number.

Each finite $v_1$-tower of length $\ell$ starting in stem $b$ in [$\pi_* L_{K(2)}V(0)$](#reference/height-two-finite-spectra?at=k2-moore-large) contributes a copy of $\mathbb F_p$ to the localized homotopy of $M_N$ in each of the stems
$$
\begin{gathered}
 b+iq,\\
 b+\max(N,\ell)q+1+iq,\\
  0\le i<\min(N,\ell).
\end{gathered}
$$ {.primary}

For each row of the Moore table apply the formula twice, first with $b=|x|+2(p^2-1)m-q\ell-1$ and then with $b-1$ for the $\zeta$ translate. For the four free towers starting at $b=0,q-1,-1,q-2$, only the first range occurs, with $0\le i<N$. Take the direct sum of all contributions, counting repeated stems with multiplicity.

## Details

### Explanation {.explanation}

Writing $H=\pi_*L_{K(2)}V(0)$, we have a short exact sequence from the cofiber sequence
$$
\begin{aligned}
0\longrightarrow H/v_1^NH
 &\longrightarrow \pi_*L_{K(2)}M_N\\
 &\longrightarrow \Sigma^{Nq+1}\ker(v_1^N\mid H)
 \longrightarrow 0.
\end{aligned}
$$
In the quotient we retain the first $N$ classes of each tower, or the whole tower if it is shorter. In the kernel we retain the last $\min(N,\ell)$ classes of each finite tower. The first of these lies in stem $b+\max(0,\ell-N)q$, which becomes $b+\max(N,\ell)q+1$ after the shift by $Nq+1$.

The $E(2)$-based Adams spectral sequence for $M_N$ has coefficients $E(2)_*/(p,v_1^N)$, internal degrees divisible by $q$, and filtration at most six. Since $q\ge8$, each stem occurs in at most one filtration. Thus $p$ kills the homotopy groups and the sequence splits additively.

The two unit maps of the $E(2)$ Hopf algebroid agree on $v_2$ modulo $(p,v_1)$. Raising to the $p^k$th power gives agreement modulo $(p,v_1^{p^k})$. For $N\le p^k$, multiplication by $v_2^{p^k}$ therefore gives a comodule isomorphism from the shifted homology of $M_N$ to itself. Both comodules are concentrated in degrees divisible by $q>6$, so Pstrągowski’s Lemma 2.12 realizes this isomorphism by a local equivalence.

### Looking up a stem {.paragraph}

For stem $d$ the [finite search in the Moore table](#reference/height-two-finite-spectra?at=k2-moore-large) applies twice. In stem $d$, the quotient counts classes among the first $N$ positions of each tower, including free towers. In stem $d-Nq-1$, the kernel counts classes among the last $N$ positions of each finite tower. A tower shorter than $N$ contributes all its positions to each search.

### Example. A length-five tower at $p=5$

For $x=1$ and $s=n=1$ we have $m=5$ and $\ell=5$, so the tower starts in stem $5\cdot48-5\cdot8-1=199$. For $N=2$ the quotient contributes in stems $199,207$ and the shifted kernel in stems $240,248$. The $\zeta$ translate contributes in each of these four stems shifted down by one.

For $N=2$ the period above is $240$. Stems $0$ and $240$ each have rank one. In stem $48$ the rank is zero, so the period $48$ of $V(1)$ does not suffice here.

## Sources

- [Hovey and Strickland · Morava $K$-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn-private.pdf#page=85) — §15.2, pp. 76–77, including the calculation with $\min(N,\ell)$. The two degree ranges follow from the cofiber sequence.
- [Pstrągowski · Chromatic homotopy theory is algebraic when $p>n^2+n+1$ (2018)](https://arxiv.org/pdf/1810.12250#page=7) — Theorem 2.4 and Lemma 2.12. For the lemma the bound is $2p-2>n^2+n$, which holds at height two for $p\ge5$.
