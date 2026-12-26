---
kind: Homotopy groups
objects:
  - kn
  - moore
  - johnson-wilson
legacy: proposal
aliases:
  - The K(2)-local mod p Moore spectrum
  - K(2)-local V(0) at large primes
  - Shimomura v1 Bockstein
  - K(2)-local mod p Moore spectrum generator stems
  - $\pi_*L_{K(2)}(\mathbb{S}/p)$ at $p\ge5$
  - $K(2)$-local homotopy of the mod-$p$ Moore spectrum at $p\ge5$
  - $\pi_*L_{E(2)}(\mathbb{S}/p)$ at $p\ge5$
  - $E(2)$-local homotopy of the mod-$p$ Moore spectrum at $p\ge5$
  - Uncompleted L2 Moore spectrum at large odd primes
  - Johnson Wilson localization of V(0)
  - E(2) local Moore spectrum comparison map
names:
  - K(2) local V(0) at p ≥ 5
  - K(2) local mod p Moore spectrum homotopy at large primes
  - homotopy groups of the K(2)-local mod 5 Moore spectrum in degrees 198 and 199
  - E(2) local V(0) at p ≥ 5
  - E(2) local mod p Moore spectrum homotopy at large primes
  - kernel of the E(2) to K(2) localization map on Moore spectrum homotopy at p≥5
  - E(2) to K(2) local Moore spectrum comparison in stem -3 at 5
index:
  - v1-torsion
  - Smith–Toda complex
  - zeta classes
  - chromatic spectral sequence
  - chromatic localization
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · $V(0)$ at $p\ge5$
title: $V(0)$ at $p\ge5$
---

# $V(0)$ at $p\ge5$

## Result

For $V(0)=\mathbb S/p$ the finite $v_1$-towers are the same in both localizations. Writing $T$ for their sum, we have isomorphisms of graded $\mathbb F_p[v_1]$-modules

$$
\begin{aligned}
\pi_*L_{E(2)}V(0)
 &\cong A\oplus\Sigma^{-2}A^-\oplus T,\\
\pi_*L_{K(2)}V(0)
 &\cong A\oplus\Sigma^{-1}A\oplus T.
\end{aligned}
$$ {.primary}

