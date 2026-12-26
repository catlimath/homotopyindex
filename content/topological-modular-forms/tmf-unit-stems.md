---
kind: Homotopy groups
objects:
  - tmf-connective
  - tmf-periodic
names:
  - Image of the unit in tmf
crossReferenceTitle: Topological modular forms $\mathrm{tmf}$ and $\mathrm{TMF}$ · The image of the unit
title: The image of the unit in $\mathrm{tmf}_*$
---

# The image of the unit in $\mathrm{tmf}_*$

## Result

The unit $\pi_*\mathbb S\to\mathrm{tmf}_*$ induces an isomorphism in degree zero. In positive degrees only the following two primary components of its image are nonzero.

$$
\begin{aligned}
p=2\quad
&\mathbb Z/8\{\nu\}\oplus\mathbb F_2[B]\{\eta,\eta^2\}\\
&\quad{}\oplus \bigoplus_{n\not\equiv 3\bmod 24}T_n,\\[4pt]
p=3\quad
&\mathbb F_3\{\alpha\}\\
&\quad{}\oplus\mathbb F_3[\Delta^3]
\{\beta,\beta^2,\beta^3,\beta^4,\alpha\beta,b\beta\}.
\end{aligned}
$$ {.primary}

At $p=2$ we take $B$ to be the lift of $c_4$ in Adams filtration $4$. The $B$-power torsion $T_n$ in degree $n$ is given by the [table for $F$](#reference/topological-modular-forms?at=tmf-torsion-two) repeated every $192$ degrees. At $p=3$ we use the [classes $\alpha,\beta,b$](#reference/topological-modular-forms?at=tmf-torsion-three) of degrees $3,10,27$, respectively.

## Details

### Example. The two primary summands in degree 27

The image in $\mathrm{tmf}_{27}\cong\mathbb Z/4\oplus\mathbb Z/3$ is zero at both primes. In particular $b$ does not come from the sphere, although its multiple $b\beta$ in degree $37$ does.

## Sources

- [Behrens, Mahowald, and Quigley · The 2-primary Hurewicz image of tmf (2023)](https://arxiv.org/pdf/2011.08956#page=4) — Theorem 1.2.
- [Belmont and Shimomura · Beta families arising from a $v_2^9$ self map on $S/(3,v_1^8)$ (2023)](https://arxiv.org/pdf/2109.01059#page=20) — Theorem 6.5 and Figure 6.
