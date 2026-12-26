---
kind: Power operations
objects:
  - mu
  - cp
  - bcp
aliases:
  - MU · Cyclic power operations
  - MU power operations
  - power operations on MU
  - Quillen power operation
  - tom Dieck
  - cyclic power operation on the complex orientation
  - MU CP^infty power operations
  - MU coefficient power operations
  - cyclic square on the universal coordinate
  - P_C2(x)
  - P(x) MU
  - C_2 power on the universal coordinate
  - P(x) in complex bordism
  - The cyclic power of the universal coordinate
  - MU · Cyclic power of the universal coordinate
related:
  - mu-cyclic-power-thom-classes
  - mu-dyer-lashof
names:
  - P_Cp(x) in MU
  - cyclic power of the MU orientation
  - power operation on the universal first Chern class in MU
  - Cyclic square of the universal coordinate in MU
  - P_C2(x) in MU
index:
  - formal group law
  - Euler class
  - term: total power operation
    principal: true
title: The universal coordinate
---

# The universal coordinate

## Result

Let $L$ be the universal line bundle on $\mathbb{CP}^\infty$ and $\eta$ the line bundle of the standard character of $C_n$, where $n\ge 2$. Write
$$
x=c_1^{\mathrm{MU}}(L),\qquad z=c_1^{\mathrm{MU}}(\eta).
$$

The total cyclic power of $x$ is
$$
P_{C_n}(x)=\prod_{j=0}^{n-1}\bigl(x+_{\mathrm{MU}}[j]_F(z)\bigr)
\in\mathrm{MU}^{2n}(BC_n\times\mathbb{CP}^\infty).
$$ {.primary}

Here $[j]_F$ is the $j$-series of the universal formal group law $F$.

## Details

### Explanation {.explanation}

On the diagonal, $C_n$ permutes the summands of $L^{\oplus n}$ cyclically. Decomposing the regular representation into characters gives
$$
P_{C_n}(x)=c_n^{\mathrm{MU}}\left(\bigoplus_{j=0}^{n-1} L\otimes\eta^{\otimes j}\right).
$$
The $j$th summand has first Chern class $x+_{\mathrm{MU}}[j]_F(z)$.

### Example

For $n=2$,
$$
P_{C_2}(x)=x(x+_{\mathrm{MU}}z).
$$

## Sources

- [Peterson · Formal Geometry and Bordism Operations (2018)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf#page=121) — §§2.4–2.5, especially Remark 2.4.6, Lemma 2.5.6, Corollary 2.5.7, and Lemma 2.5.8.
- [Lawson · Secondary power operations and the Brown–Peterson spectrum at the prime 2 (2018)](https://annals.math.princeton.edu/wp-content/uploads/annals-v188-n2-p03-p.pdf#page=39) — Proposition 4.1.2, restricted to the cyclic subgroup, and Theorem 4.1.3.
- [Johnson and Noel · For complex orientations preserving power operations, $p$-typicality is atypical (2010)](https://www.nullplug.org/publications/H-infty-BP.pdf#page=7) — Definitions 3.9–3.10, §3.2, and (4.11)–(4.14).
