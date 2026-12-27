---
title: 'Reduction and inclusion maps on K(n)_* K(Z/p^j,q)'
kind: Hopf rings
browse: homology
alsoIn: [maps]
objects: [kn, em-spaces]
aliases:
  - 'K(Z/p^{j+1},q) to K(Z/p^j,q) Morava K-theory'
  - 'reduction mod p^j Eilenberg-Mac Lane Morava K'
  - 'inclusion Z/p^j to Z/p^{j+1} Morava K-homology'
  - 'mixed circle product K(Z/p^j,1) x K(Z/p^{j+1},q-1)'
related:
  - kn-eilenberg-maclane-hopf-ring
  - kn-eilenberg-maclane-prime-powers
  - kn-integral-eilenberg-maclane-bockstein-homology
names:
  - Coefficient reduction and inclusion on K(n)_*K(Z/p^j,q) at odd primes
  - Cyclic coefficient maps on odd-primary Morava K-homology of Eilenberg Mac Lane spaces
  - name: coefficient maps on K(2) homology of K(Z/p,2) and K(Z/p^2,2) at odd primes
    heading: Example. Height two, degree two
index:
  - term: coefficient reduction
    principal: true
  - circle product
  - Hopf ring
---

# Reduction and inclusion on $K(n)_*K(\mathbb Z/p^j,q)$ at odd primes

## Answer

Reduction preserves circle products and lowers every index by $n$; inclusion fixes the first index and raises the others by $n$. Both are given exactly on the $a_I$, with explicit powers of $v_n$.

## Scope

Odd $p$, $1\le n<\infty$, $j\ge1$, $1\le q$; $K(n)_*=\mathbb F_p[v_n^{\pm1}]$, $|v_n|=2(p^n-1)$. The power is for the star (Pontryagin) product.

## Result

Consider the coefficient maps
$$\mathbb Z/p^{j+1}\xrightarrow{\beta\,=\,\mathrm{red}}\mathbb Z/p^j,\qquad \mathbb Z/p^j\xrightarrow{\alpha\,=\,p}\mathbb Z/p^{j+1}.$$
At level $r$, let $z\in K(n)^2(BC_{p^r})$ be the first Chern class of the standard character and let $a_{(i)}$ be dual to $z^{p^i}$, with $0\le i<nr$. On circle products $a_I=a_{(i_1)}\circ\cdots\circ a_{(i_q)}$ the induced maps are
$$\begin{aligned}
\beta_*\colon K(n)_*K(\mathbb Z/p^{j+1},q)&\longrightarrow K(n)_*K(\mathbb Z/p^{j},q)\\
a_I&\longmapsto\begin{cases}0,&\text{some } i_k<n,\\ v_n^{\sum_{s=1}^q p^{i_s-n}}\,a_{(i_1-n,\ldots,i_q-n)},&\text{all } i_k\ge n,\end{cases}
\end{aligned}$$ {.primary}
$$\begin{aligned}
\alpha_*\colon K(n)_*K(\mathbb Z/p^{j},q)&\longrightarrow K(n)_*K(\mathbb Z/p^{j+1},q)\\
a_I&\longmapsto v_n^{-\sum_{s=2}^q p^{i_s}}\,a_{(i_1,\,i_2+n,\ldots,i_q+n)}.
\end{aligned}$$ {.computation}

Reduction preserves both products. Inclusion preserves the Pontryagin product but need not preserve $\circ$. For $i,j\ge1$ there is a short exact sequence of Hopf algebras
$$K(n)_*\to K(n)_*K(\mathbb Z/p^j,q)\xrightarrow{\alpha_*^i}K(n)_*K(\mathbb Z/p^{j+i},q)\xrightarrow{\beta_*^j}K(n)_*K(\mathbb Z/p^i,q)\to K(n)_*.$$

## Coverage

Exact values on all circle monomials $a_I$ and the exact sequences. Not covered: the integral map $\delta_*$ to $K(\mathbb Z,q+1)$ and the colimit over $j$.

## Details

### Example. Height two, degree two

Between the levels $p$ and $p^2$ we have
$$\alpha_*(a_{(0,1)})=v_2^{-p}a_{(0,3)},\qquad \beta_*(a_{(2,3)})=v_2^{1+p}a_{(0,1)},\qquad \beta_*(a_{(0,3)})=0.$$

### Powers of $v_n$ {.explanation}

For $q=1$, $\beta_*(a_{(n+i)})=v_n^{p^i}a_{(i)}$ and $\alpha_*(a_m)=a_m$ for the class dual to $z^m$. The inclusion formula comes from the mixed pairing identity $\alpha_*\bigl(a_{(i)}\circ\beta_*(y)\bigr)=a_{(i)}\circ y$ for $y\in K(n)_*K(\mathbb Z/p^{j+1},q-1)$. That identity is the homology of $(pa)\cdot b=p\,(a\cdot\bar b)$, for $a\in\mathbb Z/p^j$ and $b\in\mathbb Z/p^{j+1}$ with reduction $\bar b$.

Ravenel–Wilson give Proposition 11.4 with $v_n=1$. The graded $\beta_*$ has no undetermined power of $v_n$: Lemma 5.9(b) is stated with $v_n$, and $\beta_*$ preserves $\circ$. For $\alpha_*$, apply the mixed identity with $y=a_{(i_2+n)}\circ\cdots\circ a_{(i_q+n)}$, so that $\beta_*(y)=v_n^{p^{i_2}+\cdots+p^{i_q}}a_{(i_2)}\circ\cdots\circ a_{(i_q)}$. Degree check: $2(p^{i_1}+\sum_{k\ge2}p^{i_k})=-2(p^n-1)\sum_{k\ge2}p^{i_k}+2(p^{i_1}+\sum_{k\ge2}p^{i_k+n})$.

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Proposition 11.4 and its proof, pp. 736–737 (cyclic grading); Lemma 5.9, pp. 711–712; Corollary 13.1, p. 745: exact sequences; introduction, p. 695, for the forms with $v_n^m$.
