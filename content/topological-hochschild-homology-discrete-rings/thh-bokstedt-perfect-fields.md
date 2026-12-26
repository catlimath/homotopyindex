---
title: THH of the prime field and perfect fields · Bökstedt periodicity
kind: Coefficients
browse: trace
objects:
  - thh-fp
  - thh-fq
  - hf
aliases:
  - Bokstedt periodicity
  - Bökstedt generator
  - sigma^2 p
  - σ²p
  - double suspension of p
  - THH of finite fields
  - THH of perfect fields
  - THH(HF_p) coefficients
  - THH(F_p) homotopy ring
  - absolute THH(F_p)
  - THH(Fq)
  - $\pi_*\mathrm{THH}(\mathbb F_p)\cong\mathbb F_p[x]$ and $\pi_*\mathrm{THH}(k)\cong k[x]$, $|x|=2$ · Bökstedt periodicity
  - cyclotomic Frobenius THH Fp
  - THH(Fp) Tate
  - THH Cp Tate
  - THH(F_p)^{tC_p}
  - Segal conjecture for THH(Fp)
  - invert Bokstedt class
  - $\varphi_p:\mathrm{THH}(\mathbb F_p)\to\mathrm{THH}(\mathbb F_p)^{tC_p}$ · Connective cover
  - THH of Fp · Cyclotomic Frobenius into the C_p Tate construction
related:
  - thh-fp-relative-z
  - thh-fp-relative-z-coefficients
  - tc-minus-tp-perfect-fields
names:
  - THH(HF_p)
  - THH(F_q)
  - Bökstedt periodicity
  - THH(F_p)
  - topological Hochschild homology of perfect fields
  - name: C_p Tate construction of THH(F_p)
    heading: Cyclotomic Frobenius
  - name: Tate-valued Frobenius of the prime field
    heading: Cyclotomic Frobenius
  - name: cyclotomic Frobenius on THH(F_p)
    heading: Cyclotomic Frobenius
  - name: Cyclotomic Frobenius on the Bokstedt generator and its circle fixed point lift
    heading: Cyclotomic Frobenius
  - name: Bökstedt class
    heading: Choice of generator
  - name: Bökstedt generator
    heading: Choice of generator
  - name: Bokstedt generator of THH(F_p) as the double suspension of p
    heading: Choice of generator
  - name: Map on Bökstedt generators from THH(F_p) to THH of a perfect field
    heading: Choice of generator
index:
  - term: Bökstedt periodicity
    principal: true
  - Bökstedt class
  - derived Hochschild homology
  - perfect field
  - term: cyclotomic Frobenius
    principal: true
  - Tate construction
crossReferenceTitle: THH of the prime field and perfect fields · Bökstedt periodicity
---

# Bökstedt periodicity

## Result

If $k$ is a perfect field of characteristic $p$, then

$$
\mathrm{THH}_*(k)=k[\mu],\qquad |\mu|=2.
$$ {.primary}

## Details

### Choice of generator {.paragraph}

We take $\mu$ to be the image of the Bökstedt class of $\mathbb F_p$, [normalized](#reference/thh-fp-relative-integers?at=thh-fp-relative-z) to correspond to $p\bmod p^2$ in $\mathrm{HH}_2(\mathbb F_p/\mathbb Z)$.

### Cyclotomic Frobenius {.paragraph}

The cyclotomic Frobenius identifies $\mathrm{THH}(k)$ with the connective cover of $\mathrm{THH}(k)^{tC_p}$. On homotopy groups it is given by

$$
\begin{aligned}
\mathrm{THH}_*(k)&\xrightarrow{\ \varphi_p\ }\pi_*(\mathrm{THH}(k)^{tC_p})\\
k[\mu]&\longrightarrow k[\bar\sigma^{\pm1}]\\
a&\longmapsto a^p\qquad(a\in k)\\
\mu&\longmapsto\bar\sigma .
\end{aligned}
$$

Here we identify $\pi_0(\mathrm{THH}(k)^{tC_p})$ with $k$ via the augmentation to $k^{tC_p}$, and $\bar\sigma$ is the restriction of the degree-two unit $\sigma$ in [$\mathrm{TP}_*(k)$](#reference/topological-hochschild-homology-discrete-rings?at=tc-minus-tp-perfect-fields).

## Sources

- [Hesselholt–Madsen · On the K-theory of finite algebras over Witt vectors of perfect fields (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HM1.pdf#page=43) — Corollary 5.5, p. 71, for extension of scalars from the prime field.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=125) — Propositions IV.4.2–3, Theorem IV.4.4, and Corollary IV.4.13 for the prime field.
- [Bhatt–Morrow–Scholze · Topological Hochschild homology and integral p-adic Hodge theory (2019)](https://numdam.org/item/10.1007/s10240-019-00106-9.pdf#page=45) — Theorem 6.1 and Proposition 6.2, especially the proof on pp. 246–247, for Frobenius and the identification of the target coefficients.
