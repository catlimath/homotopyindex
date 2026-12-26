---
title: 'Restriction, quotient maps, and transfer in Morava $E$-theory'
group: Classifying spaces and power operations
keywords: Morava E theory cyclic group cohomology BCp restriction transfer Euler class Lubin Tate
objects: [en, bcp]
related: [bcp-en-cohomology, bcp-general-cohomology, bcp-general-homology, en-abelian-restriction, en-abelian-transfer]
alsoIn: [maps]
legacy: proposal
names:
  - 'Restriction and transfer for $C_{p^{r-1}}\subset C_{p^r}$ in Morava $E$-theory'
  - name: inflation in Morava E cohomology of cyclic p groups
    heading: Pullback along the quotient
  - 'restriction BC_{p^r} in Morava E cohomology'
  - name: transfer BC_{p^r} in Morava E cohomology
    heading: Transfer
  - name: transfer BC_p in Morava E cohomology
    heading: Transfer
  - restriction BC_p in Morava E cohomology
  - restriction in Morava E theory from a cyclic p power group to its index p subgroup
  - name: transfer in Morava E cohomology of cyclic p groups
    heading: Transfer
index:
  - term: transfer homomorphism
    principal: true
  - Frobenius reciprocity
  - Euler class
  - p-series
---

# Restriction, quotient maps, and transfer in Morava $E$-theory

## Answer

Restriction to every subgroup is surjective.

## Result

Let $E=E_n$ and choose a degree-zero coordinate $t$ with formal group law $F$. Regard $C_{p^r}$ as the group of $p^r$th roots of unity. Write $z$ for the pullback of $t$ along the map $BC_{p^r}\to\mathbb{CP}^\infty$ classifying the inclusion into $S^1$, and use the same notation for its restriction to a subgroup.

For $0\le s<r$, the inclusion $C_{p^s}\subset C_{p^r}$ induces the restriction map
$$\begin{aligned}
\operatorname{res}\colon E^0(BC_{p^r})&\longrightarrow E^0(BC_{p^s}),\\
E_0[[z]]/([p^r]_F(z))&\longrightarrow E_0[[z]]/([p^s]_F(z)),\\
z&\longmapsto z.
\end{aligned}$$ {.primary}

For the trivial subgroup ($s=0$), restriction is the augmentation $E^0(BC_{p^r})\to E_0$ sending $z$ to zero.

## Details

### Pullback along the quotient

The quotient $C_{p^r}\to C_{p^s}$ sends $\lambda$ to $\lambda^{p^{r-s}}$. Pullback along the induced map of classifying spaces is called inflation. Since the character of the quotient pulls back to the $p^{r-s}$th power of the original character, we get
$$\begin{aligned}
E^0(BC_{p^s})&\longrightarrow E^0(BC_{p^r}),\\
E_0[[z]]/([p^s]_F(z))&\longrightarrow E_0[[z]]/([p^r]_F(z)),\\
z&\longmapsto [p^{r-s}]_F(z).
\end{aligned}$$ {.computation}

### Transfer

The transfer for the inclusion $C_{p^s}\subset C_{p^r}$ is linear over $E^0(BC_{p^r})$ via restriction. For $k\ge0$,
$$\begin{aligned}
\operatorname{tr}\colon E^0(BC_{p^s})&\longrightarrow E^0(BC_{p^r}),\\
E_0[[z]]/([p^s]_F(z))&\longrightarrow E_0[[z]]/([p^r]_F(z)),\\
z^k&\longmapsto z^k\left.\frac{[p^r]_F(t)}{[p^s]_F(t)}\right|_{t=z}.
\end{aligned}$$ {.computation}

The quotient is taken in $E_0[[t]]$ before evaluation at $t=z$. The denominator is $t$ for the trivial subgroup and $[p^{r-1}]_F(t)$ for the subgroup of index $p$.

### Explanation {.explanation}

For the subgroup of index $p$, the cyclic group transfer formula gives $\operatorname{tr}(1)=\left.([p^r]_F(t)/[p^{r-1}]_F(t))\right|_{t=z}$. By Frobenius reciprocity,
$$\operatorname{tr}(\operatorname{res}(z^k))=z^k\operatorname{tr}(1).$$
Composing the transfers for successive subgroups of index $p$ multiplies these power series, and the intermediate factors cancel.

## Sources

- [Hopkins–Kuhn–Ravenel, Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.1 and Lemma 5.7 for the presentation and restriction; §6.5, property (3) and Remark 6.15 for the transfer. The general formula follows by transitivity, and the formula for the quotient map follows from the formal group law.
