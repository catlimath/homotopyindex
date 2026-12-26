---
kind: Homotopy groups
objects: [mu, bp]
related: [ln-cech, gross-hopkins-dual]
crossReferenceTitle: 'Monochromatic layers of $\mathrm{MU}$-modules'
names:
  - Monochromatic layers of $\mathrm{MU}$-modules
  - Monochromatic layer of an MU module
  - Homotopy groups of M_n X
index:
  - term: monochromatic layer
    principal: true
  - local cohomology
---

# The case of $\mathrm{MU}$-modules

## Result

For a $p$-local $\mathrm{MU}$-module $X$ and $n\ge1$, computing $M_nX$ is similar to computing [$L_{K(n)}X,$](#reference/kn-localization?at=bp-module-localization) except that after inverting $v_n$ we take $I_n$-torsion instead of $I_n$-completion. Explicitly,
$$M_nX\simeq\Gamma_{I_n}(X[v_n^{-1}]),$$ {.primary}
where $I_n=(p,v_1,\ldots,v_{n-1})$ and
$$\begin{aligned}
\Gamma_{I_n}&=\Gamma_{v_{n-1}}\circ\cdots\circ\Gamma_{v_0},\\
\Gamma_v(Y)&=\operatorname{fib}(Y\to Y[v^{-1}]),
\end{aligned}$$
with $v_0=p$. We regard the Hazewinkel generators $v_i$ for $i>0$ as elements of $\pi_*\mathrm{MU}_{(p)}$ via $\mathrm{BP}\to\mathrm{MU}_{(p)}$ (see [Quillen idempotent](#reference/complex-bordism?at=mu-bp-quillen)).

## Details

### Homotopy groups {.paragraph}

If $p,v_1,\ldots,v_{n-1}$ is a regular sequence on $R=(\pi_*X)[v_n^{-1}]$, then we have the following isomorphism of graded modules.
$$\pi_*M_nX\cong\Sigma^{-n}R/(p^\infty,v_1^\infty,\ldots,v_{n-1}^\infty).$$ {.computation}

### Elements and grading in the quotient {.explanation}

An element of $\Sigma^{-n}R/(p^\infty,v_1^\infty,\ldots,v_{n-1}^\infty)$ is represented by
$$\frac{x}{p^{a_0}v_1^{a_1}\cdots v_{n-1}^{a_{n-1}}},\qquad x\in R,\quad a_i\ge1,$$
in degree $|x|-n-\sum_{i<n}a_i|v_i|$ for $x$ homogeneous. At this denominator we take the numerator modulo $(p^{a_0},v_1^{a_1},\ldots,v_{n-1}^{a_{n-1}})$. Multiplying numerator and denominator by $v_i$ represents the same class. In particular, a fraction vanishes if any one of the factors in the denominator cancels completely.

### Explanation {.explanation}

In the [Čech description of $L_n$](#reference/ln-localization?at=ln-cech), the open where $v_n$ is invertible is added to the opens where one of $p,\ldots,v_{n-1}$ is invertible. The fiber of restriction to the latter opens is therefore the iterated fiber on $X[v_n^{-1}]$ above.

For a single nonzerodivisor $v$, the fiber has homotopy groups $\Sigma^{-1}(R[v^{-1}]/R)$. These are represented by $x/v^a$ with $x$ taken modulo $v^a$. Regularity gives injectivity of the next parameter modulo any positive powers of the preceding ones. Iterating gives the shift by $-n$ and the indicated relations.

### Applications {.continuation}

We apply this formula below to Brown–Peterson theory, Johnson–Wilson theory, and Morava $E$-theory.

### Example. $\mathrm{BP}/p$

Multiplication by $p$ on $\pi_*(\mathrm{BP}/p)[v_1^{-1}]$ is zero, so the regularity hypothesis fails. Since inverting $p$ gives zero, the fiber formula gives
$$M_1(\mathrm{BP}/p)\simeq(\mathrm{BP}/p)[v_1^{-1}]\simeq L_1(\mathrm{BP}/p)$$
as in the [calculation for $I_n$-torsion modules](#reference/ln-localization?at=ln-torsion).

## Sources

- [Lurie · Chromatic homotopy theory, Lecture 34 (2010)](https://www.math.ias.edu/~lurie/252xnotes/Lecture34.pdf) — Definitions 1–2, Remark 3, Lemma 13, and the proof of Proposition 12 for the layer and the Morava homology calculation.
- [Barthel–Stapleton · Centralizers in good groups are good (2016)](https://msp.org/agt/2016/16-3/agt-v16-n3-p09-p.pdf#page=7) — Lemmas 2.3 and 3.6 and Proposition 3.7. The description by fractions follows by taking the successive fibers.
