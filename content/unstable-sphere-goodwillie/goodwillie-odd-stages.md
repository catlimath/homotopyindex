---
kind: Homotopy groups
objects: [sphere]
related: [goodwillie-sphere-odd-layers, goodwillie-odd-periodic]
names:
  - Goodwillie tower of the identity on odd spheres
  - James Hopf map and second Goodwillie stage
  - name: Stabilization of pi6 of S3 at 2
    heading: Example. $S^3$ at $p=2$
index:
  - Goodwillie tower
  - James–Hopf map
---

# The stages of the tower

## Result

Fix a prime $p$ and let $X=S^d_{(p)}$ with $d=2m+1$. Write $P_jX=P_j\mathrm{Id}(X)$ and let $L_j$ be the layer spectrum, so that
$$\Omega^\infty L_j\simeq\operatorname{fib}(P_jX\longrightarrow P_{j-1}X).$$
By a theorem of Arone and Mahowald, $L_j\simeq0$ unless $j$ is a power of $p$. Omitting equivalences, the tower is
$$\cdots\longrightarrow P_{p^2}X\longrightarrow P_pX\longrightarrow P_1X\simeq QX.$$ {.primary}
The composite $X\to P_pX\to QX$ is stabilization.

## Details

### The second stage at $p=2$ {.paragraph}

The first obstruction to lifting a class from $QX$ is its image under the James–Hopf map. There is a fiber sequence
$$P_2X\longrightarrow QX\xrightarrow{\mathrm{JH}}Q\bigl((X\wedge X)_{h\Sigma_2}\bigr),$$ {.computation}
where $\Sigma_2$ interchanges the factors. Moreover $\pi_iX\to\pi_iP_2X$ is an isomorphism for $i\le 3(d-1)$.

### Example. $S^3$ at $p=2$

Let $\nu$ generate the $2$-primary part of the third stable stem. In degree $6$ the map $\mathrm{JH}$ induces the boundary $\partial\colon\pi_6 QS^3\to\pi_5L_2$. At $p=2$ we have the exact sequence
$$\begin{array}{ccccc}
\pi_6P_2S^3&\longrightarrow&\pi_6 QS^3&\xrightarrow{\partial}&\pi_5 L_2\\
\mathbb Z/4&\hookrightarrow&\mathbb Z/8\{\nu\}&\longrightarrow&\mathbb Z/2\\
1&\longmapsto&2\nu\\
&&\nu&\longmapsto&1
\end{array}$$
Since $\pi_6 S^3_{(2)}\cong\pi_6 P_2S^3$, the multiples of $2\nu$ are precisely the classes represented on $S^3$. For $S^5$, the second layer begins in degree $9$. Hence $\pi_7L_2=0$ and $\nu\in\pi_8 QS^5$ itself lifts to $\pi_8P_2S^5\cong\pi_8 S^5_{(2)}$.

### Explanation {.explanation}

For $X=S^d$ at $p=2$, the homotopy orbits of the smash square are the Thom space of the sum of $d$ trivial lines and $d$ copies of the tautological line over $\mathbb{RP}^\infty$. Hence
$$L_2\simeq\Sigma^{d-1}\Sigma^\infty(\mathbb{RP}^\infty/\mathbb{RP}^{d-1}).$$
Its bottom cell is in degree $2d-1$. For $d=3$ the next cell attaches by degree $2$, and Behrens’s calculation of the stable Hopf invariant sends $\nu$ to the bottom class. Exactness gives the subgroup $\langle 2\nu\rangle$. The source has order four since $\pi_6P_2S^3\cong\pi_6 S^3_{(2)}$ and [the integral group is $\mathbb Z/12$](#reference/spheres?table=unstable&degree=6&dimension=3).

## Sources

- [Arone–Mahowald · The Goodwillie tower of the identity functor and the unstable periodic homotopy of spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/arone-mahowald.pdf) — Theorems 3.13 and 3.16 for the nontrivial layers.
- [Behrens · The Goodwillie tower and the EHP sequence (preprint, 2010)](https://arxiv.org/pdf/1009.1125) — Theorem 4.2.1 and the following paragraph for the fiber sequence, connectivity, and stunted projective space. Lemma 4.2.3, Theorem 4.3.1, and Table 6.5.7, rows 2 and 3, give the boundary on $\nu$. The subgroup and the comparison with $S^5$ follow by exactness and connectivity.
