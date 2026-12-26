---
title: 'Centralizers and transfers under the transchromatic character map for $\Sigma_p$ and $\Sigma_4$'
kind: Character maps
group: 'Characters, transfers and change of height'
keywords: transchromatic character map Stapleton symmetric group centralizers Morava E theory transfer of one fixed cosets
objects: [bsigma, en]
legacy: proposal
aliases:
  - 'Centralizers in the height-two to height-one character map for BΣ_p'
  - 'transchromatic transfer of 1 for BΣ_p'
  - 'transchromatic transfer of 1 for BΣ_4 at 2'
names:
  - name: Height two to height one character map for Sigma 4
    heading: Example. $\Sigma_4$ at $p=2$
  - name: Transchromatic character map for Sigma p from height two to one
    heading: Example. $\Sigma_p$ at $p$
  - name: Transchromatic transfer formula at height two
    heading: Transfers from height two to height one
index:
  - term: transchromatic character map
    principal: true
  - term: centralizer
    principal: true
  - transfer homomorphism
  - permutation character
---

# The transchromatic character map

## Result

The HKR character at height $n$ takes a commuting $n$-tuple to a scalar. In Stapleton’s transchromatic character map from height $n$ to height $t$, we specify only $n-t$ of the elements. The value is now a cohomology class on the classifying space of their common centralizer.

Let $E=E_n$ at $p$, $0<t<n$, and $L=L_{K(t)}E$. Write $\mathbb G_E$ and $\mathbb G_L$ for the $p$-divisible groups of the respective formal groups. Stapleton’s ring $C_t^0$ is the universal $L_0$-algebra equipped with a splitting extending the inclusion of the formal part,
$$\mathbb G_E\otimes_{E_0} C_t^0
\cong\left(\mathbb G_L\otimes_{L_0} C_t^0\right)
\oplus(\mathbb Q_p/\mathbb Z_p)^{n-t}.$$

For a finite group $G$, the transchromatic character map induces an isomorphism
$$C_t^0\otimes_{E_0}E^0(BG)\xrightarrow{\sim}
\prod_{[\alpha]\in\operatorname{Hom}_{\mathrm{cts}}(\mathbb Z_p^{n-t},G)/G}
C_t^0(BC_G(\operatorname{im}\alpha)),$$ {.primary}
where $G$ acts by conjugation and $C_t^0(X)=C_t^0\otimes_{L_0}L^0(X)$.

## Details

### Transfers from height two to height one

Let $E=E_2$ and $L=L_{K(1)}E$. For an element $g\in G$ of $p$-power order, let
$$\Phi_g\colon E^0(BG)\longrightarrow C_1^0(BC_G(g))
=C_1^0\otimes_{L_0}L^0(BC_G(g))$$
denote the component of the character map indexed by $\mathbb Z_p\to G$, $1\mapsto g$. Write $\operatorname{Tr}$ and $\operatorname{tr}$ for transfers in $E^0$ and $C_1^0$, respectively. For $H\subseteq G$,
$$\Phi_g\left(\operatorname{Tr}_H^G(1)\right)
=\sum_{[xH]\in C_G(g)\backslash (G/H)^g}
\operatorname{tr}_{C_G(g)\cap xHx^{-1}}^{C_G(g)}(1).$$ {.computation}

### Example. $\Sigma_p$ at $p$

