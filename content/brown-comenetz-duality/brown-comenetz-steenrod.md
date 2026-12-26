---
kind: Duality
objects: [hf, steenrod-algebra, real-projective]
related: [steenrod-algebra-two, steenrod-action-projective-spaces]
crossReferenceTitle: 'Brown–Comenetz duals of Steenrod operations'
names:
  - Brown Comenetz dual of mod p cohomology
  - Brown Comenetz dual of a Steenrod square
  - Conjugation of Steenrod operations by duality
index:
  - Steenrod algebra antipode
---

# Duals of Steenrod operations

## Result

A stable operation $a\colon\mathbb F_p\to\Sigma^d\mathbb F_p$ of positive degree induces zero on homotopy groups. The formula for $(Ia)_*$ alone therefore does not determine the dual operation.

The character $1\mapsto 1/p\bmod\mathbb Z$ identifies $I\mathbb F_p$ with $\mathbb F_p$. Under this identification, dualizing stable cohomology operations gives the antipode $\chi$ of the Steenrod algebra. For $a\colon\mathbb F_p\to\Sigma^d\mathbb F_p$,
$$\Sigma^d I(a)\colon\mathbb F_p\longrightarrow\Sigma^d\mathbb F_p
\quad\text{represents}\quad\chi(a).$$ {.primary}

## Details

### Example. The dual of $\mathrm{Sq}^3$

By the [Adem relations](#reference/steenrod-algebra?at=steenrod-algebra-two), $\mathrm{Sq}^3=\mathrm{Sq}^1\mathrm{Sq}^2$. Since $\chi$ fixes $\mathrm{Sq}^1$ and $\mathrm{Sq}^2$ and reverses products,
$$\chi(\mathrm{Sq}^3)=\mathrm{Sq}^2\mathrm{Sq}^1.$$
On the [generator](#reference/steenrod-algebra-actions?at=steenrod-action-projective-spaces) $t\in H^1(\mathbb{RP}^4;\mathbb F_2)$ the two operations differ.
$$\mathrm{Sq}^3(t)=0,\qquad \chi(\mathrm{Sq}^3)(t)=\mathrm{Sq}^2(t^2)=t^4\ne0.$$

## Sources

- [Mahowald–Rezk · Brown–Comenetz duality and the Adams spectral sequence (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/MahowaldRezk99.pdf#page=14) — §5.1 and Lemma 5.2 for the dual of mod-$p$ cohomology and its operations.
- [Milnor · The Steenrod algebra and its dual (1958)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — §7 and Appendix 1. The example uses the antipode identity, instability, and the top square.
