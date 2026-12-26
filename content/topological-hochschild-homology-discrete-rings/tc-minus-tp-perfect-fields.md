---
title: Perfect fields · TC minus, TP, and the two maps
kind: Coefficients
browse: trace
objects:
  - tc-minus-perfect-field
  - tp-perfect-field
aliases:
  - TC minus of Fp
  - TP of Fp
  - negative topological cyclic homology
  - periodic topological cyclic homology
  - TC minus to TP
  - can and Frobenius
  - TC Witt vectors
  - TC minus hidden extension
  - Bökstedt generator hidden extension
  - TC^-(F_p)
  - TP(F_p)
  - $\mathrm{TC}^-(k)_p^\wedge\rightrightarrows \mathrm{TP}(k)_p^\wedge$ · Canonical map and Frobenius
related:
  - tc-perfect-fields-groups
  - thh-bokstedt-perfect-fields
arrows:
  - from: tc-minus-perfect-field
    to: tp-perfect-field
    role: named
names:
  - TC^-(F_p)
  - TC^-(F_q)
  - TP(F_p)
  - TP(F_q)
  - negative topological cyclic homology of a perfect field
  - topological periodic cyclic homology of perfect fields
  - Hidden p extension in the circle homotopy fixed point spectral sequence for THH(F_p)
  - Comparison from TP of a perfect field to the C_p Tate construction on THH
  - name: canonical map and Frobenius from TC^-(k) to TP(k)
    heading: Canonical map and Frobenius
index:
  - term: cyclotomic Frobenius
    principal: true
  - Witt Frobenius
  - Witt vectors
  - Tate spectral sequence
crossReferenceTitle: Perfect fields · TC minus, TP, and the two maps
---

# $\mathrm{TC}^-(k)$, $\mathrm{TP}(k)$, and the two comparison maps

## Result

Let $k$ be a perfect field of characteristic $p$ and $W=W(k)$ its ring of $p$-typical Witt vectors. For the circle action on $\mathrm{THH}(k)$ we have

$$
\begin{aligned}
\mathrm{TC}^-_*(k)&=\pi_*(\mathrm{THH}(k)^{h\mathbb T})\\
&=W[u,v]/(uv-p),\\
\mathrm{TP}_*(k)&=\pi_*(\mathrm{THH}(k)^{t\mathbb T})\\
&=W[\sigma^{\pm1}].
\end{aligned}
$$ {.primary}

Here $|u|=|\sigma|=2$ and $|v|=-2$. The forgetful map $\mathrm{TC}^-_*(k)\to\mathrm{THH}_*(k)$ sends $u$ to the Bökstedt class $\mu$ and $v$ to zero, reducing coefficients modulo $p$.

## Details

### Canonical map and Frobenius {.paragraph}

We can choose $u,v,\sigma$ over $\mathbb F_p$ so that for every $k$ the canonical map and the map induced by [cyclotomic Frobenius](#reference/topological-hochschild-homology-discrete-rings?at=thh-bokstedt-perfect-fields) are given by

$$
\begin{aligned}
\mathrm{TC}^-_*(k)&\xrightarrow{\ \mathrm{can}\ }\mathrm{TP}_*(k)
&\mathrm{TC}^-_*(k)&\xrightarrow{\ \varphi\ }\mathrm{TP}_*(k)\\
a&\longmapsto a & a&\longmapsto F(a)\\
u&\longmapsto p\sigma & u&\longmapsto\sigma\\
v&\longmapsto \sigma^{-1} & v&\longmapsto p\sigma^{-1}.
\end{aligned}
$$ {.computation}

Here $a\in W$ and $F$ is the Witt vector Frobenius. Thus $\mathrm{can}$ is localization at $v$ and $\varphi$ is localization at $u$.

### Explanation {.explanation}

The homotopy fixed point and Tate spectral sequences have respective $E_2$-terms $k[\mu,t]$ and $k[\mu,t^{\pm1}]$, where $t\in H^2(B\mathbb T;k)$ restricts to the orientation class on $\mathbb{CP}^1$ and has total degree $-2$. Since every class has even total degree, both spectral sequences collapse.

In degree zero the associated graded ring is $k[t\mu]$ in both cases. To see why $t\mu$ detects $p$ over $\mathbb F_p$, it suffices to restrict the diagram defining homotopy fixed points to $\mathbb{CP}^1\subset B\mathbb T$. Only the first two homotopy groups in even degrees contribute, so we can replace $\mathrm{THH}(\mathbb F_p)$ by [derived Hochschild homology](#reference/thh-fp-relative-integers?at=thh-fp-relative-z) through degree two.

The two cells of $\mathbb{CP}^1$ give an extension in degree zero. Nikolaus–Scholze identify its class with the universal derivation $\mathbb F_p\to L_{\mathbb F_p/\mathbb Z}\simeq \mathbb F_p[1]$. The middle group is $\mathbb Z/p^2$, with $p\bmod p^2$ generating the subgroup from the top cell. Under the chosen normalization this generator is $t\mu$.

By naturality and multiplicativity, $(t\mu)^i$ detects $p^i$ over $k$. Thus the complete filtration in degree zero is the $p$-adic filtration, and in each case the degree-zero ring is the strict $p$-ring with residue field $k$, namely $W(k)$.

Over the prime field we can choose lifts $u,v$ of $\mu,t$ with $uv=p$ and $\varphi(v)=p\,\mathrm{can}(v)$. If we set $\sigma=\mathrm{can}(v)^{-1}$, applying the two maps to $uv=p$ gives $\mathrm{can}(u)=p\sigma$ and $\varphi(u)=\sigma$. On $W(k)$, $\varphi$ is the Witt vector Frobenius since it lifts the $p$th power map on $k$.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=126) — Proposition IV.4.6, Lemma IV.4.7 and its proof on p. 127, Corollary IV.4.8, and the paragraph after Corollary IV.4.16 on p. 131 for the exact normalization.
- [Bhatt–Morrow–Scholze · Topological Hochschild homology and integral p-adic Hodge theory (2019)](https://numdam.org/item/10.1007/s10240-019-00106-9.pdf#page=47) — Propositions 6.2–3 and their proof, specialized to a perfect field with the generators above.
