---
kind: Cohomology
objects:
  - bp
names:
  - E^*(BP)
  - complex oriented cohomology of BP
aliases:
  - Complex-oriented cohomology of $\mathrm{BP}$
title: Cohomology in a complex-oriented theory
---

# Cohomology in a complex-oriented theory

## Result

Let $E$ be a $p$-local homotopy commutative ring spectrum with a chosen $p$-typical orientation $\mathrm{BP}\to E$. For each integer $q$, evaluation on the monomials of $E_*(\mathrm{BP})=E_*[t_1,t_2,\ldots]$ gives an isomorphism

$$
\begin{aligned}
E^q(\mathrm{BP})&\xrightarrow{\ \cong\ }\prod_R E_{d_R-q},\\
\theta&\longmapsto\big(\langle\theta,t^R\rangle\big)_R.
\end{aligned}
$$ {.primary}

Here $t^R=\prod_i t_i^{r_i}$ has degree $d_R=\sum_i2r_i(p^i-1)$, and $R=(r_1,r_2,\ldots)$ ranges over sequences of nonnegative integers of finite support. We take the [generators $t_i$](#reference/brown-peterson-homology?at=bp-oriented-homology) for which the strict isomorphism from the right formal group law to the left is $x\mapsto x+_{F_L}t_1x^p+_{F_L}t_2x^{p^2}+_{F_L}\cdots$.

## Details

### Explanation {.explanation}

The monomials give an equivalence of left $E$-modules

$$
\bigoplus_R\Sigma^{d_R} E\xrightarrow{\ \simeq\ } E\otimes\mathrm{BP}.
$$

A map $\theta:\mathrm{BP}\to\Sigma^q E$ is determined by its $E$-linear extension to $E\otimes\mathrm{BP}$. On the summand indexed by $R$, this extension represents $\langle\theta,t^R\rangle\in\pi_{d_R-q}E$. Since the source is a direct sum, these classes can be prescribed independently.

### Example. Degree-zero operations

For $E=\mathrm{BP}$, the [dual $r_{(j)}$](#reference/brown-peterson-cohomology?at=bp-stable-cohomology-operations) of $t_1^j$ raises degree by $2j(p-1)$. Multiplication by $v_1^j$ lowers it by the same amount. Thus

$$
\sum_{j\ge0}v_1^j r_{(j)}\in\mathrm{BP}^0(\mathrm{BP})
$$

is a stable operation of degree zero with infinitely many nonzero coordinates.

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf#page=120) — Part II, Lemma 11.1 and Theorem 16.1. The product description follows by applying the free module splitting to the monomial basis.
- [Quillen · On the formal group laws of unoriented and complex cobordism theory (1969)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenBP.pdf#page=5) — §6, Theorem 5(i), for stable self-operations.
