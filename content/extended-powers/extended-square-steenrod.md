---
kind: Cohomology
objects: [hf, real-projective, steenrod-algebra]
names:
  - Steenrod squares on the extended square of a sphere
index:
  - Steenrod squares
  - Thom class
---

# Steenrod squares on the extended square

## Result

For even $d>0$, $D_2(\Sigma^d\mathbb S)$ and $\Sigma^{2d}D_2\mathbb S$ have isomorphic integral homology. The Steenrod squares on their bottom classes distinguish the two spectra.

For $d\ge0$, let $a_i$ denote the nonzero class in $H^{2d+i}(D_2(\Sigma^d\mathbb S),\mathbb F_2)$ for $i\ge0$. Under the identification with stunted projective space, $a_i$ corresponds to $t^{d+i}$ for $t$ the degree-one generator on $\mathbb{RP}^\infty$. By the [formula for squares on projective spaces](#reference/steenrod-algebra-actions?at=steenrod-action-projective-spaces),
$$\mathrm{Sq}^j a_i=\binom{d+i}{j}a_{i+j}.$$ {.primary}
In particular, for $d>0$ we have $\mathrm{Sq}^d a_0=a_d$, whereas $\mathrm{Sq}^d$ vanishes on the bottom class $\Sigma^{2d}1$ of $\Sigma^{2d}D_2\mathbb S$.

## Sources

- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889#page=17) — Examples 4.20–4.21. Apply the Cartan formula to $t^{d+i}$ and use stability under suspension.
