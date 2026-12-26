---
title: 'KU^*(BG) for finite G · Atiyah–Segal completion'
display: '$\mathrm{KU}^*(BG)\cong R(G)^\wedge_I[v^{\pm1}]$'
kind: Cohomology
objects: [ba-finite, ku-periodic]
related: [ko-bg-finite-completion, ku-b-finite-abelian, ku-bg-finite-homology, bcp-ku-cohomology]
aliases:
  - 'K(BG) = R(G) completed'
  - 'Atiyah completion theorem finite group'
  - 'Atiyah-Segal completion theorem'
  - 'KU^1(BG) = 0'
  - 'K-theory of BG finite group'
  - 'completed representation ring'
  - 'p-adic summands in KU^0(BG)'
  - 'complex K-cohomology of a finite group by prime-power conjugacy classes'
names:
  - name: KU transfer
    heading: Restriction and transfer
  - name: KU^0(BG) transfer
    heading: Restriction and transfer
  - name: restriction and induction on completed representation rings
    heading: Restriction and transfer
  - Atiyah–Segal completion theorem for finite groups
  - Completed representation ring of a finite group
  - KU^*(BG)
  - name: effect of augmentation completion on the unit summand of KU^0(BC_p)
    heading: Additive groups and products
  - name: KU transfer first factor
    heading: Example. Transfer from the first factor
  - name: Restriction and transfer in KU-cohomology of BC_p times BC_p
    heading: Example. Transfer from the first factor
index:
  - Atiyah–Segal completion theorem
  - augmentation ideal
  - skeletal filtration
  - p-power conjugacy classes
---

# $\mathrm{KU}^*(BG)$ and the completed complex representation ring

## Result

Let $G$ be finite, $R(G)$ its complex representation ring, and $I(G)=\ker(\dim\colon R(G)\to\mathbb Z)$. For the Bott class $v\in\mathrm{KU}_2$,
$$\mathrm{KU}^*(BG)\cong R(G)^\wedge_{I(G)}[v^{\pm1}],\qquad
R(G)^\wedge_{I(G)}=\lim_k R(G)/I(G)^k.$$ {.primary}

The completion map

$$\begin{aligned}
R(G)&\longrightarrow\mathrm{KU}^0(BG)\\
[V]&\longmapsto[EG\times_G V]
\end{aligned}$$

has kernel
$$\{\chi\in R(G)\mid\chi(1)=0,\ \chi(g)=0\text{ for all }g\text{ of prime-power order}\}.$$

## Details

### Additive groups and products

Let $r_p(G)$ count conjugacy classes of nonidentity elements of $p$-power order. Then
$$\mathrm{KU}^{2j}(BG)\cong\mathbb Z\oplus\bigoplus_{p\mid |G|}\mathbb Z_p^{r_p(G)},\qquad
\mathrm{KU}^{2j+1}(BG)=0.$$ {.computation}

In degree zero the reduced summand at $p$ is
$$\mathbb Z_p\otimes_{\mathbb Z}\operatorname{im}\bigl(I(G)\xrightarrow{\mathrm{res}} I(P)\bigr)$$
for a Sylow $p$-subgroup $P$. Products within this summand are computed in $\mathbb Z_p\otimes R(P)$. Products between distinct primes vanish. The [continuous dual](#reference/ku-homology-finite-groups?at=ku-bg-finite-homology) of the reduced group gives $\mathrm{KU}_1(BG)$.

### Restriction and transfer

For $H\subseteq G$, the maps on completed representation rings are the continuous extensions of restriction and induction. Explicitly,
$$\begin{aligned}
\mathrm{res}_H^G\colon\mathrm{KU}^0(BG)&\longrightarrow\mathrm{KU}^0(BH)\\
R(G)^\wedge_{I(G)}&\longrightarrow R(H)^\wedge_{I(H)}\\
[V]&\longmapsto [V|_H],\\[3pt]
\operatorname{Tr}_H^G\colon\mathrm{KU}^0(BH)&\longrightarrow\mathrm{KU}^0(BG)\\
R(H)^\wedge_{I(H)}&\longrightarrow R(G)^\wedge_{I(G)}\\
[W]&\longmapsto[\mathbb C[G]\otimes_{\mathbb C[H]}W].
\end{aligned}$$ {.computation}
For $G$ abelian and a character $\chi\colon H\to S^1$,

$$\operatorname{Tr}_H^G([\chi])=
\sum_{\substack{\psi\colon G\to S^1\\\psi|_H=\chi}}[\psi].$$ {.computation}

### Example. Transfer from the first factor

Let $i\colon C_p\hookrightarrow C_p\times C_p$ be the first inclusion. For a faithful character $\chi$ of $C_p$ let $z=[\chi]-1$, and let $z_1,z_2$ be its pullbacks along the projections. Then
$$\begin{aligned}
(Bi)^*(z_1)&=z,\qquad (Bi)^*(z_2)=0,\\
\operatorname{Tr}_{C_p}^{C_p\times C_p}(f(z))&=f(z_1)\sum_{j=0}^{p-1}(1+z_2)^j.
\end{aligned}$$
See also [transfers in Morava $E$-theory](#reference/morava-e-abelian?at=en-abelian-transfer).

## Sources

- [Lück · Rational computations of the topological $K$-theory of classifying spaces of discrete groups (2007)](https://arxiv.org/abs/math/0507237v2) — Theorem 0.3, p. 3, and its proof including (3.6), p. 13. For finite groups this theorem determines the integral answer, including the multiplication on the Sylow image lattices.
- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — J. Differential Geom. 3 (1969); Theorem 2.1 and Corollaries 2.2–2.4, pp. 4–5; Proposition 4.1 (Milnor sequence) and Proposition 4.2, pp. 9–10, for representable $\mathrm{KU}^*(X_G)$ and the case $X=\mathrm{pt}$; p. 3 for $\mathrm{KU}^*_G(X)\cong \mathrm{KU}^*(X)\otimes R(G)$ on trivial $G$-spaces; p. 11 for the $p$-adic topology on $I(H)$ of a $p$-group, citing Atiyah–Tall III (1.1).
- [Atiyah · Characters and cohomology of finite groups](http://www.numdam.org/item?id=PMIHES_1961__9__23_0) — Publ. Math. IHÉS 9 (1961); Theorem 6.1, p. 41, and §7, p. 46, for restriction and induction, §1, items 4–5 and property e), pp. 26–27, and (2.3), p. 29, for the example, Theorem 7.2 and Corollaries 7.3–7.4, p. 46; Propositions 6.10–6.11, p. 45, for the kernel of completion; §8, pp. 47–48, and Proposition 8.1 for cyclic groups.
