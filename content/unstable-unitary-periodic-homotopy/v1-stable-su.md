---
title: '$v_1$-periodic homotopy of $SU$'
kind: Homotopy groups
browse: groups
objects: [su-group, su-three, ku-periodic]
aliases:
  - 'Stable special unitary group periodic homotopy'
  - 'Bousfield–Kuhn spectrum of SU'
  - 'Classical and completed periodic homotopy of the stable unitary group'
related: [v1-su3-two]
names:
  - name: v1 periodic maps from Moore spaces to SU
    heading: Example. Maps from Moore spaces to $SU$
  - v1 periodic SU
  - Bousfield–Kuhn spectrum of SU
  - v1-periodic homotopy of the stable special unitary group
index:
  - Bousfield–Kuhn functor
  - Prüfer group
  - Bott periodicity
  - rationalization
---

# $v_1$-periodic homotopy of $SU$

## Result

There are two conventions for the $v_1$-periodic homotopy groups of a space $X$. One takes $\pi_*\Phi_1 X$. The classical groups, defined using finite Moore spaces, are
$$v_1^{-1}\pi_i X\cong\pi_i\operatorname{fib}\big(\Phi_1 X\longrightarrow(\Phi_1 X)_{\mathbb Q}\big).$$ {.primary}
They agree if $\Phi_1 X$ is rationally trivial, as for [odd spheres](#reference/unstable-unitary-periodic-homotopy?at=bk-odd-spheres).

For $SU=\operatorname*{colim}_N SU(N)$ we have [$\Phi_1 SU\simeq\Sigma\mathrm{KU}_p^\wedge$](#reference/unstable-unitary-periodic-homotopy?at=bk-infinite-loops). The two conventions give nonzero groups in opposite parities. For $k\in\mathbb Z$,
$$\begin{array}{c|cc}
i&2k-1&2k\\ \hline
\pi_i\Phi_1 SU&\mathbb Z_p&0\\
v_1^{-1}\pi_i SU&0&\mathbb Q_p/\mathbb Z_p
\end{array}$$ {.computation}
In each odd degree rationalization is the inclusion $\mathbb Z_p\hookrightarrow\mathbb Q_p$. Its cokernel is the homotopy group of the fiber one degree lower.

## Details

### The two conventions {.explanation}

In the classical convention one takes the colimit of $v_1$-periodic homotopy with $\mathbb Z/p^r$ coefficients in degree $i+1$. For $Y=\Phi_1 X$ the coefficient groups in this convention are $\pi_{i+1}(Y/p^r)$, with transition maps induced by multiplication by $p$ on the targets of $p^r\colon Y\to Y$. Taking the colimit of the cofiber sequences gives
$$Y\longrightarrow Y_{\mathbb Q}\longrightarrow\operatorname*{colim}_r Y/p^r.$$

### Example. Maps from Moore spaces to $SU$

Let $V_r$ be the cofiber of $p^r\colon S^a\to S^a$, with $r\ge1$ and $a$ large enough that $V_r$ admits a $v_1$-self-map $v\colon\Sigma^d V_r\to V_r$. Choose $2k\ge a$ and put $q=2k-a$. A generator $\gamma\in\pi_{2k+1}SU$ gives a map
$$\Sigma^q V_r\xrightarrow{\ \mathrm{collapse}\ }S^{2k+1}\xrightarrow{\ \gamma\ }SU.$$
This composite generates the group
$$\varinjlim_j[\Sigma^{q+jd}V_r,SU]_*
\cong [\Sigma^{2k}(\mathbb S/p^r),\Phi_1 SU]\cong\mathbb Z/p^r.$$
In particular, it remains nonzero after every iteration of $v^*$. As $r$ increases, the maps in the classical convention send $[t]$ to $[pt]$ in $\mathbb Z/p^{r+1}$. Identifying $[t]$ with $t/p^r\bmod\mathbb Z_p$ gives the group $\mathbb Q_p/\mathbb Z_p$ in degree $2k$ above.

### Why the composite generates {.explanation}

For any spectrum $Y$, the cofiber sequence defining $\mathbb S/p^r$ gives
$$[\Sigma^i(\mathbb S/p^r),Y]\cong\pi_{i+1}(Y/p^r).$$
For $Y=\Phi_1 SU\simeq\Sigma\mathrm{KU}_p^\wedge$, precomposition with the collapse onto the top cell in degree $2k+1$ is reduction $\mathbb Z_p\to\mathbb Z/p^r$. Under $SU\to U\simeq\Omega^\infty\Sigma\mathrm{KU}$, the generator $\gamma$ maps to a Bott power up to sign. Completion induces an isomorphism on these Moore groups, and $v^*$ is invertible on them since $v$ is a $K(1)$-equivalence and $\mathrm{KU}_p^\wedge$ is $K(1)$-local.

## Sources

- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/abs/0802.0510) — Theorem 1.1(2)–(3), Proposition 3.4, Theorem 4.2(2), Definition 8.1, Example 8.2, and Lemma 8.3 for infinite loop spaces, finite tests, and the classical monochromatic convention.
- [Rognes · Topological K-theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — §§1–2, pp. 4–6, especially Theorem 2.6, for the stable unitary groups, determinant, and Bott periodicity.
