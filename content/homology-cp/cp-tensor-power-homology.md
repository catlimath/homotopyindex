---
kind: Homology
browse: maps
objects: [cp, kn, ku-periodic]
aliases: ['p series on Morava K homology of CP infinity', 'tensor power on KU homology of CP infinity', 'conjugation on the KU line duals']
related: [cp-general-cohomology, ku-line-power, cp-general-homology]
names:
  - Tensor power map on CP infinity homology
  - name: p-th tensor power self map of CP infinity on K(n)-homology
    heading: Example. The $p$th power in Morava $K$-theory
  - name: tensor powers of the universal line in KU_0(CP∞)
    heading: Example. Tensor powers in $\mathrm{KU}_0$
index:
  - p-series
  - Honda formal group
  - multiplicative formal group
---

# Tensor powers on $E_*(\mathbb{CP}^\infty)$

## Result

Let $[k]\colon\mathbb{CP}^\infty\to\mathbb{CP}^\infty$ classify the $k$th tensor power of the tautological line $L$, for $k\in\mathbb Z$. Fix a complex orientation of $E$ and let $\beta_i$ be dual to $x^i$ for $x=c_1^E(L)$. Then
$$\begin{aligned}
[k]_*\colon E_*(\mathbb{CP}^\infty)&\longrightarrow E_*(\mathbb{CP}^\infty)\\
E_*\{\beta_0,\beta_1,\ldots\}&\longrightarrow E_*\{\beta_0,\beta_1,\ldots\}\\
\beta_i&\longmapsto\sum_{j=0}^i\bigl([x^i][k]_E(x)^j\bigr)\beta_j.
\end{aligned}$$ {.primary}
Here $[x^i]$ extracts the coefficient of $x^i$ and $[k]_E$ is the $k$-series of the chosen orientation.

## Details

### Explanation {.explanation}

The coefficient of $\beta_j$ is $\langle\beta_i,[k]^*x^j\rangle$ and $[k]^*x=[k]_E(x)$.

### Example. The $p$th power in Morava $K$-theory

At a prime $p$ and height $n\ge1$, choose the Honda coordinate $x=c_1^{K(n)}(L)$ with $[p]_{K(n)}(x)=v_n x^{p^n}$ and $|v_n|=2(p^n-1)$. For $\beta_i$ dual to $x^i$, the $p$th tensor power induces
$$\begin{aligned}
[p]_*\colon K(n)_*(\mathbb{CP}^\infty)&\longrightarrow K(n)_*(\mathbb{CP}^\infty)\\
K(n)_*\{\beta_0,\beta_1,\ldots\}&\longrightarrow K(n)_*\{\beta_0,\beta_1,\ldots\}\\
\beta_i&\longmapsto\begin{cases}v_n^j\beta_j,&i=jp^n,\\0,&p^n\nmid i.\end{cases}
\end{aligned}$$

### Example. Tensor powers in $\mathrm{KU}_0$

Let $u\in\pi_2\mathrm{KU}$ be the Bott unit and put $X=[L]-1$ for the tautological line on $\mathbb{CP}^\infty$. If $\beta_i$ is dual to $(u^{-1}X)^i$, then $u^{-i}\beta_i$ is dual to $X^i$ in degree zero. For $k\in\mathbb Z$, the $k$th tensor power pulls $X$ back to $(1+X)^k-1$, so
$$\begin{aligned}
[k]_*\colon\mathrm{KU}_0(\mathbb{CP}^\infty)&\longrightarrow\mathrm{KU}_0(\mathbb{CP}^\infty)\\
\mathbb Z\{u^{-i}\beta_i\mid i\ge0\}&\longrightarrow\mathbb Z\{u^{-j}\beta_j\mid j\ge0\}\\
u^{-i}\beta_i&\longmapsto\sum_{j=0}^i\bigl([X^i]((1+X)^k-1)^j\bigr)u^{-j}\beta_j.
\end{aligned}$$
Conjugation ($k=-1$) substitutes $-X/(1+X)$ for $X$. For $k\ge1$ the pullback agrees with the [Adams operation](#reference/cohomology-cp?at=ku-line-power) on $\mathrm{KU}^0$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 2.14(ii)–(v): Kronecker-dual basis, projective stages and products; Corollary 2.18 for the diagonal.
- [Lurie · Complex-Oriented Cohomology Theories (Lecture 4)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Examples 8–9 and Proposition 10: inverse limits and the tensor product map.

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorems 5.4–5.5, pp. 709–710: tensor powers and the Honda $p$-series at odd primes; pair with the duals to powers of the line class.
- [Cheng · Poincaré duality in Morava K-theory for classifying spaces of orbifolds](https://arxiv.org/pdf/1305.2731) — §6.2, opening paragraph: the $p$-series of the tensor-power map in the standard orientation at any prime. At $p=2$, pair $(v_nx^{2^n})^j$ with $\beta_i$ in the same way.
- [Civan–Ray · Homotopy decompositions and K-theory of Bott towers (2005)](https://arxiv.org/abs/math/0408261v1) — (2.2), the convention before (2.14), and (2.14)–(2.15): the virtual-line coordinate, conjugation and tensor products. Dualize substitution for the $k$th tensor power on finite skeleta.
