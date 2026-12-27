---
title: 'E^*(CP∞) · Orientation coordinate'
display: 'The orientation and tensor powers of line bundles'
kind: Cohomology
objects: [cp, cochains-cp]
aliases:
  - 'E^*(CP∞)'
  - 'E^*CP^infty'
  - 'E cohomology of CP infinity'
  - 'CP infinity cohomology ring'
  - 'complex orientation class'
  - 'formal group law of E'
related: [cp-general-homology, cp-tensor-power-homology, ku-line-power, bcp-line-map]
family: {space: cp, theory: general, variance: Cohomology}
names:
  - name: FGL of tensor product of lines
    heading: Tensor products, powers, and duals
  - name: tensor powers of line bundles on CP infinity in cohomology
    heading: Tensor products, powers, and duals
  - E^*(CP^n)
  - complex oriented cohomology of infinite complex projective space
  - name: formal group law of tensor product of lines
    heading: Tensor products, powers, and duals
  - integral cohomology ring of CP^n
  - orientation coordinate on CP infinity
index:
  - term: formal group law
    principal: true
  - term: tensor product of line bundles
    principal: true
  - complex orientation
  - tautological line bundle
---

# The orientation and tensor powers of line bundles

## Result

Let $E$ be a complex-oriented homotopy-commutative ring spectrum. Let $L$ denote the tautological line bundle on $\mathbb{CP}^\infty$ and its restrictions to $\mathbb{CP}^n$, and write $x=c_1^E(L)$ for the orientation. For $n\ge0$,
$$\begin{aligned}
E^*(\mathbb{CP}^\infty)&\cong E^*[[x]],\qquad |x|=2,\\
E^*(\mathbb{CP}^n)&\cong E^*[x]/(x^{n+1}).
\end{aligned}$$ {.primary}
Restriction is truncation modulo $x^{n+1}$.

## Details

### Explanation {.explanation}

The projective bundle theorem gives the finite rings. Since restriction is surjective, the Milnor exact sequence identifies the cohomology of $\mathbb{CP}^\infty$ with their degreewise inverse limit.

### Tensor products, powers, and duals

Let $L_i$ be the pullback of the tautological line $L$ along the $i$th projection of $\mathbb{CP}^\infty\times\mathbb{CP}^\infty$. For a complex orientation $x=c_1^E(L)$, write $x_i=c_1^E(L_i)$. The map $\mu$ classifying $L_1\otimes L_2$ induces
$$\begin{aligned}
\mu^*\colon E^*(\mathbb{CP}^\infty)&\longrightarrow E^*(\mathbb{CP}^\infty\times\mathbb{CP}^\infty)\\
E^*[[x]]&\longrightarrow E^*[[x_1,x_2]]\\
x&\longmapsto x_1+_E x_2.
\end{aligned}$$ {.computation}

For $k\in\mathbb Z$, the map $[k]$ classifying $L^{\otimes k}$ acts by the $k$-series
$$\begin{aligned}
[k]^*\colon E^*(\mathbb{CP}^\infty)&\longrightarrow E^*(\mathbb{CP}^\infty)\\
E^*[[x]]&\longrightarrow E^*[[x]]\\
x&\longmapsto [k]_E(x).
\end{aligned}$$ {.computation}
In particular, $c_1^E(L^\vee)=[-1]_E(x)$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, (2.1) and Lemma 2.5: orientation and projective-space cohomology.
- [Lurie · Complex-Oriented Cohomology Theories (Lecture 4)](https://people.math.harvard.edu/~lurie/252xnotes/Lecture4.pdf) — Examples 8–9 and Proposition 10: inverse limits and the tensor product map.
