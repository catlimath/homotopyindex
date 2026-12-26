---
kind: Cohomology
objects:
  - bspin
  - bsp
  - cochains-bsp
aliases:
  - E^*(BSpin) with 2 inverted
  - complex oriented cohomology of BSpin away from 2
  - MU[1/2] cohomology BSpin
  - $E^*(B\mathrm{Spin})$ for complex-oriented $E$ with $2$ inverted
related:
  - bspin-oriented-away-two
  - bsp-general-cohomology
  - bspin-rational-cohomology
names:
  - complex oriented cohomology of BSpin away from 2
  - pullback from BSpin to BSp after inverting two
  - name: symplectic generators for BSpin after inverting two
    heading: Realification
index:
  - symplectic characteristic classes
  - spin structure
title: Complex-oriented cohomology of $B\mathrm{Spin}$ with $2$ invertible
---

# Complex-oriented cohomology of $B\mathrm{Spin}$ with $2$ invertible

## Result

Let $E$ be a homotopy commutative ring spectrum with a complex orientation and $2$ invertible in $E_0$. Sums of quaternionic lines, viewed as real spin bundles, detect all classes in the ring

$$
E^*(B\mathrm{Spin})\cong E^*[[k_1,k_2,\ldots]],\qquad |k_j|=4j.
$$ {.primary}

We give $k_j$ weight $j$ and complete by total weight in each cohomological degree. Under realification $r\colon B\mathrm{Sp}\to B\mathrm{Spin}$, the class $k_j$ pulls back to the [symplectic class](#reference/cohomology-bsp?at=bsp-general-cohomology) $q_j^{\mathrm{Sp}}$. Thus on a sum of $m$ quaternionic lines we have

$$
\begin{aligned}
(\mathbb{HP}^\infty)^m &\longrightarrow B\mathrm{Sp}\xrightarrow{r} B\mathrm{Spin},\\
E^*(B\mathrm{Spin})&\longrightarrow E^*[[u_1,\ldots,u_m]],\\
k_j&\longmapsto \sigma_j(u_1,\ldots,u_m).
\end{aligned}
$$

Here $\sigma_j$ is the $j$-th elementary symmetric function and $u_i=-c_2^E((H_i)_{\mathbb C})$, where $(H_i)_{\mathbb C}$ is the underlying complex two-plane of the $i$-th quaternionic line $H_i$. The classes dual to powers of this coordinate give the [homology generators](#reference/homology-bspin?at=bspin-oriented-away-two).

## Details

### Realification {.paragraph}

The universal symplectic bundle, viewed as a real bundle, has a unique spin structure up to isomorphism. After inverting two its classifying map $r$ induces an equivalence of suspension spectra

$$
(\Sigma^\infty_+ B\mathrm{Sp})[1/2]
 \xrightarrow[\simeq]{\,\Sigma^\infty_+ r\,}
(\Sigma^\infty_+ B\mathrm{Spin})[1/2].
$$

### Explanation {.explanation}

The spin structure exists and is unique because the mod $2$ cohomology of $B\mathrm{Sp}$ vanishes in degrees two and one, respectively. To compute $r^*$ in ordinary integral cohomology, write $W$ for the underlying complex bundle and $q_i^{\mathrm{Sp}}=(-1)^ic_{2i}(W)$ for its symplectic classes. The real bundle complexifies to $W\oplus\overline W\cong W\oplus W$. Since the odd Chern classes of $W$ vanish in ordinary cohomology, the Whitney sum formula with $q_0^{\mathrm{Sp}}=1$ gives, for $j>0$,

$$
r^*p_j=\sum_{a+b=j}q_a^{\mathrm{Sp}} q_b^{\mathrm{Sp}}=2q_j^{\mathrm{Sp}}+\sum_{0<a<j} q_a^{\mathrm{Sp}} q_{j-a}^{\mathrm{Sp}}.
$$

After inverting two we can solve successively for the $q_j^{\mathrm{Sp}}$, so $r^*$ is an isomorphism on [ordinary cohomology](#reference/cohomology-bspin?at=bspin-rational-cohomology). Since both rings are free of finite rank in each degree, $r$ also induces an isomorphism on homology with these coefficients. The cofiber of the map of localized suspension spectra is therefore connective with zero integral homology, so it vanishes by the stable Hurewicz theorem.

We can now use the $E_*$-basis of $E_*(B\mathrm{Spin})$ given by monomials in the quaternionic line generators. Extending each basis class by $E$-multiplication gives a map from a direct sum of shifts of $E$ to $E\otimes\Sigma^\infty_+ B\mathrm{Spin}$. This is an equivalence since it induces an isomorphism on homotopy groups, so $E$-cohomology is the graded $E_*$-linear dual of $E$-homology.

Pairing a class with the product indexed by a partition $(\lambda_1,\ldots,\lambda_m)$ extracts the coefficient of $u_1^{\lambda_1}\cdots u_m^{\lambda_m}$ in its restriction to a sum of $m$ lines. Giving a functional on homology is therefore equivalent to specifying a compatible family of symmetric series, with one coefficient for each partition. Expressing these series in elementary symmetric functions one weight at a time gives the stated presentation.

### Example. Ordinary characteristic classes

In terms of the [ordinary Pontryagin classes](#reference/cohomology-bspin?at=bspin-rational-cohomology) over $\mathbb Z[1/2]$, the first two generators are

$$
k_1=p_1/2,\qquad k_2=(p_2-k_1^2)/2 .
$$

Thus $k_1$ and $k_2$ agree with the [integral spin classes](#reference/cohomology-bspin?at=bspin-integral-cohomology) $\lambda$ and $q_2$ after inverting two. In degree twelve, squaring the total symplectic class gives

$$
p_3=2k_3+2k_1k_2.
$$

In particular, $k_3$ differs from the [integral generator](#reference/cohomology-bspin?at=bspin-integral-ring&heading=Stable+polynomial+generators) $q_3=p_3$.

## Sources

- [R. R. Bruner, M. J. Catanzaro, and J. P. May · Characteristic classes, REU copy (2020)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=41) — Chapter IV, Theorem 2.1 and Corollaries 2.2 and 2.5 on the ordinary symplectic classes.
- [G. Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf#page=8) — §4, Propositions 4.1–4.2, the quaternionic coordinate and homology generators. The equivalence and the description by symmetric series are deductions here.
