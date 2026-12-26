---
title: 'Mod 2 Steenrod algebra as an algebra: [F_2, Sigma^* F_2], minimal generators Sq^(2^k), admissible basis and Cartan coproduct'
kind: Operations
browse: operations
objects: [hf, steenrod-algebra]
aliases:
  - 'mod 2 Steenrod algebra presentation'
  - 'generators of the mod 2 Steenrod algebra'
  - 'Sq^(2^k) generate the Steenrod algebra'
  - 'indecomposables of the Steenrod algebra'
  - 'Steenrod algebra coproduct'
  - 'Cartan coproduct'
  - 'Steenrod algebra antipode'
  - 'HF_2 cohomology of HF_2'
  - '[HF_2, HF_2]'
related:
  - steenrod-squares-adem
  - steenrod-algebra-milnor
  - hf-dual-steenrod-algebra
names:
  - HF_2 cohomology of HF_2
  - F_2 cohomology of F_2
  - name: Adem relations at 2
    heading: Adem relations
  - name: products of Steenrod squares
    heading: Adem relations
  - name: low-degree Adem reductions of products of two Steenrod squares
    heading: Examples. Low-degree Adem relations
  - name: admissible basis of Steenrod squares
    heading: Admissible basis
  - minimal generators of the Steenrod algebra at 2
  - mod 2 Steenrod algebra
  - name: the degree three Milnor primitive as a sum of Steenrod squares
    heading: Example. A primitive element in degree $3$
index:
  - term: Steenrod squares
    principal: true
  - term: admissible monomials
    principal: true
  - term: Adem relations
    principal: true
  - Milnor primitive
  - stable cohomology operations
---

# The Steenrod algebra at $p=2$

## Result

The Steenrod algebra $\mathcal A_2^*=[\mathbb F_2,\Sigma^*\mathbb F_2]$ is generated over $\mathbb F_2$ by the Steenrod squares $\mathrm{Sq}^i$, with $|\mathrm{Sq}^i|=i$ and $\mathrm{Sq}^0=1$. The product is composition, with the rightmost operation acting first.

## Details

### Admissible basis

As a graded vector space,
$$\mathcal A_2^*=\mathbb F_2\{1,\ \mathrm{Sq}^{i_1}\cdots\mathrm{Sq}^{i_k}\mid k\ge1,\ i_j\ge2i_{j+1}\ (j<k),\ i_k\ge1\}.$$ {.primary}

### Adem relations

For $0<a<2b$, the defining relations are
$$\mathrm{Sq}^a\mathrm{Sq}^b=\sum_{j=0}^{\lfloor a/2\rfloor}\binom{b-j-1}{a-2j}\mathrm{Sq}^{a+b-j}\mathrm{Sq}^j.$$ {.computation}

A minimal set of algebra generators is $\{\mathrm{Sq}^{2^k}\mid k\ge0\}$.

### Examples. Low-degree Adem relations

For $n\ge1$,
$$\mathrm{Sq}^1\mathrm{Sq}^{2n}=\mathrm{Sq}^{2n+1},\qquad
\mathrm{Sq}^1\mathrm{Sq}^{2n+1}=0,\qquad
\mathrm{Sq}^{2n-1}\mathrm{Sq}^n=0.$$
In low degrees,
$$\begin{aligned}
\mathrm{Sq}^2\mathrm{Sq}^2&=\mathrm{Sq}^3\mathrm{Sq}^1,&
\mathrm{Sq}^2\mathrm{Sq}^3&=\mathrm{Sq}^5+\mathrm{Sq}^4\mathrm{Sq}^1,\\
\mathrm{Sq}^2\mathrm{Sq}^4&=\mathrm{Sq}^6+\mathrm{Sq}^5\mathrm{Sq}^1,&
\mathrm{Sq}^4\mathrm{Sq}^4&=\mathrm{Sq}^7\mathrm{Sq}^1+\mathrm{Sq}^6\mathrm{Sq}^2.
\end{aligned}$$

### Coproduct and antipode at $p=2$

For $n>0$, the [Cartan formula](#reference/steenrod-algebra-actions?at=steenrod-squares-adem) and the antipode identity give
$$\Delta(\mathrm{Sq}^n)=\sum_{i=0}^n\mathrm{Sq}^i\otimes\mathrm{Sq}^{n-i},\qquad
\chi(\mathrm{Sq}^n)=\sum_{i=1}^n\mathrm{Sq}^i\chi(\mathrm{Sq}^{n-i}),\qquad \chi(1)=1.$$ {.computation}

### Example. A primitive element in degree $3$

The [Milnor primitive](#reference/steenrod-algebra?at=steenrod-algebra-milnor) $Q_1=\mathrm{Sq}^2\mathrm{Sq}^1+\mathrm{Sq}^3$ satisfies
$$\Delta(Q_1)=Q_1\otimes1+1\otimes Q_1.$$

## Sources

- [Milnor · The Steenrod Algebra and Its Dual](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — Ann. of Math. 67 (1958). §2, p. 153: definition of the algebra by its action, with composition as product; Lemma 1 and the formula for the coproduct of a reduced power, pp. 154–155; Theorem 1, p. 155 (Hopf algebra, cocommutativity); proof of uniqueness in Lemma 1, p. 155 (injectivity of $\theta\mapsto\theta\iota_k$ into $H^{k+i}(K(\mathbb Z_p,k))$ for $i<k$); §7, p. 166 (antipode); Appendix 1, p. 171: the results apply at $p=2$.
- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, “Adém Relations and the Steenrod Algebra,” opening formulas, Proposition 4L.8 and the paragraph following its proof, and the admissible basis discussion (pp. 494–498 in the 2001 text). See Theorem 4L.13 for the proof of the relations.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, §12, opening example, pp. 325–326, for the spectrum interpretation and graded duality.
