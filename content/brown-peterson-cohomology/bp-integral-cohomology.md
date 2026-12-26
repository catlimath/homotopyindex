---
kind: Cohomology
objects:
  - bp
  - hz
aliases:
  - integral cohomology of BP
  - H^*(BP;Z)
  - H^*(BP;Z_(p))
  - rational cohomology of BP
  - Cohomology groups of $\mathrm{BP}$ with $\mathbb Z$, $\mathbb Z_{(p)}$, and $\mathbb Q$ coefficients
  - Ordinary cohomology groups of BP with integral, p-local, and rational coefficients
related:
  - bp-integral-homology
  - bp-truncated-integral-cohomology
  - bp-truncated-unlocalized-cohomology
names:
  - H^*(BP; Z_(p))
  - integral cohomology groups of BP
  - rational cohomology of BP
  - Ext^1 over Z from the p-local integers to Z in the integral cohomology of BP
index:
  - Ext^1(Z_(p), Z)
  - universal coefficient theorem
title: Ordinary cohomology with $p$-local and integral coefficients
---

# Ordinary cohomology with $p$-local and integral coefficients

## Result

For any $p$-local abelian group $A$, a class in $H^q(\mathrm{BP};A)$ is determined by its values on the degree-$q$ monomials in the [integral homology algebra](#reference/brown-peterson-homology?at=bp-integral-homology) $\mathbb Z_{(p)}[m_1,m_2,\ldots]$. Writing $d_R=|m^R|=\sum_i2r_i(p^i-1)$, we have

$$
\begin{aligned}
H^q(\mathrm{BP};A)&\xrightarrow{\ \cong\ }\prod_{d_R=q}A,\\
y&\longmapsto\big(\langle y,m^R\rangle\big)_{d_R=q}.
\end{aligned}
$$ {.primary}

Since there are only finitely many monomials in each degree, $H^*(\mathrm{BP};\mathbb Z_{(p)})$ is free over $\mathbb Z_{(p)}$ on their duals.

## Details

### Integral coefficients {.paragraph}

With coefficients in $\mathbb Z$, each monomial $m^R$ contributes an $\operatorname{Ext}^1$ group in degree $d_R+1$, giving

$$
H^q(\mathrm{BP};\mathbb Z)
\cong\prod_{d_R=q-1}
\left(\left(\prod_{\ell\ne p}\mathbb Z_\ell\right)\Big/\mathbb Z\right).
$$ {.computation}

Here $\ell$ runs over primes other than $p$, $\mathbb Z_\ell$ is the ring of $\ell$-adic integers, and $\mathbb Z$ embeds diagonally.

### Explanation {.explanation}

Since the homology is free over $\mathbb Z_{(p)}$, the universal coefficient theorem over this ring gives the stated pairing for any $p$-local $A$. With integral coefficients, every homomorphism $\mathbb Z_{(p)}\to\mathbb Z$ vanishes, leaving a copy of $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z_{(p)},\mathbb Z)$ for each monomial of degree $q-1$.

To compute this group, let $T=\mathbb Z_{(p)}/\mathbb Z$. Since $T$ is torsion, the injective resolution $\mathbb Z\to\mathbb Q\to\mathbb Q/\mathbb Z$ identifies $\operatorname{Ext}^1_{\mathbb Z}(T,\mathbb Z)$ with $\operatorname{Hom}(T,\mathbb Q/\mathbb Z)$. Now $T$ is the direct sum of the Prüfer groups $\mathbb Z[1/\ell]/\mathbb Z$ for $\ell\ne p$. On each summand a homomorphism amounts to a compatible choice of residues modulo $\ell^k$, that is, an element of $\mathbb Z_\ell$.

It remains to quotient this product by the image of the boundary map from $\operatorname{Hom}(\mathbb Z,\mathbb Z)$ for $0\to\mathbb Z\to\mathbb Z_{(p)}\to T\to0$. The identity maps to the inclusion $T\hookrightarrow\mathbb Q/\mathbb Z$, which corresponds to $1$ in every factor.

### Example. The bottom class

With $\mathbb Z_{(p)}$ denoting the Eilenberg–MacLane spectrum, the zeroth Postnikov section $\mathrm{BP}\to\mathbb Z_{(p)}$ generates $H^0(\mathrm{BP};\mathbb Z_{(p)})$. With integral coefficients $H^0(\mathrm{BP};\mathbb Z)=0$.

## Sources

- [Johnson and Wilson · $\mathrm{BP}$ operations and Morava’s extraordinary $K$-theories (1975)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-morava.pdf#page=3) — §1, p. 57, for the homology generators.
- [Rudyak · On Thom Spectra, Orientability, and Cobordism (1998)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/rudyakthom.pdf#page=91) — Chapter II, Theorem 4.9. Both formulas follow from the universal coefficient theorem.
