---
kind: Homology
objects:
  - bp
  - hf
names:
  - mod 2 homology of BP
  - mod 3 homology of BP
  - mod p homology of BP
  - H_*(BP; F_p)
  - mod p homology of Brown Peterson theory
aliases:
  - Mod-$p$ homology of $\mathrm{BP}$
title: Mod-$p$ homology in the dual Steenrod algebra
---

# Mod-$p$ homology in the dual Steenrod algebra

## Result

Write $\mathbb F_p$ also for its Eilenberg–MacLane spectrum. The bottom class $u:\mathrm{BP}\to\mathbb F_p$ embeds the mod-$p$ homology of $\mathrm{BP}$ in the dual Steenrod algebra as a left $\mathcal A_*$-comodule algebra. In terms of the conjugates $\zeta_i=\chi(\xi_i)$ of Milnor’s generators,

$$
\begin{aligned}
u_* &: H_*(\mathrm{BP};\mathbb F_p)\hookrightarrow
 H_*(\mathbb F_p;\mathbb F_p)=\mathcal A_*,\\
&\mathbb F_p[\bar m_1,\bar m_2,\ldots]\hookrightarrow\mathcal A_*,\\
&\bar m_i\longmapsto
\begin{cases}
\zeta_i^2 & p=2,\\
\zeta_i & p\text{ odd}.
\end{cases}
\end{aligned}
$$ {.primary}

Here $\bar m_i$ is the mod-$p$ reduction of the [integral generator](#reference/brown-peterson-homology?at=bp-integral-homology) $m_i$ in degree $2(p^i-1)$, so $u_*(\bar m_i)=(u\otimes u)_*(t_i)$. The same subalgebra can be written as $\mathbb F_2[\xi_1^2,\xi_2^2,\ldots]$ at $p=2$ or $\mathbb F_p[\xi_1,\xi_2,\ldots]$ at odd primes. Dually, $u$ generates [mod-$p$ cohomology as a Steenrod module](#reference/brown-peterson-cohomology?at=bp-mod-p-cohomology).

## Details

### Steenrod coaction {.paragraph}

The left coaction is the restriction of the coproduct $\Delta(\xi_n)=\sum_{i+j=n}\xi_i^{p^j}\otimes\xi_j$. With $\xi_0=\bar m_0=1$ this gives

$$
\psi(\bar m_n)=\sum_{i+j=n}u_*(\bar m_i)\otimes\bar m_j^{p^i}.
$$

### Explanation {.explanation}

After applying $u$ on both factors, the two [coordinates](#reference/brown-peterson-homology?at=bp-oriented-homology) have additive formal group laws. In Milnor’s formula for the degree-two class, the coefficient of $x_L^{p^i}$ in $x_R$ is $\xi_i$ at odd primes. At $p=2$ the class restricts to the square of the degree-one class on $\mathbb{RP}^\infty$, so the coefficient is $\xi_i^2$. The $t_i$ express $x_L$ in terms of $x_R$. Inverting the series applies the antipode, giving the conjugates in the display.

Conjugation reverses the factors in the coproduct, so $\Delta(\zeta_n)=\sum_{i+j=n}\zeta_i\otimes\zeta_j^{p^i}$. At $p=2$ we square this identity to obtain the coaction on $\bar m_n$. In either case conjugation preserves the polynomial subalgebra, which is why the $\xi_i$ and $\zeta_i$ (or their squares) give the same image.

### Example. The second generator

At an odd prime,

$$
\psi(\bar m_2)=1\otimes\bar m_2+\zeta_1\otimes\bar m_1^p+\zeta_2\otimes1.
$$

Here $\zeta_1=-\xi_1$ and $\zeta_2=\xi_1^{p+1}-\xi_2$.

## Sources

- [Angeltveit and Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/angeltveit-rognes.pdf#page=22) — §§5.1–5.2, pp. 1244–1247, especially Proposition 5.3 with $m=\infty$.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2026)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel3rd.pdf#page=187) — digital third edition, proof of Theorem 5.2.8, for the images of the $t_i$. The exterior factor in that proof uses odd-prime notation.
- [Milnor · The Steenrod algebra and its dual (1958)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf#page=11) — §5, Lemma 6, p. 159, and Appendix 1, p. 171. The formulas for the individual generators follow by inverting the coordinate change.
