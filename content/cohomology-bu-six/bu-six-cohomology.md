---
title: 'The cohomology ring for an even periodic theory'
crossReferenceTitle: 'The cohomology of $BU\langle6\rangle$ for even periodic $E$'
kind: Cohomology
related: [bu-six-homology, bu-cover-mod-p]
objects: [bu-six, cp]
names:
  - E^*(BU⟨6⟩)
  - 'E^*(BU<6>)'
  - 'E^0(BU⟨6⟩)'
  - name: cup product on BU<6>
    heading: The dual of the cocycle algebra
---

# The cohomology ring for an even periodic theory

## Result

Let $BU\langle6\rangle$ be the fiber of $c_2\colon BSU\to K(\mathbb Z,4)$. For a homotopy-commutative even periodic ring spectrum $E$, let $y_i\in E^{2i}(BU\langle6\rangle)$ lift $u_{2i}\otimes1$ in the Atiyah–Hirzebruch filtration, where the $u_{2i}$ are [integral polynomial generators](#reference/cohomology-bu-six?at=bu-six-ordinary). Then
$$E^*(BU\langle6\rangle)\cong E^*[[y_3,y_4,\ldots]],\qquad |y_i|=2i.$$ {.primary}

## Details

### Explanation {.explanation}

The series ring is completed with respect to $\mathrm{wt}(y_i)=i$.

The integral cohomology is polynomial on one generator in each even degree starting at six. Both it and the coefficients of $E$ are concentrated in even degrees, so the Atiyah–Hirzebruch spectral sequence collapses. The filtration is complete and separated by duality with the exhaustive homology filtration, whose successive quotients are free over $E_*$. Monomials in the lifts give a basis on the associated graded, hence the completed presentation.

### The dual of the cocycle algebra

For even periodic $E$, let $A=E_0[b_{ijk}\mid i,j,k\ge1]/I$ be the [homology algebra of symmetric $3$-cocycles](#reference/homology-bu-six?at=bu-six-homology) in a degree-zero coordinate on $\mathbb{CP}^\infty$. Let $L_1,L_2,L_3$ be the tautological lines from the three projective factors. For the map $\lambda$ classifying $(L_1-1)(L_2-1)(L_3-1)$, write
$$B(x,y,z)=1+\sum_{i,j,k\ge1}b_{ijk}x^iy^jz^k,\qquad
P_m=\prod_{r=1}^m B(x_r,y_r,z_r).$$
For $m\ge1$, let $\lambda_m$ be the Whitney sum of $m$ copies of $\lambda$ on independent factors. Then
$$\begin{aligned}
\lambda_m^*\colon E^0(BU\langle6\rangle)&\longrightarrow E^0((\mathbb{CP}^\infty)^{3m})\\
\operatorname{Hom}_{E_0}(A,E_0)&\longrightarrow E_0[[x_1,y_1,z_1,\ldots,x_m,y_m,z_m]]\\
a&\longmapsto\langle a,P_m\rangle.
\end{aligned}$$ {.computation}
The pairing is coefficientwise. These pullbacks jointly detect classes and give the cup product by
$$\langle ab,P_m\rangle=\langle a,P_m\rangle\langle b,P_m\rangle.$$ {.computation}

### Explanation {.explanation}

The coefficients of $P_m$ include every monomial of length at most $m$ in the homology generators. Evaluating on all $m$ therefore determines a functional on $A$.

## Sources

- [Ando–Hopkins–Strickland · Elliptic spectra, the Witten genus and the theorem of the cube](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — Equations (2.8a–c) and Theorem 2.9 give the homology presentation. Corollary 4.7 and §2.1.2 give evenness and duality. The cup product follows by dualizing the diagonal. The power series presentation follows by filtered comparison using Proposition 4.6, Corollary 4.7, and the collapse in the proof of Proposition 4.16.