The [height-one groups](#reference/height-one-moore-spectrum?at=k1-local-moore) give a submodule $A$ and a quotient $A^-$,

$$
\begin{aligned}
 A&=\mathbb F_p[v_1]\{1,h_0\},\\
 A^-&=A[v_1^{-1}]/A.
\end{aligned}
$$

The comparison from $E(2)$ to $K(2)$ kills exactly $\Sigma^{-2}A^-$. It identifies the copies of $A$ and $T$ with compatible choices of generators. In $A^-$ the powers of $v_1$ are strictly negative, so $v_1$ kills both $v_1^{-1}$ and $v_1^{-1}h_0$.

Put $q=2(p-1)$ and $D=(p+1)q$. The bottom cell $1$ has degree zero, $|h_0|=q-1$, and $|v_1|=q$. The summand $\Sigma^{-2}A^-$ contributes in stems $-qj-2$ and $q(1-j)-3$ for $j\ge1$. In the $K(2)$-local groups we have instead the $\zeta$ translates of $A$, with $|\zeta|=-1$.

A finite tower of length $\ell$ in the table consists of classes $x_{m/j}$ in stems
$$
|x_{m/j}|=|x|+Dm-qj-1,\qquad 1\le j\le\ell.
$$
Starting at $j=\ell$, each multiplication by $v_1$ decreases $j$ by one until we reach $x_{m/1}$, which $v_1$ kills.

As for [$V(1)$](#reference/height-two-finite-spectra?at=k2-v1-large), the labels $1,h_0,h_1,g_0,g_1$ have stems $0,q-1,-q-1,q-2,-q-2$, respectively. For the exponents and lengths we use
$$
\begin{aligned}
R_n&=(p^n-1)/(p-1),& A_n&=(p+1)R_n,\\
a_0&=1,& a_n&=(p+1)p^{n-1}-1\quad(n\ge1).
\end{aligned}
$$

## Table

Each tower contributes to $T$ together with its $\zeta$ translate one stem lower. Here $s\in\mathbb Z$ and congruences are modulo $p$. The index $n\ge0$ varies only in rows displaying it. The $h_1$ and $g_0$ rows depend on $s$ alone.

Data: [k2-moore-large.csv](k2-moore-large.csv)

## Details

### Boundary and reduction {.paragraph}

In the $K(2)$-local cofiber sequence write $\rho$ for reduction from $V(0)$ to $V(1)$ and $\partial$ for the boundary of degree $-q-1$. The tower labeled by $u=v_2^m x$ has top $\partial u=x_{m/1}$ up to a unit. For the bottom choose $z=x_{m/\ell}$ with
$$
v_1^{\ell-1}z=\partial u.
$$
Its reduction $\rho z$ represents the target of the length-$\ell$ Bockstein on $u$, with the factor $v_1^\ell$ removed. A different choice changes $\rho z$ by the reduction of a class killed by $v_1^{\ell-1}$. All higher positions of the tower reduce to zero.

Up to units and powers of $v_2$, a source with $x=1$ targets $h_1$ for $n=0$ and $h_0$ for $n\ge1$. The other targets are
$$
h_0\mapsto g_1,\quad h_1\mapsto g_0,\quad
g_0,g_1\mapsto h_0g_1.
$$
The power of $v_2$ is determined by the stem $|z|=|u|-\ell q-1$. For a $\zeta$ translate, translate both source and target.

### Looking up a stem {.paragraph}

To find the contribution of a row to stem $d$, take $\epsilon=0$ for the indicated tower and $\epsilon=1$ for its $\zeta$ translate. Each integral solution of
$$
j=(p+1)m-t,\qquad
t=\frac{d+1+\epsilon-|x|}{q},\qquad 1\le j\le\ell
$$
contributes one copy of $\mathbb F_p$. If $t$ is not integral there is no contribution. For $n\ge1$ we need only check $p^{n-1}\le |t|$, and for each $n$ the inequalities on $j$ restrict $s$ to a finite interval.

### Explanation {.explanation}

In Behrens’s $v_1$-Bockstein calculation, $x_{m/j}$ is detected by $v_2^m x/v_1^j$. This fraction names a Bockstein class and can require correction terms in a cocycle representative. The exact couple computes the length-$\ell$ differential by dividing the boundary by $v_1^{\ell-1}$ and then reducing. This gives the two ends of the tower from Behrens’s Theorem 3.2.

The shift by $-1$ in the stem formula comes from passing to the monochromatic layer of $V(0)$. The finite towers in $X,Y_0,Y,Y_1,G$ and their $\zeta$ translates give $T$. The last two rows distinguish $n=0$ from $n\ge1$ in $G$.

In the calculation of $L_{E(2)}V(0)$, the chromatic differential takes the negative powers of $v_1$ in the height-one groups onto the two infinite denominator families $X_\infty,Y_\infty$. Their $\zeta$ translates survive, and the degree of $\zeta$ together with the monochromatic shift gives $\Sigma^{-2}A^-$. For $L_{K(2)}V(0)$ one takes the inverse limit over the [cofibers of $v_1^N$](#reference/height-two-finite-spectra?at=k2-generalized-moore-large), obtaining free towers on $1,h_0$ and their $\zeta$ translates.

Each cofiber has finite groups in every stem, so the inverse limit has no $\lim^1$ term. By exactness, the kernel of the map to the $N$th cofiber is the image of $v_1^N$. The intersection of these images is precisely $\Sigma^{-2}A^-$, since each of its classes is divisible by every power of $v_1$, while no nonzero element of $A\oplus T$ is. Hence comparison is injective on the finite towers and identifies them with all the $v_1$-torsion on the $K(2)$-local side.

To see why the search for $n$ terminates, write $t=(p+1)m-j$. When $n\ge1$ and $s\ne0$, the table gives $|m|\ge p^n-p^{n-1}$ and $\ell\le 2p^n$, so $|t|\ge(p+1)|m|-\ell\ge p^{n-1}$. When $s=0$ and $n\ge2$, either $m=-p^{n-2}$ or $m=-R_{n-1}$, and in both cases $|t|=(p+1)|m|+j\ge p^{n-1}$. For $s=0$ and $n=1$ we have $m=0$ and $|t|=j\ge1$.

### Example. Comparing the two groups in stem $-3$

Only the $g_0$ row with $s=0$ contributes to $T$ in stem $-3$. Its $\zeta$ translate lies in stem $-4$. The $E(2)$-local group in stem $-3$ also contains the shifted $v_1^{-1}h_0$ from $A^-$, so
$$
\pi_{-3}L_{E(2)}V(0)\cong\mathbb F_p^2,\qquad
\pi_{-3}L_{K(2)}V(0)\cong\mathbb F_p.
$$

Comparison kills the shifted $v_1^{-1}h_0$ and carries $(g_0)_{0/1}$ to a generator.

### Example. The boundary of $\zeta$

In stem $-1$ of $V(1)$ the class $\zeta$ lifts from $L_{K(2)}V(0)$, so its $K(2)$-local boundary vanishes. But $\pi_{-1}L_{E(2)}V(0)=0$. Its $E(2)$-local boundary is therefore nonzero. By naturality it lies in the comparison kernel in stem $-q-2$, where it spans the shifted $v_1^{-1}$ line.

### Example. The boundary of $v_2^5$ at $p=5$

In the $K(2)$-local sequence, $v_2^5$ in stem $240$ has boundary $1_{5/1}$ in stem $231$ up to a unit. The bottom $1_{5/5}$ lies in stem $199$ and reduces to a unit multiple of $v_2^4 h_0$.

## Sources

- [Behrens · The homotopy groups of $S_{E(2)}$ at $p\ge5$ revisited (2012)](https://arxiv.org/pdf/1002.0807#page=9) — Theorem 3.2 on p. 5, the description of the boundary on p. 7, the warning on p. 8, Theorem 3.3, and Theorems 7.4–7.5 on pp. 26–27. The table reindexes these families by stem.
- [Hovey and Strickland · Morava $K$-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn-private.pdf#page=85) — §15.2, pp. 76–79, especially Proposition 15.2 and its proof.
