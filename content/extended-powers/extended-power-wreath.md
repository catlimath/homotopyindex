---
kind: Cohomology
objects: [bcp, bsigma, dihedral-group, kn]
related: [morava-k-dihedral-quaternion-eight, bcp-kn-cohomology]
names:
  - name: 'The extended square of BC2'
    heading: 'Example. The extended square of $\Sigma^\infty BC_2$'
  - Extended powers of classifying spaces
  - Wreath products and extended powers
  - name: Morava K theory of the extended square of BC2
    heading: Example. The extended square of $\Sigma^\infty BC_2$
index:
  - wreath product
  - extended power
---

# Classifying spaces

## Result

For a finite group $G$ and $m\ge1$, the $m$th extended power of the unreduced suspension spectrum of $BG$ is
$$D_m(\Sigma^\infty_+BG)\simeq\Sigma^\infty_+B(G\wr\Sigma_m),$$ {.primary}
where $G\wr\Sigma_m=G^m\rtimes\Sigma_m$ and $\Sigma_m$ permutes the factors of $G^m$.

## Details

### The homotopy orbits {.explanation}

The space $(EG)^m\times E\Sigma_m$ is contractible with a free $G\wr\Sigma_m$-action. Taking the quotient first by $G^m$ and then by $\Sigma_m$ gives $((BG)^m)_{h\Sigma_m}$.

### Reduced suspension spectra {.paragraph}

To compute the extended square of $\Sigma^\infty BG$ we can split off the sphere from $\Sigma^\infty_+ BG$ and use
$$D_2(Y\oplus Z)\simeq D_2Y\oplus(Y\otimes Z)\oplus D_2Z.$$
The transposition exchanges $Y\otimes Z$ and $Z\otimes Y$, so together they contribute one copy of $Y\otimes Z$ after taking homotopy orbits.

### Example. The extended square of $\Sigma^\infty BC_2$

Since $C_2\wr\Sigma_2$ is the dihedral group $D_8$ of order eight, we have
$$\begin{aligned}
\Sigma^\infty_+ BD_8&\simeq D_2(\mathbb S\oplus\Sigma^\infty BC_2)\\
&\simeq\Sigma^\infty_+BC_2\oplus\Sigma^\infty BC_2\oplus D_2(\Sigma^\infty BC_2).
\end{aligned}$$
At $p=2$ the $K(2)$-cohomology groups of [$BD_8$](#reference/cohomology-finite-groups?at=morava-k-dihedral-quaternion-eight&heading=Example.+Height+two) and [$BC_2$](#reference/cohomology-bcp?at=bcp-kn-cohomology) have ranks $22$ and $4$, respectively. Since $\widetilde K(2)^*(BC_2)$ has rank $4-1=3$, we obtain
$$\operatorname{rank}_{K(2)^*}K(2)^*(D_2(\Sigma^\infty BC_2))=22-4-3=15.$$
This is the contribution of the second extended power to $K(2)^*(QBC_2)$ in the Snaith splitting.

## Sources

- [Barthel–Stapleton · The character of the total power operation (preprint, 2015)](https://arxiv.org/pdf/1502.01987#page=34) — §7, following Remark 7.1, for the wreath product.
- [Schuster · K(n) Chern approximations of some finite groups (2012)](https://msp.org/agt/2012/12-3/agt-v12-n3-p16-p.pdf#page=11) — §4, basis preceding Theorem 4.1, for the rank at $D_8$.
- [Cheng · Poincaré duality in Morava K-theory for classifying spaces of orbifolds (preprint, 2013)](https://arxiv.org/pdf/1305.2731#page=32) — §6.2 before Proposition 6.6 for $BC_2$. The rank for the reduced extended square follows by the splitting above.
