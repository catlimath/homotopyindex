---
title: 'The $K(n)$-local Tate construction for a finite group acting trivially on $E_n$'
group: 'Characters, transfers and change of height'
keywords: Greenlees Sadofsky Tate vanishing norm map Morava E theory
objects: [kn, en]
alsoIn: [maps]
legacy: proposal
names:
  - K(n)-local norm equivalence
  - K(n)-local Tate vanishing
  - name: K(n) local Tate vanishing for Morava E theory
    heading: Example. Morava $E$-theory
  - name: K(n) local norm equivalence for Morava E with trivial finite group action
    heading: Example. Morava $E$-theory
index:
  - term: Tate vanishing
    principal: true
  - term: norm map
    principal: true
  - homotopy orbits
---

# The $K(n)$-local norm

## Result

Let $G$ be a finite group acting on a $K(n)$-local spectrum $X$. The norm becomes an equivalence after $K(n)$-localization,
$$\mathrm{Nm}\colon L_{K(n)}(X_{hG})\xrightarrow{\simeq}X^{hG},
\qquad L_{K(n)}(X^{tG})\simeq 0.$$ {.primary}
The homotopy fixed points are already $K(n)$-local. The homotopy orbits need not be, even for the trivial action.

## Details

### Example. The trivial action on $\mathrm{KU}_p^\wedge$

Although $\mathrm{KU}_p^\wedge$ is $K(1)$-local, its Tate spectrum for the trivial $C_p$-action is nonzero. Its [homotopy groups](#reference/chromatic-tate-fixed-points?at=ku-tate-trivial) are rational, so $K(1)$-localization kills the Tate spectrum. Explicitly,
$$\pi_*\bigl((\mathrm{KU}_p^\wedge)^{tC_p}\bigr)\cong\mathbb Q_p(\zeta_p)[u^{\pm1}],
\qquad L_{K(1)}\bigl((\mathrm{KU}_p^\wedge)^{tC_p}\bigr)\simeq 0.$$

### Example. Morava $E$-theory

Let $n\ge1$ and let a finite group $G$ act trivially on $E_n$. Then the norm identifies the completed $E_n$-homology of $BG$ with its $E_n$-cohomology,
$$\begin{aligned}
L_{K(n)}(E_n\otimes\Sigma^\infty_+BG)&\xrightarrow{\simeq}E_n^{hG},\\
\pi_q L_{K(n)}(E_n\otimes\Sigma^\infty_+BG)&\xrightarrow{\cong}E_n^{-q}(BG).
\end{aligned}$$
In particular, for $G=C_p$ and $q=0$ we obtain
$$\pi_0 L_{K(n)}(E_n\otimes\Sigma^\infty_+BC_p)
\xrightarrow[\cong]{\mathrm{Nm}} E_n^0(BC_p)
\cong (E_n)_0[[z]]/([p]_F(z)).$$
Here $z$ is the restriction of a [degree-zero coordinate](#reference/cohomology-bcp?at=bcp-en-cohomology) $t\in E_n^0(\mathbb{CP}^\infty)$ to $BC_p$, and $F$ is the formal group law in the coordinate $t$.

## Sources

- [Clausen–Mathew · A short proof of telescopic Tate vanishing (2017)](https://arxiv.org/pdf/1608.02063) — Theorem 1.1 (Greenlees–Sadofsky and Hovey–Sadofsky) and Definition 2.2, including localization of the homotopy orbits.
- [Ando–Morava–Sadofsky · Completions of Z/(p)-Tate cohomology of periodic spectra (1998)](https://arxiv.org/pdf/math/9808141#page=6) — Lemma 2.1 for the height-one example.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://arxiv.org/pdf/math/0502183#page=32) — §5.5.1 for the $K(1)$-locality of $\mathrm{KU}_p^\wedge$.
- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories (2000)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf#page=25) — Lemma 5.7 for the cyclic calculation, applied with the degree-zero coordinate of Morava $E$-theory.
