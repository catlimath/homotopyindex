---
kind: Localization
alsoIn:
  - homology
objects:
  - ku-periodic
  - cp
  - hz
  - hf
related:
  - ku-integral-cooperations
  - cp-general-homology
aliases:
  - Snaith theorem
  - Snaith's theorem
  - Sigma^infty_+ CP^infty[beta^-1]
  - Bott-inverted CP infinity
  - KU from CP infinity
  - H_*(KU;Z)
  - H_*(KU;F_p)
  - homology of KU
  - ordinary integral homology of KU
  - homology of KU with integral coefficients
  - mod p homology of KU
  - HZ smash KU
  - 'Snaith theorem: KU as Bott-inverted Sigma^infty_+ CP^infty, and H_*(KU)'
names:
  - Bott-inverted CP infinity
  - H_*(KU;Z)
  - H_*(KU;F_p)
  - Bott inversion of CP infinity
  - Snaith theorem for KU
  - integral homology of periodic complex K-theory
  - integral Hurewicz map for the Bott-inverted KU spectrum
  - name: ordinary homology of KU
    heading: Ordinary homology
index:
  - Bott inversion
  - Bott element
  - Hurewicz homomorphism
  - divided power algebra
  - tensor product of line bundles
crossReferenceTitle: Periodic real and complex $K$-theory · $\mathrm{KO}$ and $\mathrm{KU}$ · Snaith’s theorem and the homology of $\mathrm{KU}$
title: Snaith’s theorem and the homology of $\mathrm{KU}$
---

# Snaith’s theorem and the homology of $\mathrm{KU}$

## Result

Tensor product of lines gives $\mathbb{CP}^\infty$ its multiplication. The tautological line $L$ induces an equivalence of $E_\infty$-rings
$$
\begin{gathered}
(\Sigma^\infty_+\mathbb{CP}^\infty)[b^{-1}]
\xrightarrow{\ \simeq\ }\mathrm{KU},\\
b\longmapsto u=[L|_{\mathbb{CP}^1}]-1.
\end{gathered}
$$ {.primary}

Here $b$ is the stable difference between the inclusion of $\mathbb{CP}^1$ and the constant map at the trivial line. Taking the dual line instead sends $b$ to $-u$.

## Details

### Ordinary homology {.paragraph}

The integral Hurewicz map is the inclusion
$$
\mathbb Z[u^{\pm1}]\hookrightarrow
H_*(\mathrm{KU};\mathbb Z)\cong\mathbb Q[u^{\pm1}],
$$
where $u$ also denotes the image of the Bott class. At every prime $p$ we have $H_*(\mathrm{KU};\mathbb F_p)=0$.

### Explanation {.explanation}

Let $b_n$ be dual to $c_1(L^\vee)^n$. The Hurewicz image of $b$ is $b_1$, so taking homology of the telescope gives
$$
H_*(\mathrm{KU};R)\cong
H_*(\mathbb{CP}^\infty;R)[b_1^{-1}].
$$
In the Pontryagin ring $b_1^n=n!\,b_n$. Over the integers, $b_n b_1^{-n}$ therefore inverts $n!$, and every $b_n$ becomes $b_1^n/n!$. Over $\mathbb F_p$, inverting $b_1$ kills the ring since $b_1^p=0$.

## Sources

- [Snaith · Algebraic Cobordism and K-Theory (1979)](https://doi.org/10.1090/memo/0221) — Prologue, Theorem (c) and Part II, Theorem 9.1.1.
- [Gepner and Snaith · On the motivic spectra representing algebraic cobordism and algebraic K-theory](https://arxiv.org/abs/0712.2817) — §1.1 and Proposition 4.2 for the line bundle and Bott class.
- [Hahn and Yuan · Exotic multiplications on periodic complex bordism](https://arxiv.org/abs/1905.00072) — Theorem 1.6 and Remark 1.7 for the commutative ring structure.
- [Peterson · Formal Geometry and Bordism Operations](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf) — Remark 3.1.10, footnote 8, pp. 123–124, for the integral homology calculation.
