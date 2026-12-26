---
title: 'The integral cooperations of MU'
display: 'The left and right units'
crossReferenceTitle: 'The left and right unit maps $\eta_L,\eta_R\colon\mathrm{MU}\to\mathrm{MU}\otimes\mathrm{MU}$'
kind: Cooperations
objects: [mu]
aliases: ['MU_*MU', 'MU cooperations', 'Lazard Hopf algebroid', 'strict isomorphisms of formal group laws', 'right unit on complex projective spaces', 'coproduct on MU_*MU']
related: [mu-coefficients, mu-cpn-generators, bp-hopf-algebroid, mu-landweber-novikov-operations]
names:
  - right unit of MU
  - left unit of MU
  - left and right units of MU on polynomial generators
  - eta R on Lazard generators
  - right unit of MU_*MU
index:
  - right unit
---

# The left and right units

## Result

Let $L=\mathrm{MU}_*$. Write $z_R=f(z_L)$ with $f(t)=t+\sum_{i\ge1}b_it^{i+1}$ and $g=f^{-1}$. Let $\iota\colon\mathbb S\to\mathrm{MU}$ be the unit. The maps $1\otimes\iota$ and $\iota\otimes1$ induce $\eta_L$ and $\eta_R$, respectively. Write $a_{ij}=[s^it^j](s+_{\mathrm{MU}}t)$. Then
$$\begin{aligned}
\eta_L,\eta_R\colon L&\longrightarrow L[b_1,b_2,\ldots],\\
\eta_L(a_{ij})&=a_{ij},\\
\eta_R(a_{ij})&=[s^it^j]\, f\bigl(g(s)+_{\mathrm{MU}}g(t)\bigr).
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The two orientations satisfy $f(s+_{\mathrm{MU}}t)=f(s)+_R f(t)$, where $+_R$ is the right formal group law. Substitute $g(s)$ and $g(t)$ and compare coefficients.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.5(ii) and Corollary 6.5: polynomial generators and orientations; Corollary 9.2, Proposition 9.4 and (9.5): change of logarithm; Theorem 11.3(ii)–(iv): structure maps.
- [Peterson · Formal Geometry and Bordism Operations (corrected notes)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf) — Lemma 2.6.7 and Corollary 2.6.11, pp. 112–114: the two orientations and the universal strict isomorphism.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2) — §2.2, p. 5, for $f$ from the left law to the right law and the formulas for $\eta_R(a_{ij})$.
