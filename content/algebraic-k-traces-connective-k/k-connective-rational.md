---
kind: Homotopy groups
browse: trace
title: Rational algebraic K-theory of ku, ko, and the Adams summand
aliases:
  - Rational $K$-theory of the uncompleted inputs
crossReferenceTitle: Rational algebraic K-theory of ku, ko, and the Adams summand
objects:
  - ell
  - ku-connective
  - ko-connective
names:
  - rational K(ku)
  - rational K(ko)
  - rational K theory of the Adams summand
---

# Rational $K$-theory of the uncompleted inputs

## Result

For $R=ku$, $ko$, or the $p$-local Adams summand $\ell$, the map $K(R)\to K(\pi_0R)$ splits rationally. Write $K(R,\pi_0R)$ for its fiber and choose $x$ with $\pi_*R\otimes\mathbb Q=\mathbb Q[x]$. The Bökstedt trace identifies the relative summand with the polynomial one-forms as follows.

$$
\begin{aligned}
K_*(R,\pi_0R)_{\mathbb Q}
 &\xrightarrow{\mathrm{tr}}
 \mathrm{THH}_*(R)_{\mathbb Q}\\
\mathbb Q[x]\{dx\}&\hookrightarrow
 \mathbb Q[x]\otimes\Lambda(dx).
\end{aligned}
$$ {.primary}

Here $dx$ is the image of $x$ under the circle operator, so $|dx|=|x|+1$. For each $m\ge1$, the form $x^{m-1}dx$ gives one relative rational class. Taking $x=u$ for $ku$, $\alpha$ for $ko$, and $v_1$ for $\ell$ puts this class in degree $2m+1$, $4m+1$, and $(2p-2)m+1$, respectively. The other summand is the rationalization of $K(\mathbb Z)$ for $ku$ and $ko$, and of $K(\mathbb Z_{(p)})$ for $\ell$.

## Details

### Explanation {.explanation}

In this case the relative rational trace theorem identifies the relative groups with the image of Connes' operator $B$. Since $B(x^m)=mx^{m-1}dx$ and we can divide by $m$ over $\mathbb Q$, this image is precisely $\mathbb Q[x]\{dx\}$.

## Sources

- [Ausoni and Rognes · Rational algebraic $K$-theory of topological $K$-theory (2012)](https://www.math.univ-paris13.fr/~ausoni/papers/ausoni-rognes-rational.pdf#page=12) — Corollary 2.4, Lemma 3.2, and Theorem 3.3. For $\ell$ at $p=2$, the result follows by applying Corollary 2.4 to $ku_{(2)}$.
