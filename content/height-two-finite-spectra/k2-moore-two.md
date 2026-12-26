---
kind: Homotopy groups
objects:
  - moore
  - kn
names:
  - K(2) local Moore spectrum at 2
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · Periodicity and splitting at $p=2$
title: Periodicity and splitting at $p=2$
---

# Periodicity and splitting at $p=2$

## Result

At $p=2$ Behrens, Hill, Hopkins, and Mahowald choose a degree-eight self-map $v_1^4$ of $V(0)=\mathbb S/2$ with Adams filtration four. Let $M(1,4)=\mathbb S/(2,v_1^4)$ be its cofiber. The two localizations of $M(1,4)$ agree, and the $v_2^{32}$ self-map gives a period of $192$,

$$
\begin{aligned}
 L_{E(2)}M(1,4)&\simeq L_{K(2)}M(1,4),\\
 \Sigma^{192}L_{K(2)}M(1,4)
 &\xrightarrow[\simeq]{v_2^{32}} L_{K(2)}M(1,4).
\end{aligned}
$$ {.primary}

The groups within a period are not tabulated here.

## Details

### Explanation {.explanation}

Since the degree-eight map is a $K(1)$-equivalence and $V(0)$ is rationally trivial, its cofiber has trivial $E(1)$-localization. The $v_2^{32}$ map becomes an equivalence after $K(2)$-localization because it induces an isomorphism on $K(2)$-homology. Its degree is $32\cdot6=192$.

### The height-one part of $L_{K(2)}V(0)$ {.paragraph}

For the ordinary Moore spectrum, further localization of $L_{K(2)}V(0)$ at $E(1)$ gives
$$
\pi_{8k-3}L_{E(1)}L_{K(2)}V(0)\ne0
$$
for every $k\in\mathbb Z$. In these stems both [$L_{E(1)}V(0)$](#reference/height-one-moore-spectrum?at=k1-local-moore-two) and its desuspension have zero homotopy groups, so $L_{E(1)}L_{K(2)}V(0)$ cannot split as their sum.

## Sources

- [Behrens, Hill, Hopkins, and Mahowald · On the existence of a $v_2^{32}$-self map on $M(1,4)$ at the prime 2 (2008)](https://arxiv.org/pdf/0710.5426#page=2) — Theorem 1.1, Remark 1.3, and §2, p. 4, for the choice of self-map.
- [Beaudry · The chromatic splitting conjecture at $n=p=2$ (2017)](https://arxiv.org/pdf/1502.02190#page=4) — Corollary 1.0.2 and Theorem 1.0.4 of the linked version.
