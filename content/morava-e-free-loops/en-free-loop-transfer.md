---
title: 'The transfer on the components of the free loop space of BA'
kind: Cohomology
objects: [en, ba-finite, finite-abelian, bcp]
alsoIn: [maps]
aliases:
  - 'Morava E-cohomology of the free loop space of BA'
  - 'Morava E-theory of iterated free loops on a finite abelian group'
  - 'Euler class transfer on LBA'
  - 'transfer quotient of E^0(L^h BA)'
related: [en-abelian-transfer, en-finite-abelian-eilenberg-maclane-maps]
names:
  - name: monodromy quotient
    heading: The transfer ideal
  - name: characters of a free loop transfer quotient
    heading: Characters of the quotient
  - name: quotient by transfers on free loops of BA
    heading: The transfer ideal
  - Free loop transfer formula for Morava E-theory
  - Maximal subgroup transfers on free loops of BA
  - name: torsion free rank of a Morava E transfer quotient for free loops on finite abelian groups
    heading: Drinfeld level structures and the rank modulo torsion
index:
  - term: transfer ideal
    principal: true
  - monodromy
  - divided p-series
  - level structure
---

# Restriction and transfer on components

## Result

Let $E=E_n$ be Morava $E$-theory at $p$, and let $A$ be a finite abelian $p$-group. For $h\ge0$, evaluation at the basepoint of $(S^1)^h$ induces an equivalence on each component of
$$\mathcal L^h BA=\operatorname{Map}((S^1)^h,BA)
\simeq\coprod_{f\in\operatorname{Hom}_{\mathrm{cts}}(\mathbb Z_p^h,A)} BA.$$
Here $f$ is the continuous extension of the monodromy $\mathbb Z^h\to A$. Thus
$$E^*(\mathcal L^h BA)\cong\prod_{f\in\operatorname{Hom}_{\mathrm{cts}}(\mathbb Z_p^h,A)} E^*(BA).$$ {.primary}

For the inclusion $i\colon H\hookrightarrow A$ of a subgroup, restriction and transfer are
$$\begin{aligned}
(\mathcal L^h Bi)^*\colon E^0(\mathcal L^h BA)&\longrightarrow E^0(\mathcal L^h BH)\\
\prod_f E^0(BA)&\longrightarrow\prod_{g\colon\mathbb Z_p^h\to H}E^0(BH)\\
(x_f)_f&\longmapsto\bigl((Bi)^*x_{i\circ g}\bigr)_g,\\[4pt]
\operatorname{Tr}_{\mathcal L^h Bi}\colon E^0(\mathcal L^h BH)&\longrightarrow E^0(\mathcal L^h BA)\\
\prod_g E^0(BH)&\longrightarrow\prod_f E^0(BA)\\
(y_g)_g&\longmapsto
\left(\begin{cases}
\operatorname{Tr}_H^A(y_g)&f=i\circ g,\\
0&\operatorname{im}f\not\subseteq H
\end{cases}\right)_f.
\end{aligned}$$ {.computation}

## Details

### The transfer ideal

For a finite abelian $p$-group $A$ and $E=E_n$, let
$$I_h=\sum_{H<A}\operatorname{im}\left(
E^0(\mathcal L^h BH)\xrightarrow{\operatorname{Tr}_{\mathcal L^h Bi_H}} E^0(\mathcal L^h BA)\right),$$
where $i_H\colon H\hookrightarrow A$ is the inclusion of a proper subgroup.

