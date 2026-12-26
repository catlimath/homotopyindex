---
title: '$E_n$-cohomology of an abelian wreath product modulo block transfers'
kind: Cohomology
objects: [en, finite-abelian, bsigma, dihedral-group]
aliases:
  - 'Morava E-cohomology of an abelian wreath product modulo block transfers'
  - 'Morava E theory of abelian wreath products'
  - 'Young transfer quotient for wreath products'
  - 'Morava E theory of D8 modulo the base subgroup transfer'
  - 'E^0(B(A wr Sigma_m))/I_Y'
  - 'K-theory of wreath products modulo Young transfers'
related: [en-sigma-transfer, en-symmetric-groups-additive, en-sym-prime-full-ring, morava-k-dihedral-quaternion-eight]
names:
  - Wreath product transfer quotient in Morava E-theory
  - Young transfer quotient in Morava E-cohomology of A wreath Sigma_(p^j)
  - name: Young transfer quotient of p-completed K theory for abelian wreath products at p-power arity
    heading: Pullback along $N_A$ at height one
index:
  - term: quotient formal group
    principal: true
  - term: transfer ideal
    principal: true
  - wreath product
  - finite subgroups of a formal group
  - character group
---

# Block transfers in $E_n^0(B(A\wr\Sigma_m))$

## Result

Let $E=E_n$ be Morava $E$-theory at $p$ with formal group $\mathbb G$. For a finite abelian $p$-group $A$, write $W_i=A\wr\Sigma_i$. Let $m=p^j$ with $j\ge0$ and let
$$I_{\mathrm Y}=\sum_{0<i<m}\operatorname{im}\Bigl(\operatorname{Tr}\colon E^0\bigl(B(W_i\times W_{m-i})\bigr)\longrightarrow E^0(BW_m)\Bigr).$$

Let $S=\mathcal O(\operatorname{Sub}_m(\mathbb G))$ and let $U\subseteq\mathbb G_S$ be the universal subgroup of order $m$. Choose a coordinate on $\mathbb G_S/U$ and a generator of each factor of $A^\vee=\bigoplus_{i=1}^r C_{p^{e_i}}$. If $t_i$ is the coordinate of the image of the $i$th generator under the universal homomorphism, then
$$\begin{aligned}
E^0(BW_m)/I_{\mathrm Y}
&\cong\mathcal O\bigl(\underline{\operatorname{Hom}}(A^\vee,\mathbb G_S/U)\bigr)\\
&\cong S[[t_1,\ldots,t_r]]/\bigl([p^{e_i}]_{\mathbb G_S/U}(t_i)\bigr)_{i=1}^r,\\
\operatorname{rank}_S\bigl(E^0(BW_m)/I_{\mathrm Y}\bigr)&=|A|^n.
\end{aligned}$$ {.primary}

Here the [rank of $S$](#reference/morava-e-finite-subgroups?at=en-sigma-transfer) over $E_0$ is $\prod_{i=1}^{n-1}(p^{j+i}-1)/(p^i-1)$.

## Details

### Explanation {.explanation}

Schlank–Stapleton identify the quotient with the ring of functions on subgroups $K\subset\mathbb G\oplus A^\vee$ of order $p^j|A|$ projecting onto the constant group $A^\vee$. The projection has kernel $U=K\cap\mathbb G$. Modulo $U$, the subgroup is the graph of a map $A^\vee\to\mathbb G/U$; one recovers $K$ as its inverse image. This does not require a splitting of $K\to A^\vee$. Each generator contributes a factor $p^{ne_i}$ to the rank by Weierstrass preparation.

### Example. One letter

For $m=1$, the subgroup $U$ is trivial and there are no block transfers. The formula reduces to the [Euler class presentation of $E^0(BA)$](#reference/morava-e-abelian?at=en-abelian-ring).

### Example. The dihedral group of order eight

Let $E=E_2$ at $p=2$. For $A=C_2$ and $m=2$, the only block transfer is from $C_2\times C_2\subset D_8$. Since $S$ has rank $3$ over $E_0$, the ring
$$E^0(BD_8)/I_{\mathrm Y}\cong S[[t]]/([2]_{\mathbb G_S/U}(t))$$
has rank $12$ over $E_0$.

### Pullback along $N_A$ at height one

Let $A$ be a finite abelian $p$-group, $m=p^j$, and $W_m=A\wr\Sigma_m$. Consider the homomorphism
$$\begin{aligned}
N_A\colon W_m&\longrightarrow A\\
(a_1,\ldots,a_m;\sigma)&\longmapsto\prod_{i=1}^m a_i.
\end{aligned}$$
For $\chi\in A^\vee$, write $u_\chi=[\chi\circ N_A]\bmod I_{\mathrm Y}$, where $I_{\mathrm Y}$ is the ideal of block transfers. Pullback followed by the quotient map gives an isomorphism
$$\begin{aligned}
N_A^*\colon(\mathrm{KU}_p^\wedge)^0(BA)&\xrightarrow{\sim}(\mathrm{KU}_p^\wedge)^0(BW_m)/I_{\mathrm Y}\\
\mathbb Z_p[A^\vee]&\longrightarrow
\mathbb Z_p[u_\chi\mid\chi\in A^\vee]/(u_1-1,\ u_\chi u_\psi-u_{\chi\psi})\\
[\chi]&\longmapsto u_\chi.
\end{aligned}$$ {.computation}

## Sources

- [Schlank–Stapleton · A transchromatic proof of Strickland’s theorem (2015)](https://arxiv.org/pdf/1404.0717v1) — Propositions 5.2–5.3 (p. 15): the block-transfer ideal and integral freeness. Theorem 6.4 and proof of Proposition 6.5 (pp. 16–17): subgroups with prescribed projection, their kernels, and $\operatorname{Hom}(A^\vee,\mathbb G/U)$. Corollary 7.12 (p. 24) gives the wreath-product quotient; choose a monodromy with $m$ copies of the regular $A$-orbit. Lemma 7.4 (p. 19) and Proposition 7.10 (p. 22) give the label-product isomorphism at height one.