For $H=\Sigma_{p-1}\subseteq\Sigma_p$ and $\sigma=(1\,2\,\ldots\,p)$, the cosets are the $p$ letters. They form one orbit under $\Sigma_p$ and none are fixed by $\sigma$. The two components are
$$\begin{aligned}
(\Phi_e,\Phi_\sigma)\colon E^0(B\Sigma_p)&\longrightarrow C_1^0(B\Sigma_p)\times C_1^0(BC_p),\\
\operatorname{Tr}_{H}^{\Sigma_p}(1)&\longmapsto\bigl(\operatorname{tr}_{H}^{\Sigma_p}(1),0\bigr).
\end{aligned}$$
Restriction to the trivial subgroup gives $(p,0)$. The two factors have ranks $(2,p)$ over $C_1^0$ in the [full ring](#reference/cohomology-symmetric-groups?at=en-sym-prime-full-ring) and $(1,p)$ in the [quotient by transfers from proper Young subgroups](#reference/morava-e-finite-subgroups?at=en-sigma-transfer).

### Example. $\Sigma_4$ at $p=2$

Let $H=\Sigma_2\times\Sigma_2$ be the stabilizer of $\{1,2\}$. In the order $e,(12),(12)(34),(1234)$, the components are
$$\begin{aligned}
\Phi\colon E^0(B\Sigma_4)&\longrightarrow C_1^0(B\Sigma_4)\times C_1^0(B(C_2^2))\times C_1^0(BD_8)\times C_1^0(BC_4),\\
\operatorname{Tr}_{H}^{\Sigma_4}(1)&\longmapsto\bigl(\operatorname{tr}_{H}^{\Sigma_4}(1),\,2\cdot1,\,\operatorname{tr}_{H}^{D_8}(1),\,0\bigr),
\end{aligned}$$
where $D_8=C_{\Sigma_4}((12)(34))$ is the dihedral group of order eight. Restricting each component to the trivial subgroup gives $(6,2,2,0)$. Both $(12)$ and $(12)(34)$ fix two subsets. In the first case the centralizer fixes each subset separately, whereas in the second it interchanges them. The component at $(12)$ is therefore the constant $2$, while that at $(12)(34)$ is a transfer from an index-two subgroup.

For instance, the height-one character of the underlying transfer from $H$ to $D_8$ has values $2$ at $1$ and $0$ at $(13)(24)$. These are exactly the [two values of the HKR character](#reference/morava-e-characters?at=hkr-induction&heading=Example.+%24%5CSigma_4%24+at+%24p%3D2%24) at the pairs $((12)(34),1)$ and $((12)(34),(13)(24))$.

The ranks over $C_1^0$ before and after quotienting by transfers from all proper Young subgroups are
$$\begin{array}{c|rrrr|r}
 &e&(12)&(12)(34)&(1234)&\text{total}\\\hline
\text{full ring}&4&4&5&4&17\\
\text{transfer quotient}&1&0&2&4&7
\end{array}$$

### Computing the components {.explanation}

The cosets in $\Sigma_4/H$ are two-element subsets. For the double transposition, the stabilizer in $D_8$ of $\{1,2\}$ is $H$. A four-cycle fixes no two-element subset. The two transpositions in $H$ give separate source factors, each transferring by an isomorphism onto $C_1^0(B(C_2^2))$. Thus the transfer ideal kills the whole transposition factor.

### Counting the ranks {.explanation}

Each factor of the [full ring](#reference/cohomology-symmetric-groups?at=en-symmetric-groups-additive) is a summand of the scalar extension of a finite free module. Faithful flatness of $C_1^0$ over the local ring $L_0$ descends finite projectivity to $L^0(BJ)$ for each centralizer $J$, hence freeness. Height-one Hopkins–Kuhn–Ravenel characters compute its rank by counting conjugacy classes of $p$-power-order elements of $J$.

Let $\mathbb G=\mathbb G_L\otimes_{L_0}C_1^0$. In the quotient, the identity factor classifies subgroups of $\mathbb G$, namely $\mathbb G[p]$ in order $p$ and $\mathbb G[4]$ in order four at $p=2$. The full-cycle factor classifies graphs of homomorphisms from $C_p$ or $C_4$ to $\mathbb G$ and has rank $p$ or $4$, respectively. For $\Sigma_4$ at height two the [rank of the transfer quotient](#reference/morava-e-finite-subgroups?at=en-sigma-transfer) is $1+2+4=7$. The double-transposition factor therefore has rank $7-1-4=2$.

## Sources

- [Schlank–Stapleton · A transchromatic proof of Strickland’s theorem](https://arxiv.org/html/1404.0717) — Theorem 2.2, Corollary 2.3 and the preceding centralizer decomposition; Proposition 2.7 gives faithful flatness, and the proof of Corollary 2.9 gives the direct-summand descent argument.
- [Stapleton · Subgroups of $p$-divisible groups and centralizers in symmetric groups (2015)](https://arxiv.org/pdf/1305.6573) — pp. 2 and 5 for the scalar extension and universal splitting, Theorem 2.18 and Corollary 2.19 (pp. 16–17) for the transfer formula; equation (1) (p. 20), Examples 3.5–3.6 (pp. 21–23), Theorem 3.11 and Corollary 3.12 (pp. 28, 31) for the quotient factors. Example 3.5 transfers from the trivial group; the displayed point-stabilizer value uses Theorem 2.18 on the $p$ letters.
- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — Theorem C, pp. 556–557, at height one for the ranks of the centralizer factors.
- [Strickland · Morava E-theory of symmetric groups](https://arxiv.org/pdf/math/9801125) — Definition 3.1 and Theorem 3.2 (p. 3), Theorem 8.6 (p. 12) and Theorem 9.2 (p. 15) for the full rank, transfer quotient rank and subgroup interpretation.
