---
title: Relative THH of Fp over Z · Divided power algebra HH(Fp/Z)
kind: Homology
browse: trace
objects:
  - thh-fp-relative-hz
  - hf
  - hz
aliases:
  - THH(Fp/HZ)
  - THH(F_p/Z)
  - THH(HF_p/HZ)
  - relative THH of Fp over Z
  - HH(Fp/Z)
  - HH(F_p/Z)
  - derived Hochschild homology of Fp over Z
  - Hochschild homology of Z/p over Z
  - Shukla homology Fp
  - divided power algebra HH Fp
  - HH(F_2/Z) divided powers
  - $\pi_*\bigl(\mathrm{THH}(\mathbb F_p/\mathbb Z)\bigr)=\mathrm{HH}_*(\mathbb F_p/\mathbb Z)$ · Divided power algebra
related:
  - thh-fp-relative-z
  - thh-bokstedt-perfect-fields
  - thh-bokstedt-integers
names:
  - THH(HF_p/HZ)
  - HH_*(F_p/Z)
  - derived Hochschild homology of F_p over Z
  - divided powers in THH(HF_p/HZ)
index:
  - Hochschild–Kostant–Rosenberg filtration
  - cotangent complex
  - bar spectral sequence
  - term: divided powers
    principal: true
  - derived Hochschild homology
crossReferenceTitle: Relative THH of Fp over Z · Divided power algebra HH(Fp/Z)
---

# The divided power algebra

## Result

Over the Eilenberg–MacLane spectrum $\mathbb Z$, relative $\mathrm{THH}$ computes derived Hochschild homology (Shukla homology). For every prime $p$ we have an isomorphism of graded rings

$$
\begin{aligned}
\mathrm{THH}_*(\mathbb F_p/\mathbb Z)
&=\mathrm{HH}_*(\mathbb F_p/\mathbb Z)\\
&=\Gamma_{\mathbb F_p}(x),\qquad |x|=2.
\end{aligned}
$$ {.primary}

Under the Hochschild–Kostant–Rosenberg identification of $\mathrm{HH}_2(\mathbb F_p/\mathbb Z)$ with the conormal line $(p)/(p^2)$, the class $x$ corresponds to $p\bmod p^2$.

## Details

### Basis and multiplication {.paragraph}

The divided power algebra $\Gamma_{\mathbb F_p}(x)$, also written $\mathbb F_p\langle x\rangle$, has one basis element $\gamma_n(x)$ in each even degree $2n\ge 0$, with $\gamma_0(x)=1$ and $\gamma_1(x)=x$. For $i,j\ge 0$ the product is

$$
\gamma_i(x)\gamma_j(x)=\binom{i+j}{i}\gamma_{i+j}(x).
$$

The product is nonzero exactly when adding $i$ and $j$ in base $p$ involves no carries. Thus the indecomposables have basis $\{\gamma_{p^r}(x)\mid r\ge 0\}$. In a multiplicative spectral sequence, the Leibniz rule alone cannot determine $d(\gamma_p(x))$ from $d(x)$.

### Explanation {.explanation}

The ordinary tensor product of rings $\mathbb F_p\otimes_{\mathbb Z}\mathbb F_p$ is $\mathbb F_p$. The derived tensor product has an additional class in degree one which accounts for all the positive degrees in Hochschild homology. Indeed, resolving $\mathbb F_p$ over $\mathbb Z$ by adjoining $\epsilon$ with $|\epsilon|=1$, $\epsilon^2=0$, and $d\epsilon=p$, we obtain

$$
\begin{aligned}
A&=\mathbb F_p\otimes^{\mathbb L}_{\mathbb Z}\mathbb F_p
  \simeq\Lambda_{\mathbb F_p}(\epsilon),\\
\mathrm{HH}(\mathbb F_p/\mathbb Z)
&\simeq\mathbb F_p\otimes^{\mathbb L}_A\mathbb F_p .
\end{aligned}
$$

The reduced bar complex for the second tensor product has just one word of length $n$, consisting of $n$ copies of $\epsilon$. It has total degree $2n$, since each copy contributes one from its internal degree and one from the bar suspension. The differential vanishes because $\epsilon^2=0$. In the shuffle product of words of lengths $i$ and $j$, all $\binom{i+j}{i}$ shuffles occur with positive sign because the suspended letters have even degree.

For $n=i+j$ with base-$p$ digits $n_r$, the coefficient of $z^i$ in $(1+z)^n=\prod_r(1+z^{p^r})^{n_r}$ over $\mathbb F_p$ is nonzero exactly when the base-$p$ digits $i_r$ of $i$ satisfy $i_r\le n_r$ for every $r$. This is the no-carry condition. The only positive integers that cannot be split into two positive summands without a carry are the powers of $p$.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=124) — Propositions IV.4.1 and IV.4.3, including the identification of the generator on p. 125.
- [Krause–Nikolaus · Bökstedt periodicity and quotients of DVRs (2022)](https://arxiv.org/pdf/1907.03477#page=11) — Conventions on p. 3 and proof of Proposition 3.7, pp. 11–12. The bar calculation here applies their regular quotient argument to $p\in\mathbb Z$.
