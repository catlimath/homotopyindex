---
kind: Picard groups
objects: [tmf-compactified, tmf-periodic]
alsoIn: [maps]
names:
  - Picard groups at level Gamma_0(3)
  - Pic(Tmf_0(3))
  - Pic(TMF_0(3))
  - Picard group of Tmf_0(3)
  - Picard group of TMF_0(3)
index:
  - change of level
  - restriction to the smooth locus
---

# Changing level to $\Gamma_0(3)$

## Result

An invertible $\mathrm{Tmf}_0(3)$-module comes from $\mathrm{Tmf}$ precisely when its tensor square is a suspension. More explicitly, consider the square
$$\begin{array}{ccc}
\operatorname{Pic}(\mathrm{Tmf})&\longrightarrow&\operatorname{Pic}(\mathrm{TMF})\\
\downarrow&&\downarrow\\
\operatorname{Pic}(\mathrm{Tmf}_0(3))&\longrightarrow&\operatorname{Pic}(\mathrm{TMF}_0(3))
\end{array}
\allowbreak\qquad\allowbreak
\begin{array}{ccc}
\mathbb Z\oplus\mathbb Z/24&\longrightarrow&\mathbb Z/576\\
\downarrow&&\downarrow\\
\mathbb Z\oplus\mathbb Z/8&\longrightarrow&\mathbb Z/48.
\end{array}$$
The horizontal maps restrict to the smooth locus. The vertical maps are induced by forgetting the cyclic subgroup of order $3$. In the bottom row $3$ is inverted.

Take the suspension as first generator in each group. The torsion generators on the left are the [class of $I$](#reference/tmf-picard-groups?at=tmf-compactified-picard) and the class $e$ corresponding under descent to $\Sigma^{\sigma-1}\mathrm{Tmf}_1(3)$, where $\sigma$ is the sign representation of $C_2$.

## Details

### The maps on generators {.continuation}

All four maps preserve suspensions. On the torsion generators the maps are
$$\begin{array}{ccc}
[I]&\longmapsto&24\\
\big\downarrow&&\big\downarrow\\
4e&\longmapsto&24
\end{array}
\qquad\text{with}\qquad
e\longmapsto30\in\mathbb Z/48.$$

### The restriction of $e$ {.explanation}

In the representation grading of $\mathrm{TMF}_1(3)$, Hill–Meier give the relations $8(\sigma-1)=0$ and $3(1+\sigma)=0$. If $s$ denotes the image of $\sigma$ in $\mathbb Z/48$, then
$$8(s-1)=3(1+s)=0,\qquad s=31.$$
Consequently $e$ restricts to $30$, of order $8$. Restriction is injective on the torsion subgroup. Since $[I]$ restricts to $24$ in $\mathbb Z/576$ and $4\cdot30\equiv24\pmod{48}$, its image in $\operatorname{Pic}(\mathrm{Tmf}_0(3))$ is $4e$. The image consists of the pairs $(a,b)$ with $b=0$ or $4$ in $\mathbb Z/8$, precisely those with $2b=0$.

## Sources

- [Hill–Meier · The C₂-spectrum Tmf₁(3) and its invertible modules (2017)](https://arxiv.org/abs/1507.08115) — Definition 4.3, Proposition 6.8, Theorems 6.9 and 6.12 (including the proof), and Remark 6.13. The coordinates of the maps are deduced from the representation grading and the restriction of $I$.
- [Mathew–Stojanoska · The Picard group of topological modular forms via descent theory (2016)](https://arxiv.org/abs/1409.7702) — Theorems A and B and Construction 8.4.2.
