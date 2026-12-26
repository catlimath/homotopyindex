---
title: THH of the p-adic integers · Uncompleted homotopy ring
kind: Homotopy groups
browse: trace
objects:
  - thh-zp
  - hzp
  - hz
related:
  - thh-zp-p-complete
  - thh-bokstedt-integers
  - thh-fp-relative-z
aliases:
  - uncompleted THH(Z_p)
  - integral THH(Zp)
  - THH(HZ_p) without completion
  - rational THH of Z_p
  - THH_1(Z_p)
  - '$\mathrm{THH}(\mathbb Z_p)$ · Uncompleted: rational forms and $p$-adic torsion'
  - THH(Z_p) -> HH(Z_p/Z)
  - absolute to relative THH Z_p over Z
  - Hochschild homology of Z_p over Z
  - THH(Z_p/Z)
  - $\mathrm{THH}(\mathbb Z_p)\to\mathrm{HH}(\mathbb Z_p/\mathbb Z)$ · Projection onto the rational forms
  - THH of the p-adic integers · Absolute THH to Hochschild homology over Z
names:
  - THH(HZ_p)
  - THH of the p-adic integers
  - THH(Z_p)
  - rational differential forms in absolute THH of Z_p
  - topological Hochschild homology of Z_p
  - topological Hochschild homology of the p-adic integers
  - uncompleted THH of the p-adic integers
  - rational homotopy ring of absolute THH of the p-adic integers via differential forms on Q_p
  - nonvanishing of Kähler n-forms of Q_p over Q in every degree
  - p-completion map on homotopy groups of THH of Z_p
  - linearization to Hochschild homology of the p-adic integers
  - map from THH(Z_p) to HH(Z_p/Z)
  - p-completion of derived Hochschild homology of Z_p over Z
  - name: kernel in degree three of the map from THH(Z_p) to HH(Z_p/Z)
    heading: Example. Degree three at $p=2$
index:
  - term: Kähler differentials
    principal: true
  - arithmetic fracture square
  - Mayer–Vietoris sequence
  - square-zero ideal
  - p-completion
  - Kähler differentials
  - Hochschild–Kostant–Rosenberg theorem
crossReferenceTitle: THH of the p-adic integers · Uncompleted homotopy ring
---

# Homotopy before completion

## Result

The spectrum $T=\mathrm{THH}(\mathbb Z_p)$ over the sphere is connective with $\pi_0T=\mathbb Z_p$. In positive degrees we have

$$
\begin{aligned}
\pi_{2n-1}T &\cong \Omega^{2n-1}_{\mathbb Q_p/\mathbb Q}
\oplus \mathbb Z_p/n\mathbb Z_p,\\
\pi_{2n}T &\cong \Omega^{2n}_{\mathbb Q_p/\mathbb Q}
\qquad(n\ge 1).
\end{aligned}
$$ {.primary}

Here $\Omega^j_{\mathbb Q_p/\mathbb Q}$ consists of **algebraic** differential forms, with multiplication given by the wedge product. The circle operator acts on forms by the de Rham differential and takes $a\in\mathbb Z_p$ to $da$. It vanishes on torsion, and the product of a torsion class with any positive-degree class is zero.

In positive degrees, [completion](#reference/thh-p-adic-integers?at=thh-zp-p-complete) projects onto the torsion summand, and linearization $T\to\mathrm{HH}(\mathbb Z_p/\mathbb Z)$ projects onto the forms. Both maps are the identity on $\pi_0=\mathbb Z_p$.

## Details

### Explanation {.explanation}

Since $T$ is $p$-local, its arithmetic fracture square identifies it with the pullback of

$$
T[1/p]\longrightarrow (T^\wedge_p)[1/p]\longleftarrow T^\wedge_p.
$$

The positive homotopy groups of $T^\wedge_p$ are finite, so the middle term is the Eilenberg–MacLane spectrum of $\mathbb Q_p$. The map on the left is an isomorphism on $\pi_0$, and in positive degrees the two projections from the pullback give

$$
\pi_j T\cong\pi_j(T[1/p])\oplus\pi_j(T^\wedge_p).
$$

To compute the first summand we rationalize the cyclic bar construction, obtaining $T[1/p]\simeq\mathrm{HH}(\mathbb Q_p/\mathbb Q)$. Since $\mathbb Q_p$ is a filtered colimit of smooth $\mathbb Q$-algebras, the Hochschild–Kostant–Rosenberg isomorphism identifies this summand with $\Omega^j_{\mathbb Q_p/\mathbb Q}$ and the circle operator with $d$.

Both projections preserve products and commute with the circle operator. In particular, a product of a torsion class with a positive-degree form vanishes since its image under each projection is zero.

For linearization, base change of the Hochschild complex gives

$$
\mathrm{HH}(\mathbb Z_p/\mathbb Z)\otimes_{\mathbb Z}\mathbb F_p
\simeq \mathrm{HH}(\mathbb F_p/\mathbb F_p)
\simeq \mathbb F_p.
$$

Thus multiplication by $p$ is invertible on the positive homotopy groups of $\mathrm{HH}(\mathbb Z_p/\mathbb Z)$. They are already $p$-local, hence rational. Rationally, linearization is the equivalence with $\mathrm{HH}(\mathbb Q_p/\mathbb Q)$ above.

### Example. Degree one

Choose $a\in\mathbb Z_p$ transcendental over $\mathbb Q$. Such an $a$ exists because $\mathbb Z_p$ is uncountable and the algebraic numbers are countable. Then $da$ is a nonzero class in $\pi_1T=\Omega^1_{\mathbb Q_p/\mathbb Q}$. Its image under completion is zero since $\pi_1(T^\wedge_p)=0$.

### Example. Degree three at $p=2$

The group $\pi_3T$ is $\Omega^3_{\mathbb Q_2/\mathbb Q}\oplus\mathbb Z/2$. Linearization kills the $\mathbb Z/2$, while completion retains just that summand.

## Sources

- [Hesselholt and Madsen · On the $K$-theory of local fields (2003)](https://arxiv.org/pdf/math/9910186#page=39) — Proof of Proposition 2.3.4, pp. 39–40, for ordinary $T(A)$ at odd primes. The fracture argument above applies at every prime.
- [Krause and Nikolaus · Bökstedt periodicity and quotients of DVRs (2022)](https://arxiv.org/pdf/1907.03477#page=14) — Theorem 4.4 for the completed groups.
- [Bhatt, Morrow, and Scholze · Topological Hochschild homology and integral $p$-adic Hodge theory (2019)](https://arxiv.org/pdf/1802.03261#page=43) — §§2.2–2.3 and Lemma 2.5 for the comparison with Hochschild homology, and footnote 15 for the Connes differential. The projection formula follows by base change as above.
