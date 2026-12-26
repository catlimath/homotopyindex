---
title: 'Coproduct, counit, and conjugation'
kind: Cooperations
objects: [mu]
index:
  - antipode
names:
  - coproduct on MU cooperations
  - coproduct and conjugation on MU cooperation generators
---

# Coproduct, counit, and conjugation

## Result

Let $L=\mathrm{MU}_*$ and $\Gamma=L[b_1,b_2,\ldots]$, where $z_R=f(z_L)$ for $f(t)=t+\sum_{i\ge1}b_it^{i+1}$. In $\Gamma\otimes_L\Gamma$, where $\eta_R(a)\otimes1=1\otimes\eta_L(a)$ for all $a\in L$, write
$$\begin{aligned}
f_1(t)&=t+\sum_{i\ge1}(b_i\otimes1)t^{i+1},\\
f_2(t)&=t+\sum_{i\ge1}(1\otimes b_i)t^{i+1}.
\end{aligned}$$
For $i>0$ the coproduct, counit, and conjugation are given by
$$\begin{aligned}
\Delta\colon\Gamma&\to\Gamma\otimes_L\Gamma,&b_i&\longmapsto[t^{i+1}]\,f_2(f_1(t)),\\
\epsilon\colon\Gamma&\to L,&b_i&\longmapsto0,\\
\chi\colon\Gamma&\to\Gamma,&b_i&\longmapsto[t^{i+1}]\,f^{-1}(t).
\end{aligned}$$ {.primary}
Conjugation exchanges the two units.

**Example.** $\Delta b_2=b_2\otimes1+2b_1\otimes b_1+1\otimes b_2$ and $\chi(b_2)=2b_1^2-b_2$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.5(ii) and Corollary 6.5: polynomial generators and orientations; Corollary 9.2, Proposition 9.4 and (9.5): change of logarithm; Theorem 11.3(ii)–(iv): structure maps.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2) — §2.3, pp. 5–6. Rognes writes $\psi$ for the coproduct and $\bar b_i$ for the coefficients of $f^{-1}$.
