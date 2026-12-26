---
title: THH of Fp · Comparison map to relative THH over Z, HH(Fp/Z)
kind: Homotopy groups
browse: trace
objects:
  - thh-fp
  - thh-fp-relative-hz
  - hf
  - hz
aliases:
  - absolute to relative THH Fp
  - THH(Fp) to THH(Fp/Z)
  - THH(F_p) -> HH(F_p/Z)
  - THH to HH Fp
  - Hochschild homology Fp over Z
  - derived HH Fp Z
  - divided powers HH Fp
  - image of Bokstedt class in HH
  - $\mathrm{THH}(\mathbb F_p)\to\mathrm{THH}(\mathbb F_p/\mathbb Z)$ · Polynomial to divided powers
related:
  - thh-fp-relative-z-coefficients
  - thh-bokstedt-perfect-fields
  - thh-bokstedt-integers
arrows:
  - from: thh-fp
    to: thh-fp-relative-hz
    role: named
names:
  - comparison THH(F_p) to HH(F_p/Z)
  - map from absolute to relative THH of F_p over Z
  - Kernel and image of THH(F_p) to derived HH(F_p/Z) on homotopy
index:
  - term: divided powers
    principal: true
  - Bökstedt class
  - derived Hochschild homology
  - indecomposables
crossReferenceTitle: THH of Fp · Comparison map to relative THH over Z, HH(Fp/Z)
---

# Comparison from absolute $\mathrm{THH}$

## Result

We normalize the [Bökstedt class](#reference/topological-hochschild-homology-discrete-rings?at=thh-bokstedt-perfect-fields) $\mu$ by requiring that it map to the [class $x$](#reference/thh-fp-relative-integers?at=thh-fp-relative-z-coefficients) corresponding to $p\bmod p^2$. Changing the base from $\mathbb S$ to the Eilenberg–MacLane spectrum $\mathbb Z$ gives

$$
\begin{aligned}
\mathrm{THH}_*(\mathbb F_p)&\longrightarrow
  \mathrm{THH}_*(\mathbb F_p/\mathbb Z)\\
\mathbb F_p[\mu]&\longrightarrow\Gamma_{\mathbb F_p}(x)\\
\mu^n&\longmapsto n!\,\gamma_n(x).
\end{aligned}
$$ {.primary}

Thus in degree $2n$ the comparison is an isomorphism for $0\le n<p$ and zero for $n\ge p$.

## Details

### Explanation {.explanation}

The comparison is an isomorphism through degree two, so this fixes $\mu$ uniquely. Multiplication by $x$ takes $\gamma_i(x)$ to $(i+1)\gamma_{i+1}(x)$. Iterating gives $x^n=n!\,\gamma_n(x)$.

### Example. The first missing divided power at $p=2$

Although $\mu^2$ maps to $x^2=2\gamma_2(x)=0$, the divided power $\gamma_2(x)$ spans degree four. Multiplying it by $x$ gives $\gamma_3(x)$, which spans degree six.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=125) — Propositions IV.4.2–3 and Theorem IV.4.4. The factorial formula follows from the product.
