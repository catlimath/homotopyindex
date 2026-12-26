---
kind: Homology
objects: [ba-finite, finite-abelian, bcp, ku-periodic]
aliases:
  - 'integral K-homology of a finite group'
  - 'KU_*(BG) for finite G'
  - 'KU-homology of finite abelian groups'
  - 'KU_1(BC_m) for composite m'
related: [ku-bg-finite-completion, ku-b-finite-abelian, ko-homology-elementary-two, bcp-ku-homology]
names:
  - name: KU homology completed augmentation ideal
    heading: Maps on the continuous dual
  - name: continuous dual and induced maps in KU homology of BG
    heading: Maps on the continuous dual
  - Complex K-homology of BG
  - KU-homology of finite groups
  - KU_*(BG)
index:
  - continuous dual
  - Prüfer group
  - augmentation ideal
  - completed representation ring
---

# $\mathrm{KU}_*(BG)$ for finite groups

## Result

Let $G$ be a finite group. For each prime $p$, let $r_p(G)$ count conjugacy classes of nonidentity elements of $p$-power order. Then
$$\mathrm{KU}_{2j}(BG)\cong\mathbb Z,\qquad
\mathrm{KU}_{2j+1}(BG)\cong\bigoplus_{p\mid|G|}(\mathbb Z/p^\infty)^{r_p(G)}.$$ {.primary}
Here $\mathbb Z/p^\infty=\mathbb Z[1/p]/\mathbb Z$ is the Prüfer group. For $G$ abelian with $p$-primary subgroup $G_p$, $r_p(G)=|G_p|-1$.

## Details

### Maps on the continuous dual

Let $\widehat I(G)=\lim_k I(G)/I(G)^k$ be the [completed augmentation ideal](#reference/k-theory-finite-abelian-groups?at=ku-bg-finite-completion) of the complex representation ring. Write $M^\vee=\operatorname{Hom}_{\mathrm{cts}}(M,\mathbb Q/\mathbb Z)$ with discrete target. Then $\mathrm{KU}_1(BG)\cong\widehat I(G)^\vee$. For a homomorphism $u\colon H\to G$ of finite groups, let $\widehat{u^*}\colon\widehat I(G)\to\widehat I(H)$ be induced by pullback of representations. Then
$$\begin{aligned}
(Bu)_*\colon\mathrm{KU}_1(BH)&\longrightarrow\mathrm{KU}_1(BG)\\
\widehat I(H)^\vee&\longrightarrow\widehat I(G)^\vee\\
\varphi&\longmapsto\varphi\circ\widehat{u^*}.
\end{aligned}$$ {.computation}

### Continuous dual of the completed augmentation ideal {.explanation}

Write $R$ for the complex representation ring of $G$ and $I$ for its augmentation ideal. Let $M=|G|$. The regular representation annihilates $I$ under tensor product, so $M I=(M\cdot1-\mathrm{Reg})I\subset I^2$. Thus $M^{n-1}I\subset I^n$ and $I/I^n$ is finite. The map assigning a trivial bundle to an integer splits the augmentation of every $R/I^n$.

The cocompletion theorem applied to the point has only $\varinjlim_n\operatorname{Hom}(R/I^n,\mathbb Z)=\mathbb Z$ in even degrees, and only $\varinjlim_n\operatorname{Ext}^1(R/I^n,\mathbb Z)$ in odd degrees. For the finite summands $I/I^n$, the latter is the group of continuous characters of $\widehat I=\lim_n I/I^n$ with values in the discrete group $\mathbb Q/\mathbb Z$: on a finite abelian group, $\operatorname{Ext}^1(-,\mathbb Z)=\operatorname{Hom}(-,\mathbb Q/\mathbb Z)$, and these continuous characters factor through finite quotients.

The [completed augmentation ideal](#reference/k-theory-finite-abelian-groups?at=ku-bg-finite-completion) is topologically $\prod_{p\mid M}\mathbb Z_p^{r_p(G)}$ as an abelian group. Indeed Lück identifies the groups algebraically. The map from this finite product to each finite quotient $I/I^n$ is continuous, since its kernel contains the multiple of the product by the exponent of the quotient, an open subgroup. Thus the comparison is a continuous bijection from a compact group to a Hausdorff group. The continuous characters of one $\mathbb Z_p$ form $\bigcup_{n\ge1}\tfrac{1}{p^n}\mathbb Z/\mathbb Z=\mathbb Z/p^\infty$, giving the stated result.

### Example. The two primary factors of $C_6$

The two inclusions induce an isomorphism
$$\mathrm{KU}_1(BC_2)\oplus\mathrm{KU}_1(BC_3)
\xrightarrow{\sim}\mathrm{KU}_1(BC_6)\cong
\mathbb Z/2^\infty\oplus(\mathbb Z/3^\infty)^2.$$
The inverse is induced by the projections. See also the [$\mathrm{KU}$-homology of $BC_{p^r}$](#reference/homology-bcp?at=bcp-ku-homology).

## Sources

- [Yanagida · Dijkgraaf–Witten invariant in topological $K$-theory (2025)](https://arxiv.org/abs/2502.11548v1) — §2, (3), p. 3 of the preprint, states the two integral groups for finite $G$; see also the nonidentity conjugacy-class count in §3.1. Published in *Kodai Mathematical Journal* 48, 423–449.
- [Ekenstam · K-Homology and Analytic Surgery of Finite Groups (2020)](https://hdl.handle.net/20.500.12380/301013) — Theorem 5.5.6, p. 50, counts classes of order $p^d$ with $d>0$; Example 5.6.5, p. 54, gives the group for $C_6$.
- [Joachim–Lück · Topological $K$-(co)homology of classifying spaces of discrete groups (2013)](https://arxiv.org/abs/1201.4763v1) — Theorem 0.2, p. 3 of the preprint (cocompletion), with $X=L=\mathrm{pt}$ and $\mathrm{KU}_G^0(\mathrm{pt})=R(G)$, $\mathrm{KU}_G^1(\mathrm{pt})=0$. The opening paragraph on p. 3 singles out finite groups as the case in which Theorem 0.1 gives the complete integral answer.
- [Lück · Rational computations of the topological $K$-theory of classifying spaces of discrete groups (2007)](https://arxiv.org/abs/math/0507237v2) — Theorem 0.3, p. 3, and its proof including (3.6), p. 13, for the completed lattice at each prime. The Prüfer groups are obtained by taking its continuous character group.
