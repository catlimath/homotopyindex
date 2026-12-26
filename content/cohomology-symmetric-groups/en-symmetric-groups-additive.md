---
kind: Cohomology
browse: homology
objects: [en, bsigma]
aliases:
  - 'Additive $E_n$-cohomology and completed $E_n$-homology of $B\Sigma_m$'
  - '$E_n$-cohomology and completed $E_n$-homology of symmetric groups'
  - 'Morava E-cohomology and completed Morava E-homology of symmetric groups'
  - 'Additive Morava $E$-cohomology and completed homology of $B\Sigma_m$'
  - 'Morava E cohomology of symmetric groups'
  - 'Strickland symmetric groups additive rank'
  - 'full rank before quotienting by transfers'
related: [en-symmetric-groups-completed-dual, en-sym-prime-full-ring, en-sigma-transfer]
names:
  - Morava E cohomology rank of a symmetric group
  - additive E_n^*(BΣ_m)
  - The rank of $E_n^0(B\Sigma_m)$
index:
  - generalized characters
  - open subgroups of Z_p^n
  - transitive group action
  - transfer ideal
---

# $E_n^*(B\Sigma_m)$ as a graded module

## Result

Let $E=E_n$ be Morava $E$-theory of height $n\ge1$ at $p$. For $m\ge0$, as graded $E_*$-modules,
$$\begin{gathered}
E^*(B\Sigma_m)\cong E_*^{\oplus N_m},\\
N_m=[t^m]\prod_{k\ge0}(1-t^{p^k})^{-c_k},\qquad
c_k=\prod_{i=1}^{n-1}\frac{p^{k+i}-1}{p^i-1}.
\end{gathered}$$ {.primary}

The rank $N_m$ counts continuous $\mathbb Z_p^n$-actions on $m$ letters up to isomorphism.

## Details

### Counting the orbits {.explanation}

Each orbit of size $p^k$ is the quotient by one of the $c_k$ open subgroups of index $p^k$. Each orbit type can occur with arbitrary multiplicity.

### Example. Four letters

At $p=n=2$ the possible orbit sizes are $1,2,4$ with $c_0=1$, $c_1=3$, and $c_2=7$. The multisets of types with sizes $1+1+1+1$, $2+1+1$, $2+2$, and $4$ give rank $1+3+6+7=17$.

### Classes restricting to zero on proper blocks

Let $E=E_n$ at $p$ and $m\ge1$. In $E^0(B\Sigma_m)$ let $I_m$ be the ideal of [Young transfers](#reference/morava-e-finite-subgroups?at=en-sigma-transfer) and let
$$J_m=\bigcap_{0<i<m}\ker\Bigl(E^0(B\Sigma_m)\xrightarrow{\mathrm{res}} E^0(B(\Sigma_i\times\Sigma_{m-i}))\Bigr).$$

Let $e_m=e_E(\overline\rho_m)$ be the Euler class of the reduced complex permutation representation in a degree-zero coordinate. Multiplication by $e_m$ gives an isomorphism of $E^0(B\Sigma_m)$-modules
$$\begin{aligned}
E^0(B\Sigma_m)/I_m &\xrightarrow{\sim} J_m\\
u\bmod I_m&\longmapsto u e_m.
\end{aligned}$$ {.computation}

Both modules have rank $c_k$ for $m=p^k$ and are zero otherwise. In particular, for $p=n=2$ and $m=4$ the transfer quotient has rank $7$, counting just the transitive actions among the $17$ isomorphism classes.

## Sources

- [Strickland · Morava E-theory of symmetric groups](https://arxiv.org/pdf/math/9801125) — §2 for completed homology; Definition 3.1 and Theorem 3.2, p. 3, give the transitive orbit counts, full rank and parity. The coefficient product groups the finite actions by their transitive orbits. Proposition 3.7 and Corollary 3.8, p. 5, give the local norm and duality. See also Definition 8.4 and Theorems 8.5–8.6 (p. 12) for the kernels of restriction and Euler multiplication.
