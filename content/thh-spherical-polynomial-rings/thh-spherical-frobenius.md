---
kind: Group actions
browse: trace
title: Cyclotomic Frobenius for spherical polynomial and Laurent rings
aliases:
  - Cyclotomic Frobenius
crossReferenceTitle: Cyclotomic Frobenius for spherical polynomial and Laurent rings
objects:
  - sphere
  - spherical-polynomial
  - spherical-laurent
index:
  - cyclotomic Frobenius
names:
  - cyclotomic Frobenius on THH(S[t])
  - cyclotomic Frobenius on THH of spherical Laurent rings
---

# Cyclotomic Frobenius

## Result

Let $Y_a=\Sigma^\infty_+X_a$ be the [weight $a$ summand](#reference/thh-spherical-polynomial-rings?at=thh-spherical-polynomial) of $\mathrm{THH}(\mathbb S[M])$ for $M=\mathbb N^d$ or $\mathbb Z$. For each prime $p$ the restriction of the cyclotomic Frobenius to $Y_a$ is the composite

$$
Y_a\xrightarrow{\ \widetilde\varphi_p\ }
(Y_{pa})^{hC_p}
\xrightarrow{\ \mathrm{can}\ }(Y_{pa})^{tC_p}
\longrightarrow\mathrm{THH}(\mathbb S[M])^{tC_p}.
$$ {.primary}

The last arrow is induced by the inclusion of $Y_{pa}$, so the formula does not require commuting the Tate construction with an infinite sum. For each individual weight $b\notin pM$ we have $(Y_b)^{tC_p}\simeq0$.

The lift $\widetilde\varphi_p$ is induced by the map $X_a\to(X_{pa})^{C_p}$ which leaves each circle coordinate $u_i$ unchanged. Here we regard the residual action on the target as a circle action via $\mathbb T\cong\mathbb T/C_p$, $z\mapsto[\sqrt[p]{z}]$. Thus for $j>0$ the same map in orbit coordinates is

$$
\begin{aligned}
\mathbb T/C_j &\longrightarrow \mathbb T/C_{pj}\\
[x]&\longmapsto [\sqrt[p]{x}].
\end{aligned}
$$

## Details

### Explanation {.explanation}

Iterating the loop $s\mapsto us^j$ gives $s\mapsto us^{pj}$, so the winding number is multiplied by $p$ while $u$ stays fixed. This also describes the positive polynomial weights since they agree with the corresponding Laurent weights. In weight zero the point for $\mathbb N$ maps to itself, and taking products gives the formula in several variables. We obtain the cyclotomic map by passing from fixed points to homotopy fixed points and then to Tate fixed points.

When $b\notin pM$, at least one exponent is prime to $p$, so $C_p$ acts freely on $X_b$. Hence $Y_b$ is built from finitely many free $C_p$-cells, each of which has vanishing Tate construction.

### Example. Weight $-1$ at $p=3$

Although $(Y_{-1})^{tC_3}\simeq0$, the Frobenius on $Y_{-1}$ factors through $(Y_{-3})^{tC_3}$. Indeed, iterating $s\mapsto u/s$ gives $s\mapsto u/s^3$, and $C_3$ acts trivially on this circle of loops.

## Sources

- [Nikolaus and Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799) — Lemma IV.3.1 and Corollary IV.3.3 for the lift and loop iteration, and Definition I.3.7 and Lemma I.3.8(i) for Tate vanishing.
- [McCandless · On curves in K-theory and TR (2024)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/McCandless.pdf) — Examples 2.2.9 and 2.3.4 for the orbit coordinates. The multivariable formula follows by products.
