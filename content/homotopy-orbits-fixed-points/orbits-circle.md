---
kind: Group actions
objects: [sphere, bcp]
related: [norm-modules, orbits-induced, orbits-representation-spheres]
names:
  - Two $C_2$-actions on the circle
  - Homotopy orbits of a free circle action by C2
  - Homotopy fixed points of the circle under the half-turn
  - Trivial action on homotopy groups
index:
  - free action
  - coinvariants
  - invariants
---

# Example. Two $C_2$-actions on the circle

## Result

Let $C_2$ act on $S^1$ either trivially or by a half-turn, and put $X=\mathbb F_2\otimes\Sigma^\infty_+S^1$. Both actions induce the trivial action on $\pi_*X=H_*(S^1;\mathbb F_2)$. Write $1$ for the class of a point and $s$ for the fundamental class. Then
$$\begin{array}{c|cc}
&j\colon\pi_1X\to\pi_1(X_{hC_2})&
\mathrm{res}\colon\pi_0(X^{hC_2})\to\pi_0X\\ \hline
\text{trivial}&j(s)\ne0&1\in\operatorname{im}(\mathrm{res})\\
\text{half-turn}&j(s)=0&\operatorname{im}(\mathrm{res})=0
\end{array}$$

For the half-turn the norm is an equivalence,
$$X_{hC_2}\xrightarrow[\simeq]{\mathrm{Nm}} X^{hC_2}\simeq\mathbb F_2\oplus\Sigma\mathbb F_2.$$

## Details

### Explanation {.explanation}

For the trivial action both maps split. For the half-turn, $j$ is induced by the double cover $S^1\to S^1/C_2$. It kills $s$ modulo two and induces an isomorphism on $H_0$.

The half-turn gives one free orbit of vertices and one free orbit of edges. The norm is an equivalence on [each free orbit](#reference/homotopy-orbits-fixed-points?at=orbits-induced), hence on the circle by exactness. The generator $\mathrm{Nm}\,j(1)$ of $\pi_0(X^{hC_2})$ restricts to $1+1=0$.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=24) — Lemma I.3.8(i)–(ii) for finite free cells. The circle calculation and the two maps follow from the free quotient and naturality of the norm.
- [Freed–Hopkins · Reflection positivity and invertible topological phases (2021)](https://arxiv.org/pdf/1604.06527#page=45) — §6.2.1 for homotopy orbits and homotopy fixed points.
