---
title: Pontryagin product on the Euler-class kernel for BC_{p^r}
kind: Homology
browse: homology
objects: [bcp, e-bcp, kn]
aliases:
  - 'Pontryagin product of BCp'
  - 'formal group law Pontryagin multiplication'
  - 'Morava K BCp ring product'
names:
  - 'The Pontryagin product on $E_*(BC_p)$ when the Euler-class cap product is onto'
  - 'Pontryagin ring of the Euler class kernel for BC_{p^r}'
  - Pontryagin ring of the Euler class kernel for BC_p
  - cyclic group homology product when cap product with the p series is onto
  - name: Pontryagin pth power of beta_(p^(n-1)) in K(n)-homology of BC_p at odd primes
    heading: Example. Specialization to $K(n)$ at odd $p$
index:
  - term: Pontryagin product
    principal: true
  - formal group law
  - Gysin sequence
  - p-series
---

# The Pontryagin product on $E_*(BC_{p^r})$ when the Euler-class cap product is onto

## Answer

The faithful character identifies the Pontryagin ring with the Euler-class kernel when cap product is surjective.

## Scope

Let $E$ be a homotopy-commutative ring spectrum with complex orientation $t$ and formal group law $F$. Suppose cap product with $[p^r]_F(t)$ on $E_*(\mathbb{CP}^\infty)$ is surjective in every degree.

## Result

A faithful character $\chi\colon BC_{p^r}\to\mathbb{CP}^\infty$ induces an isomorphism of Pontryagin rings
$$\chi_*\colon E_*(BC_{p^r})\xrightarrow{\cong}\ker\Bigl(E_*(\mathbb{CP}^\infty)\xrightarrow{[p^r]_F(t)\frown-}E_{*-2}(\mathbb{CP}^\infty)\Bigr).$$ {.primary}

In the basis $\{\beta_i\}_{i\ge0}$ of $E_*(\mathbb{CP}^\infty)$ dual to $\{t^i\}_{i\ge0}$, the product is
$$\beta_i\beta_j=\sum_{k=0}^{i+j}[t_1^i t_2^j](t_1+_F t_2)^k\,\beta_k.$$ {.computation}

Here $t_1,t_2$ are the two pullbacks of $t$, and $[t_1^i t_2^j]$ extracts the indicated coefficient.

## Details

### Explanation {.explanation}

By the [Gysin sequence](#reference/homology-bcp?at=bcp-general-homology), the image of $\chi_*$ is the kernel of cap product with $[p^r]_F(t)$. Surjectivity of this cap product makes $\chi_*$ injective. The map preserves products because $\chi$ takes addition to tensor product of lines.

Tensor product pulls $t^k$ back to $(t_1+_F t_2)^k$. Pairing with $\beta_i\otimes\beta_j$ gives the coefficient formula. The diagonal $\Delta$ of projective space is dual to cup product and gives
$$\Delta_*\beta_k=\sum_{i+j=k}\beta_i\otimes\beta_j.$$

### Example. Specialization to $K(n)$ at odd $p$

For $n\ge1$, take the coordinate with $[p]_F(t)=v_n t^{p^n}$. The [kernel basis](#reference/homology-bcp?at=bcp-kn-homology) consists of $\beta_0,\ldots,\beta_{p^{rn}-1}$. In particular,
$$\beta_{p^{n-1}}^p=v_n\beta_1.$$

### Explanation {.explanation}

Let $B(s)=\sum_{i\ge0}\beta_i s^i$. The $p$-fold tensor power of a line gives
$$B(s)^p=B([p]_F(s))=B(v_ns^{p^n}).$$
Comparing coefficients of $s^{p^n}$ in characteristic $p$ gives the stated power.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Lemma 5.2 and Theorems 5.4–5.5, pp. 709–710: the formal group law and projective-space product; Theorem 5.7(a), (b) and its proof, pp. 710–711: the Gysin kernel and multiplicativity.

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.2, Lemma 5.7: the cyclic group and the Gysin sequence. The regularity condition is made explicit here.
