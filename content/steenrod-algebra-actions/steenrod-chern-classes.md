---
kind: Cohomology
objects: [hf, steenrod-algebra, bu]
related: [bu-finite-rank-cohomology, steenrod-thom, steenrod-action-projective-spaces]
names:
  - Steenrod squares on Chern classes
  - Steenrod reduced powers of Chern classes
  - Steenrod operations on BU
index:
  - Chern class
  - Cartan formula
---

# Chern classes

## Result

Let $V$ be a rank-$n$ complex vector bundle on $X$. On its flag bundle, let $x_a=c_1(L_a)\bmod p$ be the [Chern roots](#reference/cohomology-bu?at=bu-finite-rank-cohomology), where $L_a$ are the successive line quotients. Writing $c_j(V)=e_j(x_1,\ldots,x_n)$ after pullback, we have for $1\le j\le n$
$$\begin{aligned}
\sum_{i\ge0}\mathrm{Sq}^{2i}c_j(V)t^i&=e_j(x_1+x_1^2t,\ldots,x_n+x_n^2t)&& (p=2),\\
\sum_{i\ge0}P^ic_j(V)t^i&=e_j(x_1+x_1^pt,\ldots,x_n+x_n^pt)&& (p\text{ odd}).
\end{aligned}$$ {.primary}
The odd squares and the Bockstein vanish on the Chern classes.

## Details

### Explanation {.explanation}

Along $BT^n\simeq(\mathbb{CP}^\infty)^n\to BU(n)$, the universal bundle pulls back to $\bigoplus_{i=1}^n\mathrm{pr}_i^*L$, where $L$ is the tautological line. The formulas follow from the [line bundle calculation](#reference/steenrod-algebra-actions?at=steenrod-action-projective-spaces) and the Cartan formula. Restriction is injective since the elementary symmetric polynomials are algebraically independent. The formula for $V$ follows by naturality.

### Example. The second Chern class

At $p=2$, $\mathrm{Sq}^2c_2=c_1c_2+c_3$, with $c_3=0$ in rank two.

## Sources

- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, properties (1)–(7) of the squares, properties (1)–(6) of the reduced powers, and formula $(*)$ before Example 4L.3 (pp. 487–489 in the 2001 text).
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — II, Lemma 4.3(ii)–(v), pp. 75–77, for the polynomial generators, normalization, and Whitney sum formula.
