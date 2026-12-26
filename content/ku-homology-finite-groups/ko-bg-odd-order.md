---
kind: Homology
objects: [ba-finite, finite-abelian, bcp, ko-periodic, ku-periodic]
aliases:
  - 'Real $K$-homology of $BG$ for $G$ of odd order'
  - 'KO homology of a finite group of odd order'
  - 'KO_*(BC_p) at odd primes'
  - 'real K-homology of an odd cyclic group'
  - 'realification on K homology of an odd group'
related: [ku-bg-finite-homology, ku-bg-finite-completion, lens-oriented-homology, ko-homology-elementary-two, ko-cyclic-odd-cohomology]
names:
  - KO-homology of BC_p at odd primes
  - KO-homology of odd order groups
index:
  - Prüfer group
  - complex conjugation
  - p-power conjugacy classes
  - realification
---

# $\mathrm{KO}$-homology of $BG$ for $G$ of odd order

## Scope

Let $G$ be a finite group of odd order. Write $r_p(G)$ for the number of conjugacy classes of nonidentity elements of $p$-power order. Let $\mathbb Z/p^\infty=\mathbb Z[1/p]/\mathbb Z$.

## Result

$$\widetilde{\mathrm{KO}}_d(BG)\cong\begin{cases}
\displaystyle\bigoplus_{p\mid |G|}(\mathbb Z/p^\infty)^{\,r_p(G)/2},&d\text{ odd},\\
0,&d\text{ even}.
\end{cases}$$ {.primary}

For a finite abelian group $A$ of odd order, the multiplicity at $p$ is $(|A_p|-1)/2$, where $A_p$ is the $p$-primary subgroup. In particular $\widetilde{\mathrm{KO}}_{2s-1}(BC_p)\cong (\mathbb Z/p^\infty)^{(p-1)/2}$ for each odd prime $p$.

## Details

### Complexification and realification

Let $G$ be a finite group of odd order and let $\tau\colon\widetilde{\mathrm{KU}}_*(BG)\to\widetilde{\mathrm{KU}}_*(BG)$ denote complex conjugation. Complexification $c$ and realification $r$ satisfy

$$\begin{aligned}
c\colon\widetilde{\mathrm{KO}}_*(BG)&\xrightarrow{\sim}\widetilde{\mathrm{KU}}_*(BG)^{\tau=1},\\
r\colon\widetilde{\mathrm{KU}}_*(BG)&\longrightarrow\widetilde{\mathrm{KO}}_*(BG)\\
x&\longmapsto c^{-1}(x+\tau(x)).
\end{aligned}$$ {.computation}

Let $\widehat I(G)$ be the [completed augmentation ideal](#reference/k-theory-finite-abelian-groups?at=ku-bg-finite-completion) of the complex representation ring. In degree $2s-1$, conjugation acts on the continuous dual by

$$\begin{aligned}
\tau\colon\widetilde{\mathrm{KU}}_{2s-1}(BG)&\longrightarrow\widetilde{\mathrm{KU}}_{2s-1}(BG)\\
\operatorname{Hom}_{\mathrm{cts}}(\widehat I(G),\mathbb Q/\mathbb Z)&\longrightarrow\operatorname{Hom}_{\mathrm{cts}}(\widehat I(G),\mathbb Q/\mathbb Z)\\
\varphi&\longmapsto\bigl(a\mapsto(-1)^s\varphi(\overline a)\bigr),
\end{aligned}$$ {.computation}

where $\overline a$ is induced by conjugation of representations.

### Explanation {.explanation}

Transfer implies $|G|\widetilde H_*(BG;\mathbb Z)=0$. The reduced suspension spectrum of $BG$ is connective, so its localization at $p=2$ is contractible. Hence $2$ acts invertibly on both reduced groups. The formulas for $c$ and $r$ follow from $rc=2$ and $cr=1+\tau$.

The conjugation-equivariant equivalence $I_{\mathbb Z}\mathrm{KU}\simeq\Sigma^4\mathrm{KU}$ on finite skeleta, followed by passage to the colimit, pairs degree $2s-1$ with cohomological degree $2s+4$. The latter group in reduced cohomology is $v^{-s-2}\widehat I(G)$, where $v\in\mathrm{KU}_2$ is the Bott class. Since $\tau(v)=-v$, the sign in the dual action is $(-1)^s$.

For each $p\mid |G|$ and Sylow $p$-subgroup $S_p$, let $J_p=\operatorname{im}(I(G)\xrightarrow{\mathrm{res}}I(S_p))$. By completion, $\widehat I(G)\cong\prod_{p\mid|G|}(J_p\otimes\mathbb Z_p)$.

After tensoring with $\mathbb C$, the restriction lattice $J_p$ identifies with functions on the nonidentity $p$-power conjugacy classes. Conjugating representations sends those functions by $g\mapsto g^{-1}$, extended linearly on the scalars. No nonidentity element of odd order is conjugate to its inverse in an odd-order group: such a conjugating element would induce an automorphism of order two on its cyclic subgroup. Hence the two eigenspaces have the same dimension. Over $\mathbb Z_p$ the projectors $(1\pm\tau_0)/2$ for representation conjugation $\tau_0$ split the lattice, so each eigensummand is free of rank $r_p(G)/2$. Taking continuous characters gives the stated Prüfer multiplicities. There is no contribution in even degrees, since reduced $\mathrm{KU}$-homology is zero there.

### Example. The nonabelian group of order $21$

For a faithful action of $C_3$ on $C_7$,
$$\widetilde{\mathrm{KO}}_{2s-1}(B(C_7\rtimes C_3))\cong\mathbb Z/3^\infty\oplus\mathbb Z/7^\infty.$$
The six nonidentity elements in $C_7$ make two conjugacy classes, and the two nonidentity cosets of $C_7$ each form a single class of elements of order $3$.

## Sources

- [Davis–Lück · The topological $K$-theory of certain crystallographic groups (2013)](https://arxiv.org/abs/1004.2660v2) — §6, proof of Theorem 6.3(iii), p. 27 of the preprint, just before (6.5): the finite-group Pontryagin duality and the full reduced group for $BC_p$ at odd $p$. The class counts for general odd-order $G$ and the two comparison maps above apply this duality and the action of conjugation.
- [Lück · Rational computations of the topological $K$-theory of classifying spaces of discrete groups (2007)](https://arxiv.org/abs/math/0507237v2) — Theorem 0.3, p. 3; §3, (3.6) and the class-function restriction diagram following it, p. 13. These identify the lattice and the permutation on its complexification.
- [Joachim–Lück · Topological $K$-(co)homology of classifying spaces of discrete groups (2013)](https://arxiv.org/abs/1201.4763v1) — Theorem 0.2, p. 3: integral cocompletion; (2.3), p. 5, and Theorem 2.4 with Remark 2.5, p. 6, for the associated-bundle map to the skeleta.
- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/abs/1401.2581v2) — §2, (2.a–b), and Theorem 8.2, p. 17: the conjugation-equivariant fourfold shift for $\mathrm{KU}$.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Remark 4.6, pp. 12–13, for the maps of spectra and conjugation on the Bott element.
- [Astey et al. · The $KO^*$-rings of $BT^m$, the Davis–Januszkiewicz spaces and certain toric manifolds (2014)](https://arxiv.org/abs/1007.0069v1) — (1.8), the two composition identities.
