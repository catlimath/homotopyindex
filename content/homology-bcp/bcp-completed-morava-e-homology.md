---
kind: Homology
objects: [bcp, en, e-bcp]
aliases: ['Completed Morava $E$-homology $E^\vee_*(BC_p)$', 'completed Morava E homology of BC_p', 'E^vee_*(BC_p)', 'E_0^vee BCp', 'K(n)-local E-homology of the cyclic group']
related: [bcp-en-cohomology, en-eilenberg-maclane-completed-homology, bcp-general-homology]
names:
  - 'Completed $E_n$-homology of $BC_p$'
  - 'completed Morava E homology of BC_{p^r}'
  - completed Lubin Tate homology of a cyclic group of prime order
  - completed Morava E homology of BC_p
index:
  - term: Pontryagin product
    principal: true
  - p-series
  - Weierstrass preparation theorem
  - Kronecker pairing
---

# Completed $E_n$-homology of $BC_{p^r}$

## Answer

The completed homology is free of rank $p^{rn}$ over $E_*$ and vanishes in odd degrees.

## Scope

Let $E=E_n$ be a height-$n$ Lubin–Tate theory at $p$, with $n\ge1$ and $R=\pi_0E$. We compute $E^\vee_*X=\pi_*L_{K(n)}(E\otimes\Sigma^\infty_+X)$.

## Result

Choose a degree-zero coordinate $t$ with formal group law $F$. For a faithful character $\chi\colon BC_{p^r}\to BS^1$, put $z=\chi^*t$ and write
$$A=E^0(BC_{p^r})=R[[z]]/([p^r]_F(z)).$$

For the degree-zero basis $\epsilon_i$ dual to $1,z,\ldots,z^{p^{rn}-1}$ we have
$$\begin{aligned}
E^\vee_0(BC_{p^r})&\cong\operatorname{Hom}_R(A,R),\\
E^\vee_*(BC_{p^r})&\cong E_*\{\epsilon_0,\ldots,\epsilon_{p^{rn}-1}\}.
\end{aligned}$$ {.primary}

The Pontryagin product of $\phi,\psi\in\operatorname{Hom}_R(A,R)$ is given by
$$(\phi\psi)(h)=(\phi\otimes\psi)\bigl(h(z_1+_F z_2)\bigr),$$ {.computation}
where $h\in A$, $z_1=z\otimes1$ and $z_2=1\otimes z$ in $A\otimes_R A$.

The [Gysin sequence for uncompleted homology](#reference/homology-bcp?at=bcp-general-homology) involves the kernel and cokernel of cap product with $[p^r]_F(t)$.

## Details

### Explanation {.explanation}

Weierstrass preparation gives the displayed basis of $A$, so Kronecker duality identifies completed homology with its periodic dual. Under the Künneth isomorphism $E^0(BC_{p^r}\times BC_{p^r})\cong A\otimes_R A$, addition pulls $z$ back to $z_1+_F z_2$. Dualizing gives the product, while dualizing multiplication in $A$ gives the coproduct.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories (2000)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5, Proposition 5.2, Lemma 5.7 and Corollary 5.8: Weierstrass basis, faithful character and cyclic cohomology, for cyclic groups of order $p^r$; Lemma 5.9 and Corollary 5.11 give the Künneth isomorphism.
- [Strickland · Morava E-theory of symmetric groups (1998)](https://arxiv.org/pdf/math/9801125) — §2 for completed homology; Corollary 3.8 and its proof: Kronecker duality for finite groups with free $E$-cohomology. Apply it to $C_{p^r}$ and its group multiplication.
