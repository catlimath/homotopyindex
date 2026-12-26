---
kind: Mapping spaces
objects: [ba-finite, bcp, bu, ku-periodic]
related: [finite-groups-mapping-cp, bcp-ku-cohomology, bsu-bu-mapping-homotopy-type, ku-units-cp-bcp-mapping]
arrows:
  - {from: ba-finite, to: bu, role: space}
  - {from: bcp, to: bu, role: space}
names:
  - Based maps from BG to BU
  - Map(BG,BU) for finite G
  - name: BC2 BU
    heading: Example. $BC_2$
  - name: Map(BC2,BU)
    heading: Example. $BC_2$
  - name: Map(BC2,BU) and the complex sign line
    heading: Example. $BC_2$
index:
  - Atiyah–Segal completion theorem
  - complex representation ring
---

# $BG\to BU$

## Result

Stabilization $BU(n)\to BU$ sends a vector bundle $V$ of rank $n$ to the virtual bundle $[V]-n$ of rank zero. More generally, for a topological group $G$, the components of the based mapping space are indexed by $\widetilde{\mathrm{KU}}^0(BG)$. For $i\ge 0$ we have
$$\begin{aligned}
\pi_i\operatorname{Map}_*(BG,BU)&\cong\widetilde{\mathrm{KU}}^{-i}(BG),\\
\operatorname{Map}(BG,BU)&\simeq BU\times\operatorname{Map}_*(BG,BU).
\end{aligned}$$

The first projection evaluates a map at the basepoint of $BG$. The second subtracts this value using Whitney sum.

## Details

### Finite groups

Let $G$ be finite and $I\subset R(G)$ the augmentation ideal of its complex representation ring. The Atiyah–Segal completion theorem and Bott periodicity give
$$\pi_i\operatorname{Map}_*(BG,BU)\cong
\begin{cases}
I^\wedge_I & i\text{ even},\\
0 & i\text{ odd}.
\end{cases}$$ {.primary}

In particular, a representation $V$ determines the class $[V]-\dim_{\mathbb C}V$ in the completed ideal. As an abelian group,
$$I^\wedge_I\cong\prod_{p\mid |G|}\mathbb Z_p^{\,r_p},$$
where $r_p$ counts the conjugacy classes of nonidentity elements of $p$-power order.

### Explanation {.explanation}

Since $BG$ is connected, based maps to $\mathbb Z\times BU$ land in the rank-zero component. By representability, $\pi_i$ of the based mapping space is $\widetilde{\mathrm{KU}}^0(\Sigma^i BG)$. Translation identifies all components. For finite $G$, completion gives $\mathrm{KU}^0(BG)\cong R(G)^\wedge_I$ and $\mathrm{KU}^1(BG)=0$. Taking the kernel of the rank map and applying Bott periodicity gives the displayed groups.

### Example. $BC_2$

Let $L$ be the complex sign line on $BC_2$ and put $z=[L]-1$. Since $L^{\otimes 2}\cong 1$, we have $z^2=-2z$. The augmentation ideal $\mathbb Z z$ has powers $I^k=2^{k-1}\mathbb Z z$ for $k\ge1$, so
$$[BC_2,BU]_*\cong\widetilde{\mathrm{KU}}^0(BC_2)=\mathbb Z_2 z.$$
Under stabilization the [rank $n$ bundles on $BC_2$](#reference/classifying-mapping-spaces?at=bp-bun-mapping-spaces&heading=Example.+%24BC_2%5Cto+BU%28n%29%24) give
$$\begin{aligned}
[BC_2,BU(n)]&\longrightarrow [BC_2,BU]\cong\mathbb Z_2 z\\
1^{\oplus(n-j)}\oplus L^{\oplus j}&\longmapsto jz,\qquad 0\le j\le n.
\end{aligned}$$
Even allowing all finite ranks, the image is only $\mathbb Z_{\ge0}z$. For instance, $-z$ does not occur.

For line bundles the image consists of $0$ and $z$. These are also exactly the classes obtained from [maps of commutative $\mathrm{KU}$-algebras $\mathrm{KU}[BC_2]\to\mathrm{KU}$](#reference/group-ring-mapping-space?at=ku-units-cp-bcp-mapping&heading=Example.+%24BC_2%24) by forgetting the multiplication and subtracting the trivial line.

## Sources

- [Lecture 8 · The complex K-theory spectrum](https://www.math.ru.nl/~gutierrez/files/k-theory/Lecture08.pdf) — §8.2.12–14, pp. 5–6, for the representing spaces and Bott periodicity.
- [Atiyah · Characters and cohomology of finite groups (1961)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/atiyahch.pdf) — Theorem 7.2, completion at the augmentation ideal.
- [Lück · Rational computations of the topological K-theory of classifying spaces of discrete groups](https://arxiv.org/abs/math/0507237) — Theorem 0.3 and §3, additive groups for finite $G$. The example follows by completing $R(C_2)$.
