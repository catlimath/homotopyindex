---
title: 'MU · Integral Hurewicz homomorphism'
kind: Coefficient map
browse: maps
objects: [mu, hz]
aliases:
  - 'MU Hurewicz'
  - 'MU integral homology'
  - 'MU homotopy to homology'
names:
  - Hurewicz image of CP^n in MU
  - stable Hurewicz map for complex bordism
  - Hurewicz image of the universal formal group law
index:
  - formal group logarithm
  - term: Hurewicz homomorphism
    principal: true
  - Miščenko's formula
  - Lazard ring
---

# The integral Hurewicz map

## Result

Let $h\colon\mathrm{MU}_*\to H_*(\mathrm{MU};\mathbb Z)$ be induced by $\mathbb S\to \mathbb Z$. Rognes’s polynomial generators $c_n\in H_{2n}(\mathrm{MU};\mathbb Z)$ are defined by
$$h_{\mathbb Q}\bigl(\log_{\mathrm{MU}}(t)\bigr)=\ell(t)=t+\sum_{n\ge1}c_nt^{n+1}.$$

For $n\ge1$, the image of $[\mathbb{CP}^n]$ is given by
$$\begin{aligned}
h\colon\mathrm{MU}_*&\hookrightarrow H_*(\mathrm{MU};\mathbb Z)=\mathbb Z[c_1,c_2,\ldots]\\
[\mathbb{CP}^n]&\longmapsto(n+1)c_n.
\end{aligned}$$ {.primary}
It becomes an isomorphism over $\mathbb Q$.

To compute $h(a_{ij})$ for the [universal formal group law](#reference/complex-bordism?at=mu-cpn-generators), compare coefficients in
$$s+t+\sum_{i,j\ge1}h(a_{ij})s^it^j=\ell^{-1}\bigl(\ell(s)+\ell(t)\bigr).$$ {.computation}

## Details

### Explanation {.explanation}

By [Miščenko’s formula](#reference/complex-bordism?at=mu-cpn-generators), the coefficient of $t^{n+1}$ in $\log_{\mathrm{MU}}(t)$ is $[\mathbb{CP}^n]/(n+1)$. Applying $h$ to the logarithm gives $\ell$, hence both formulas. The projective spaces generate rationally, and $\mathrm{MU}_*$ is torsion-free, so $h$ is injective.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum](https://arxiv.org/html/1905.06698) — §2.1: polynomial generators; §2.5, equation (2.3): expansion in terms of the logarithm; Lemma 7.1 and the start of §7.2: homology generators and the integral Hurewicz map.
- [Hazewinkel · Constructing formal groups III](https://ir.cwi.nl/pub/10013/10013D.pdf) — §2.2, equation (2.2.3): Miščenko’s formula for the logarithm.
