---
kind: Homology
crossReferenceTitle: 'Mod-$3$ homology of $\mathrm{tmf}$'
objects: [tmf-connective, hf]
related: [tmf-homology-two, tmf-homology-large, hf-dual-steenrod-algebra]
names:
  - H_*(tmf;F_3)
  - mod 3 homology of tmf
  - name: Steenrod comodule of tmf at 3
    heading: The nonsplit comodule extension at $p=3$
  - b4 in mod 3 homology of tmf
index:
  - Steenrod coaction
  - conjugate Milnor generators
---

# Mod-$3$ homology

## Result

Let $\zeta_i=\chi(\xi_i)$ and $\bar\tau_i=\chi(\tau_i)$ be the conjugate Milnor generators of $\mathcal A_*$ at $p=3$, with $|\zeta_i|=2(3^i-1)$ and $|\bar\tau_i|=2\cdot3^i-1$. As a graded algebra,
$$H_*(\mathrm{tmf};\mathbb F_3)\cong
\mathbb F_3[\zeta_1^3,\zeta_2,\ldots]\otimes\Lambda(\bar\tau_3,\bar\tau_4,\ldots)
\otimes\mathbb F_3[b_4]/(b_4^2),\qquad |b_4|=8.$$ {.primary}

The Milnor monomials here denote lifts from the quotient by $(b_4)$. This algebra decomposition does not split the Steenrod coaction.

## Details

### The nonsplit comodule extension at $p=3$

For $0\ne b_4\in H_8(\mathrm{tmf};\mathbb F_3)$ we have $b_4^2=0$ and $\psi(b_4)=1\otimes b_4$. In conjugate Milnor generators, the quotient
$$H_*(\mathrm{tmf};\mathbb F_3)/(b_4)\cong
B=\mathbb F_3[\zeta_1^3,\zeta_2,\ldots]\otimes\Lambda(\bar\tau_3,\bar\tau_4,\ldots)\subseteq\mathcal A_*$$
has the coaction induced by the coproduct on $\mathcal A_*$. There is a nonsplit exact sequence of left $\mathcal A_*$-comodules
$$0\longrightarrow\Sigma^8 B\xrightarrow{\cdot b_4} H_*(\mathrm{tmf};\mathbb F_3)
\xrightarrow{\bmod\, b_4} B\longrightarrow0.$$ {.computation}
The first map sends $\Sigma^8\bar x$ to $b_4x$ for any lift $x$ of $\bar x\in B$.

## Sources

- [Culver · The Adams spectral sequence for 3-local tmf (preprint, 2020)](https://arxiv.org/pdf/1902.04230v3) — §2, p. 3, in particular (2.1), for Rezk’s algebra and nonsplit comodule extension. The factor denoted $E(b_4)$ there has square-zero generator.
