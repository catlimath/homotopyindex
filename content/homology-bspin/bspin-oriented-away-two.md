---
title: E_*(BSpin) · Away from 2
kind: Homology
browse: homology
objects:
  - bspin
  - bsp
  - e-bsp
aliases:
  - E_*(BSpin)
  - E_*BSpin
  - E-homology of BSpin away from 2
  - homology of BSpin with 2 inverted
  - KO[1/2]_*(BSpin)
  - MU[1/2]_*(BSpin)
  - BSpin homology at odd primes
  - $E_*(BSpin)$ for complex-oriented $E$ with $\tfrac12\in\pi_0E$
  - mod 2 obstruction to the stable equivalence of BSp and BSpin
related:
  - bspin-oriented-away-two-cohomology
  - bspin-rational-homology
  - bspin-rational-cohomology
  - bspin-mod-two-homology
  - bsp-general-homology
  - bsp-bu-homology
names:
  - Complex oriented homology of BSpin away from 2
  - E_*(BSpin) with 2 inverted
  - lifting the underlying quaternionic bundle map from BSp to BSpin
index:
  - spin structure
  - quaternionic line bundle
  - term: Whitney sum
    principal: true
  - realification
---

# Complex-oriented homology of $B\mathrm{Spin}$ with $2$ invertible

## Result

Let $E$ be a homotopy commutative ring spectrum with a complex orientation and $2$ invertible in $E_0$. Quaternionic lines give generators for the stable Hopf algebra

$$
\begin{aligned}
E_*(B\mathrm{Spin})&\cong E_*[a_1,a_2,\ldots],\qquad |a_i|=4i,\\
\Delta a_i&=\sum_{j+k=i}a_j\otimes a_k,\qquad a_0=1 .
\end{aligned}
$$ {.primary}

For the tautological quaternionic line $H$ on $\mathbb{HP}^\infty$, put $u=-c_2^E(H_{\mathbb C})$, where $H_{\mathbb C}$ is the underlying complex two-plane. We take $a_i$ to be the image of the class dual to $u^i$ under

$$
\mathbb{HP}^\infty=B\mathrm{Sp}(1)\longrightarrow B\mathrm{Sp}\longrightarrow B\mathrm{Spin}.
$$

The last map classifies the underlying real bundle with its spin structure. On sums of these lines the [cohomology generators](#reference/cohomology-bspin?at=bspin-oriented-away-two-cohomology) restrict to elementary symmetric functions in the coordinates $u_i$.

## Details

### Explanation {.explanation}

As in the cohomology calculation, realification pulls the ordinary total Pontryagin class back to the square of the total symplectic class and induces an equivalence of suspension spectra after inverting two. Since realification preserves Whitney sum, we can use Laures’s polynomial generators for $E_*(B\mathrm{Sp})$, multiplying the $i$-th by $(-1)^i$ to account for our choice of $u$. The coproduct formula already holds on $\mathbb{HP}^\infty$ by duality with multiplication of powers of $u$.

### Example. Comparison with ordinary Pontryagin monomials

In ordinary cohomology over $\mathbb Z[1/2]$, the underlying real bundle of $H$ has total Pontryagin class $(1+u)^2$. Writing $\beta_i=(p_1^i)^\vee$ in the [basis dual to Pontryagin monomials](#reference/homology-bspin?at=bspin-rational-homology), we obtain

$$
a_1=2\beta_1,\qquad a_2=4\beta_2+p_2^\vee=\beta_1^2+2\beta_2.
$$

## Sources

- [G. Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf#page=8) — §4, Propositions 4.1–4.2 for $\mathbb{HP}^\infty$ and $B\mathrm{Sp}$. The spin calculation follows by realification.
