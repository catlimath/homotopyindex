---
kind: Homology
objects:
  - bp
  - hz
aliases:
  - integral homology of BP
  - H_*(BP; Z_(p))
  - Hurewicz image of the Hazewinkel generators
  - Integral homology of $\mathrm{BP}$ and its Hurewicz map
  - Integral homology of Brown–Peterson theory and the Hurewicz map
related:
  - bp-hazewinkel
  - bp-hopf-algebroid
  - bp-homology-truncation
  - bp-integral-cohomology
names:
  - Hurewicz image of Hazewinkel generators
  - integral Hurewicz map for BP
index:
  - term: Hurewicz homomorphism
    principal: true
  - Hazewinkel generators
  - formal group logarithm
  - right unit
title: Integral homology and the Hurewicz map
---

# Integral homology and the Hurewicz map

## Result

Since the Brown–Peterson spectrum at $p$ is $p$-local, its integral homology agrees with its $\mathbb Z_{(p)}$-homology,

$$
H_*(\mathrm{BP};\mathbb Z)
\cong \mathbb Z_{(p)}[m_1,m_2,\ldots],
\qquad |m_i|=2(p^i-1).
$$ {.primary}

Let $\rho:\mathrm{BP}\to\mathbb Z_{(p)}$ be the zeroth Postnikov section, with target the Eilenberg–MacLane spectrum. Applying $\rho$ to the left factor of $\mathrm{BP}\otimes\mathrm{BP}$ sends the [cooperations](#reference/brown-peterson-homology?at=bp-oriented-homology) $t_i$ to $m_i$ and the left coefficients $v_i$ to zero for $i>0$.

## Details

### Hurewicz map {.paragraph}

The integral Hurewicz map is injective. On Hazewinkel generators it is given by

$$
\begin{aligned}
h &: \pi_*\mathrm{BP}\longrightarrow H_*(\mathrm{BP};\mathbb Z),\\
&\mathbb Z_{(p)}[v_1,v_2,\ldots]\longrightarrow
 \mathbb Z_{(p)}[m_1,m_2,\ldots],\\
&v_n\longmapsto p m_n-\sum_{i=1}^{n-1}m_i h(v_{n-i})^{p^i}.
\end{aligned}
$$ {.computation}

Each $h(v_n)$ is divisible by exactly one power of $p$. Thus the mod-$p$ Hurewicz map vanishes in positive degrees, even though the [reductions of the $m_i$](#reference/brown-peterson-homology?at=bp-mod-p-homology) freely generate the mod-$p$ homology as a polynomial algebra.

### Explanation {.explanation}

The Hurewicz map is the composite of the [right unit](#reference/brown-peterson-homology?at=bp-homology-units) with $(\rho\otimes1)_*$. After rationalization, only the term $t_n$ in $\eta_R(\ell_n)=\sum_{i+j=n}\ell_i t_j^{p^i}$ survives the change of coefficients, so $h(\ell_n)=m_n$. Applying $h$ to the Hazewinkel recursion now gives the formula for $h(v_n)$.

Over $\mathbb Q$ we can solve successively for each $m_n$, so $h$ is rationally an isomorphism. Since $\pi_*\mathrm{BP}$ is torsion-free, $h$ is injective. Inductively every term in $h(v_n)$ is divisible by $p$, and the coefficient of $m_n$ is exactly $p$.

### Example. The first two generators

$$
h(v_1)=p m_1,\qquad h(v_2)=p m_2-p^p m_1^{p+1}.
$$

## Sources

- [Johnson and Wilson · $\mathrm{BP}$ operations and Morava’s extraordinary $K$-theories (1975)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-morava.pdf#page=3) — §1, p. 57, (1.1)–(1.2).
- [Miller, Ravenel, and Wilson · Periodic phenomena in the Adams–Novikov spectral sequence (1977)](https://math.jhu.edu/~wsw/papers2/math/14-periodic-M5R5W-1977.pdf#page=5) — §1, pp. 473–474, (1.1)–(1.4).
