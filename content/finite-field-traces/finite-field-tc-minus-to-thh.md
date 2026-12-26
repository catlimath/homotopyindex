---
kind: Maps
browse: trace
objects: [tc-minus-perfect-field, thh-fq, thh-fp, tc-perfect-field]
arrows:
  - {from: tc-minus-perfect-field, to: thh-fq, role: named}
  - {from: tc-perfect-field, to: thh-fq, role: named}
names:
  - TC^-(F_q) to THH(F_q)
  - TC^-(F_p) to THH(F_p)
  - TC(F_q) to THH(F_q)
  - TC(F_p) to THH(F_p)
  - forgetful map from negative topological cyclic homology of a finite field
related: [thh-bokstedt-perfect-fields, tc-minus-tp-perfect-fields]
---
# $\mathrm{TC}^-(\mathbb F_q)\to\mathrm{THH}(\mathbb F_q)$

## Result

Let $q=p^r$. We work at $p$-completion. Let $x\in\pi_2\mathrm{THH}(\mathbb F_q)$ be the [Bökstedt generator](#reference/topological-hochschild-homology-discrete-rings?at=thh-bokstedt-perfect-fields) from $\mathbb F_p$, and let $u$ be a lift of $x$ with $uv=p$ and $|v|=-2$. Evaluation on circle homotopy fixed points $\mathrm{THH}(\mathbb F_q)^{h\mathbb T}\to\mathrm{THH}(\mathbb F_q)$ induces
$$\begin{aligned}
\mathrm{ev}_*\colon W(\mathbb F_q)[u,v]/(uv-p)&\longrightarrow\mathbb F_q[x]\\
a&\longmapsto a\bmod p\qquad(a\in W(\mathbb F_q)),\\
u&\longmapsto x,\\
v&\longmapsto 0.
\end{aligned}$$ {.primary}

In particular, $\ker(\mathrm{ev}_*)=(v)$. For a generator $\epsilon\in\pi_{-1}\mathrm{TC}(\mathbb F_q)_p^\wedge$, the composite from $\mathrm{TC}(\mathbb F_q)$ is
$$\begin{aligned}
(\mathrm{ev}\circ\iota)_*\colon\Lambda_{\mathbb Z_p}(\epsilon)&\longrightarrow\mathbb F_q[x]\\
a+b\epsilon&\longmapsto a\bmod p\in\mathbb F_p\subseteq\mathbb F_q.
\end{aligned}$$ {.computation}

## Details

### Explanation {.explanation}

Evaluation reduces Witt vectors modulo $p$. The degree of $v$ forces its image to vanish. Setting $v=0$ also sets $p=uv=0$, so the quotient by $(v)$ is exactly $\mathbb F_q[u]$.

## Sources

- [Bhatt–Morrow–Scholze · Topological Hochschild homology and integral p-adic Hodge theory](https://arxiv.org/abs/1802.03261) — Theorem 6.1, Propositions 6.2–6.3, and the comparison square in their proof give the evaluation map with $A_{\inf}(\mathbb F_q)=W(\mathbb F_q)$.
- [Nikolaus–Scholze · On topological cyclic homology](https://arxiv.org/abs/1707.01799) — Corollary IV.4.8 and Proposition IV.4.9 give the prime-field coordinates. Proposition II.1.9 gives the projection from $\mathrm{TC}$.
