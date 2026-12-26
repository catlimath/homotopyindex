---
kind: Homology
objects: [sphere, en, kn]
aliases:
  - 'Completed Morava $E$-homology of each layer'
  - 'Morava E homology of Goodwillie layers of spheres'
  - 'v_n periodic Goodwillie tower of the sphere'
related: [goodwillie-odd-stages, goodwillie-sphere-odd-layers, v1-odd-spheres-odd]
names:
  - truncation of the Goodwillie tower of an odd sphere in v_h-periodic homotopy
  - name: rank of completed Morava E-homology of the Goodwillie layers of odd spheres
    heading: Completed $E_h$-homology of each layer
  - name: Height one attaching map for the Goodwillie tower
    heading: The boundary at height one
index:
  - Bousfield–Kuhn functor
  - Goodwillie tower
---

# The tower in $v_h$-periodic homotopy

## Result

Fix $h\ge1$. For $X=S^{2m+1}_{(p)}$, the approximation $X\to P_{p^h}X$ induces an isomorphism on $v_h$-periodic homotopy. In terms of the Bousfield–Kuhn functor $\Phi_h$ at height $h$, we have
$$\Phi_h X\xrightarrow{\sim}\Phi_h P_{p^h}X.$$ {.primary}
Applying $\Phi_h$ to the [tower](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-stages) leaves just $h+1$ possibly nontrivial layers. They are the $T(h)$-localizations of the layer spectra,
$$L_{T(h)}L_1,\quad L_{T(h)}L_p,\quad \ldots,\quad L_{T(h)}L_{p^h}.$$

## Details

### Completed $E_h$-homology of each layer

Let $E=E_h$ be Morava $E$-theory for the Honda formal group over $\mathbb F_{p^h}$ and write $E_*^\vee Y=\pi_* L_{K(h)}(E\otimes Y)$. The map $L_{p^k}\to L_{T(h)}L_{p^k}$ induces an isomorphism on $E_*^\vee$. For $d=2m+1$, the completed homology is free over $E_*$ on generators of degree $d-k$, with ranks given by
$$\sum_{k\ge0}\operatorname{rank}_{E_*}E_*^\vee L_{p^k}\,z^k
=\prod_{a=0}^{h-1}(1+p^a z).$$ {.computation}
At height one the ranks are $1,1$, and at height two they are $1,p+1,p$.

### The boundary at height one

Let $X=S^{2m+1}$ and $E=\mathrm{KU}_p^\wedge$. At height one only $L_1$ and $L_p$ contribute to the tower, giving a fiber sequence
$$L_{T(1)}L_p\longrightarrow\Phi_1 X\longrightarrow L_{T(1)}L_1.$$
The generators of $E_*^\vee L_1$ and $E_*^\vee L_p$ have degrees $2m+1$ and $2m$, respectively. By periodicity, the long exact sequence in completed $E$-homology reduces to
$$0\to E_1^\vee\Phi_1 X\to\underbrace{E_1^\vee L_1}_{\mathbb Z_p}\xrightarrow{\partial}\underbrace{E_0^\vee L_p}_{\mathbb Z_p}\to E_0^\vee\Phi_1 X\to0.$$

By the calculation of Behrens and Rezk, the boundary $\partial$ is dual, up to sign, to the Adams operation $\psi^p$ on $\widetilde E^0(S^{2m})$. Write $b=[L]-1$ for the Bott class on $S^2=\mathbb{CP}^1$, where $L$ is the tautological line. The external product $b^{\boxtimes m}$ generates $\widetilde E^0(S^{2m})$, and since $b^2=0$ on $S^2$,
$$\begin{aligned}
\psi^p(b)&=(1+b)^p-1=pb,\\
\psi^p(b^{\boxtimes m})&=(pb)^{\boxtimes m}=p^m b^{\boxtimes m}.
\end{aligned}$$
In suitable bases $\partial$ is multiplication by $p^m$, so
$$E_q^\vee\Phi_1 S^{2m+1}\cong
\begin{cases}
\operatorname{coker}\partial\cong\mathbb Z/p^m&q\text{ even},\\
\ker\partial=0&q\text{ odd}.
\end{cases}$$ {.computation}

### Explanation {.explanation}

Behrens and Rezk identify the boundary with the dual of the first Koszul differential. For $S^{2m+1}=\Sigma S^{2m}$, suspension identifies the operations on indecomposables in degree $2m+1$ with the additive operations in degree $2m$. At height one the latter form the polynomial algebra $\mathbb Z_p[\psi^p]$. Its augmentation sends $\psi^p$ to zero, so the first Koszul differential is, up to sign, the action of $\psi^p$ on $\widetilde E^0(S^{2m})$.

### Example. $S^3$ and $S^5$ at $p=3$

The two layers have the same ranks in both towers. For $S^3$ the boundary is computed on $b$, and for $S^5$ on $b\boxtimes b$.
$$\begin{array}{c|ccccc}
X & E_1^\vee L_1 & \xrightarrow{\partial} & E_0^\vee L_3 & \to & E_0^\vee\Phi_1 X\\ \hline
S^3 & \mathbb Z_3 & \xrightarrow{\times 3} & \mathbb Z_3 & \to & \mathbb Z/3\\
S^5 & \mathbb Z_3 & \xrightarrow{\times 9} & \mathbb Z_3 & \to & \mathbb Z/9
\end{array}$$

## Sources

- [Arone–Mahowald · The Goodwillie tower of the identity functor and the unstable periodic homotopy of spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/arone-mahowald.pdf) — §4.1 and Theorem 4.1 for periodic truncation.
- [Brantner–Heuts · The $v_n$-periodic Goodwillie tower on wedges and cofibres](https://arxiv.org/abs/1612.02694) — Definition 1.3 and Theorem 1.4: convergence and finiteness in the Bousfield–Kuhn formulation.
- [Behrens–Rezk · The Bousfield–Kuhn functor and topological André–Quillen cohomology](https://arxiv.org/abs/1712.03045v3) — §1: completed $E$-homology convention; (5.3), proof of Lemma 5.6, and Theorem 5.9: the shift, even grading, and Koszul term; (2.11)–(2.14) and Theorem 9.1 for the suspension isomorphism and the identification of the attaching maps with the dual Koszul differentials.
- [Rezk · Rings of power operations for Morava E-theories are Koszul](https://arxiv.org/abs/1204.4831v2) — Example 1.4 for the algebra of operations at height one. Proof of Proposition 8.8: the rank polynomial for the Koszul terms.
- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Theorem 8.9 for the finite tower and its $T(h)$-local layers.
- [Rezk · Power operations in Morava E-theory: structure and calculations, draft (2013)](https://www.rezk.web.illinois.edu/power-ops-ht-2.pdf) — Example 2.13 and §§8.2–8.4 for the two-term complex. His sphere is $S^{2m-1}$, so his exponent $m-1$ becomes $m$ here. The Bott class calculation above evaluates the differential in complex $K$-theory.
- [Zhu · Morava E-homology of Bousfield–Kuhn functors on odd-dimensional spheres (2018)](https://yifeizhu.github.io/bkos.pdf#page=4) — §1.2, Proposition 5, for the two completed homology groups.