Fix a faithful character $\chi\colon C_p\to S^1$ and a degree-zero coordinate on the formal group of $E$. Write $e(\lambda)$ for the Euler class of $\chi\circ\lambda$ and $\langle p\rangle_E(t)=[p]_E(t)/t$. Then
$$\begin{aligned}
E^0(\mathcal L^h BA)/I_h&\cong\prod_{f\in\operatorname{Hom}_{\mathrm{cts}}(\mathbb Z_p^h,A)}Q_f,\\
Q_f&=\frac{E^0(BA)}{\left(\langle p\rangle_E(e(\lambda))\;\middle|\;
\lambda\colon A\twoheadrightarrow C_p,\ \lambda\circ f=0\right)}.
\end{aligned}$$ {.computation}
For $f=0$ this is the [ordinary transfer quotient on $BA$](#reference/morava-e-abelian?at=en-abelian-transfer). For $f$ surjective, $Q_f=E^0(BA)$.

### Explanation {.explanation}

Transfers compose, so it suffices to consider maximal subgroups $\ker\lambda$. A component indexed by $f$ receives a transfer from $\ker\lambda$ precisely when $\lambda\circ f=0$. Restriction to this subgroup is surjective, so its transferred unit $\langle p\rangle_E(e(\lambda))$ generates the image.

### Example. Cyclic groups

Let $A=C_{p^k}$ with $k\ge1$, and let $z$ be the degree-zero Euler class of a faithful character of $A$. The $p^{kh}$ components of the transfer quotient are
$$\begin{array}{c|c|c|c}
 f&\text{multiplicity}& Q_f &\operatorname{rank}_{E_0}Q_f\\ \hline
 \operatorname{im} f\subseteq pA&p^{(k-1)h}& E_0[[z]]/(\langle p\rangle_E([p^{k-1}]_E(z)))&p^{n(k-1)}(p^n-1)\\
 \operatorname{im} f=A&p^{kh}-p^{(k-1)h}&E_0[[z]]/([p^k]_E(z))&p^{nk}.
\end{array}$$

### Drinfeld level structures and the rank modulo torsion

Let $E=E_n$, $A=\prod_{i=1}^r C_{p^{k_i}}$ with $k_i\ge1$, and $A^\vee=\operatorname{Hom}(A,\mathbb Q_p/\mathbb Z_p)$. Write $Q=E^0(\mathcal L^h BA)/I_h$ for the quotient by transfers from proper subgroups. For the $p$-divisible group $\mathbb G_E$ of $E$,
$$Q/Q[p^\infty]\cong
\mathcal O\!\left(\operatorname{Level}\!\left(A^\vee,\mathbb G_E\oplus(\mathbb Q_p/\mathbb Z_p)^h\right)\right).$$ {.computation}

This ring is finite free over $E_0$ of rank
$$\begin{aligned}
\operatorname{rank}_{E_0}(Q/Q[p^\infty])
&=\left|\operatorname{Inj}\left(A^\vee,(\mathbb Q_p/\mathbb Z_p)^{n+h}\right)\right|\\
&=\begin{cases}
p^{(n+h)\sum_i(k_i-1)}\displaystyle\prod_{j=0}^{r-1}(p^{n+h}-p^j),&r\le n+h,\\
0,&r>n+h.
\end{cases}
\end{aligned}$$ {.computation}

### Explanation {.explanation}

An injection sends the basis of $A^\vee[p]$ from the cyclic factors to linearly independent vectors. The $i$th vector has $p^{(n+h)(k_i-1)}$ lifts to the image of a generator of the corresponding cyclic factor.

### Splitting a component

Let $E=E_n$ and let $Q_f$ be the component of the transfer quotient at monodromy $f\colon\mathbb Z_p^h\to A$. Suppose the finite abelian $p$-group $A$ admits a decomposition $A=M\oplus K$ with
$$K\subseteq\operatorname{im} f\subseteq pM\oplus K.$$
Then
$$Q_f\cong\bigl(E^0(BM)/I_M\bigr)\otimes_{E_0}E^0(BK),$$ {.computation}
where $I_M$ is the ideal generated by transfers from proper subgroups of $M$. For elementary abelian $A$ one can take $K=\operatorname{im} f$ and any complement $M$.

### Characters of the quotient

Let $E=E_n$, let $A$ be a finite abelian $p$-group, and let $Q_f$ be the component of the transfer quotient at monodromy $f\colon\mathbb Z_p^h\to A$. Extension to the [Hopkins–Kuhn–Ravenel character ring](#reference/morava-e-characters?at=hkr-general) gives
$$L(E_0)\otimes_{E_0}Q_f\cong
\prod_{\substack{\alpha\colon\mathbb Z_p^n\to A\\
\operatorname{im}\alpha+\operatorname{im}f=A}}L(E_0).$$ {.computation}

### Explanation {.explanation}

For $\operatorname{im}f\subseteq H<A$, the [transfer formula](#reference/morava-e-characters?at=hkr-induction) gives
$$\chi_A(\operatorname{Tr}_H^A(1))(\alpha)=
\begin{cases}
[A:H]&\operatorname{im}\alpha\subseteq H,\\
0&\text{otherwise}.
\end{cases}$$
Since $[A:H]$ is a unit in $L(E_0)$, the factor indexed by $\alpha$ survives precisely when no proper subgroup contains both images.

## Sources

- [Huan–Stapleton · Level structures on $p$-divisible groups from the Morava $E$-theory of abelian groups (2023)](https://arxiv.org/pdf/2001.10075v2) — Proposition 3.6, p. 7, Definition 4.1, Remark 4.2, pp. 8–9; componentwise transfer and Lemma 4.3, p. 9; Theorem 5.2, pp. 10–11, and the last paragraph of the proof of Theorem 7.1, p. 16. Examples 6.1–6.2 and 6.7, pp. 12–13, give cyclic monodromy; Proposition 6.10, p. 14, gives the component factorization for a chosen direct summand.
- [Ando–Hopkins–Strickland · The sigma orientation is an $H_\infty$ map](https://arxiv.org/pdf/math/0204053) — (7.1)–(7.2), Proposition 7.3, and the proof of Proposition 7.5, pp. 21–22: degree-zero Euler coordinates and the cyclic transfer at each maximal kernel.
- [Hopkins–Kuhn–Ravenel, Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §1.3 and Theorem D, p. 558; proof in §6.5, pp. 586–588.
