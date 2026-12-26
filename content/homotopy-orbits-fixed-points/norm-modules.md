---
kind: Group cohomology
objects: [hz, bcp]
related: [tate-cofiber, bcp-hz-cohomology]
names:
  - name: Homotopy orbits of the integers
    heading: Example. The integers
  - name: Homotopy fixed points of the integers
    heading: Example. The integers
  - Norm on coinvariants
  - Homotopy orbits of Eilenberg–MacLane spectra
  - Homotopy fixed points of Eilenberg–MacLane spectra
  - name: Norm of a permutation module
    heading: Example. Permutation modules
index:
  - coinvariants
  - invariants
  - group homology
---

# Coinvariants and invariants

## Result

The homotopy orbits and homotopy fixed points are the colimit and limit of the action $BG\to\mathrm{Sp}$, respectively. On homotopy groups, the canonical map $j\colon X\to X_{hG}$ identifies translates of a class, and restriction $\mathrm{res}\colon X^{hG}\to X$ takes values in the invariants. Together with the norm these give maps
$$(\pi_q X)_G\xrightarrow{j}\pi_q(X_{hG})
\xrightarrow{\mathrm{Nm}}\pi_q(X^{hG})\xrightarrow{\mathrm{res}}(\pi_q X)^G,$$
whose composite is the algebraic norm $[x]\mapsto\sum_{g\in G}gx$.

## Details

### Eilenberg–MacLane spectra

Let $M$ be a $G$-module, regarded also as an Eilenberg–MacLane spectrum. For $i\ge0$ we have
$$\pi_i M_{hG}\cong H_i(G;M),\qquad
\pi_{-i}M^{hG}\cong H^i(G;M).$$ {.primary}
The remaining homotopy groups on each side vanish. In degree zero $j$ identifies $\pi_0 M_{hG}$ with $M_G$ and restriction identifies $\pi_0 M^{hG}$ with $M^G$. The norm is
$$\begin{aligned}
\mathrm{Nm}\colon M_G&\longrightarrow M^G\\
[m]&\longmapsto\sum_{g\in G}gm.
\end{aligned}$$

### Example. The integers

For the trivial action of $C_p$ on $\mathbb Z$, the norm in degree zero is multiplication by $p$. The homotopy groups on the two sides are
$$\begin{array}{c|cccccc}
i&0&1&2&3&4&\cdots\\ \hline
\pi_i(\mathbb Z_{hC_p})&\mathbb Z&\mathbb Z/p&0&\mathbb Z/p&0&\cdots\\
\pi_{-i}(\mathbb Z^{hC_p})&\mathbb Z&0&\mathbb Z/p&0&\mathbb Z/p&\cdots
\end{array}$$

### Explanation {.explanation}

For $C_p=\langle g\rangle$ the periodic resolution of $\mathbb Z$ alternates $g-1$ and $1+g+\cdots+g^{p-1}$. With trivial coefficients these act by $0$ and $p$. The chain and cochain complexes, starting in degree zero, are
$$\begin{aligned}
\mathbb Z&\xleftarrow{0}\mathbb Z\xleftarrow{p}\mathbb Z\xleftarrow{0}\mathbb Z\xleftarrow{p}\cdots,\\
\mathbb Z&\xrightarrow{0}\mathbb Z\xrightarrow{p}\mathbb Z\xrightarrow{0}\mathbb Z\xrightarrow{p}\cdots.
\end{aligned}$$

### Example. Permutation modules

For $M=\mathbb Z[G/H]$, write $e_{aH}$ for the basis element corresponding to $aH$. In degree zero the norm is given by
$$\begin{aligned}
\mathrm{Nm}\colon M_G&\longrightarrow M^G\\
\mathbb Z\{[e_H]\}&\longrightarrow \mathbb Z\Bigl\{\sum_{aH\in G/H}e_{aH}\Bigr\}\\
[e_H]&\longmapsto |H|\sum_{aH\in G/H}e_{aH}.
\end{aligned}$$
For the regular module $\mathbb Z[C_p]$ this takes $[1]$ to the generator $1+g+\cdots+g^{p-1}$, where $g$ generates $C_p$. In this case the norm is an isomorphism in every degree.

## Sources

- [Hedenlund · The Tate construction and spectral sequences (2018)](https://www.math.ru.nl/~sagave/east2018/tate_construction_talk_EAST2018.pdf#page=2) — §§1.1–1.2, including Example 1.3. The permutation module formula follows by counting cosets.
- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/pdf/1401.2581#page=10) — §4, the algebraic norm and its spectral counterpart.
- [Weibel · Group Homology and Cohomology (1994)](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf#page=8) — Calculation 6.2.1, Theorem 6.2.2, and Example 6.2.3 for the cyclic resolution and the integer calculation.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=11) — Definition I.1.5 and Example I.1.11. The formula for the composite follows by naturality from the free orbit, as explained under trivial and induced actions.
