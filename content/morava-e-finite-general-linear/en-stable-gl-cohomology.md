---
kind: Cohomology
objects: [en, finite-gl]
aliases: ['E_n^0(BGL(F_q))', 'Morava E cohomology of stable GL over finite fields', 'stable general linear group over a finite field Morava E-theory']
related: [en-finite-gl-cohomology, en-finite-gl-transfer, finite-gl-stable-cohomology]
names:
  - Restriction from BGL(F_q) in Morava E-cohomology for odd p dividing q-1
  - Stable general linear group over a finite field in Morava E-cohomology
index:
  - term: Chern class
    principal: true
  - Frobenius
  - inverse limit
---

# Stabilization and restriction to finite rank

## Result

Let $E=E_n$ be Morava $E$-theory at an odd prime $p\mid q-1$ with $E_0=\mathbb Z_p[[u_1,\ldots,u_{n-1}]]$. Write $G_d=\mathrm{GL}_d(\mathbb F_q)$ and $G=\operatorname*{colim}_d G_d$ under $j_d(g)=\operatorname{diag}(g,1)$. Let $J_d(q)=(c_i^\prime-c_i\mid 1\le i\le d)$ be the ideal of [Frobenius relations](#reference/morava-e-finite-general-linear?at=en-finite-gl-cohomology), where $c_i^\prime$ is obtained from the degree-zero Chern class $c_i$ by replacing each root $x$ by $[q]_E(x)$. Then
$$E^*(BG)\cong\varprojlim_d E_*[[c_1,\ldots,c_d]]/J_d(q).$$ {.primary}
The transition maps are
$$\begin{aligned}
(Bj_d)^*\colon E^*(BG_{d+1})&\longrightarrow E^*(BG_d)\\
E_*[[c_1,\ldots,c_{d+1}]]/J_{d+1}(q)&\longrightarrow E_*[[c_1,\ldots,c_d]]/J_d(q)\\
c_i&\longmapsto c_i\quad (i\le d),\\
c_{d+1}&\longmapsto0.
\end{aligned}$$ {.computation}

## Details

### Explanation {.explanation}

Adding a trivial line sets the last Chern root to zero. Since the transition maps are surjective in every degree, the Milnor $\lim^1$ term vanishes.

## Sources

- [Hutchinson–Marsh–Strickland · Chromatic (co)homology of finite general linear groups (2022)](https://arxiv.org/abs/1907.04970v2) — Theorem 1.1: cohomology rings in finite rank and vanishing in odd degrees; Definitions 5.14 and 5.16, Proposition 5.17, and Remark 11.2: Chern roots and the Frobenius $q$-series.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, Proposition 8.1: the Milnor exact sequence, applied to the union of the classifying spaces of the finite-rank groups.
