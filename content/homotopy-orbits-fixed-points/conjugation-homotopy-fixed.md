---
kind: Homotopy groups
objects: [ku-periodic, ko-periodic]
related: [ku-ko-coefficients, ku-tate-actions]
names:
  - Homotopy orbits of KU under conjugation
  - Homotopy fixed points of KU under conjugation
  - KO as homotopy fixed points of KU
index:
  - complex conjugation
  - realification
  - complexification
  - Bott periodicity
---

# Complex conjugation on $\mathrm{KU}$

## Result

Let $C_2$ act on $\mathrm{KU}$ by complex conjugation. In this case the map to homotopy orbits and restriction from homotopy fixed points are [realification and complexification](#reference/periodic-topological-k-theory?at=ku-ko-coefficients), respectively. Under the equivalences
$$\mathrm{KU}_{hC_2}\xrightarrow[\simeq]{\mathrm{Nm}}\mathrm{KU}^{hC_2}
\xleftarrow{\simeq}\mathrm{KO},$$
we have $\mathrm{Nm}\,j=r$ and $\mathrm{res}=c$. For the Bott class $u\in\pi_2\mathrm{KU}$ we obtain
$$\begin{array}{ccccc}
\pi_*\mathrm{KU}&\xrightarrow{\mathrm{Nm}\,j}&\pi_*\mathrm{KO}&\xrightarrow{c}&\pi_*\mathrm{KU}\\ \hline
u&\longmapsto&\eta^2&\longmapsto&0\\
u^2&\longmapsto&\alpha&\longmapsto&2u^2\\
u^3&\longmapsto&0&\longmapsto&0\\
u^4&\longmapsto&2\beta&\longmapsto&2u^4
\end{array}$$ {.primary}
Here $\eta\in\pi_1\mathrm{KO}$ is the Hopf element, and $\alpha=r(u^2)$ and the real Bott class $\beta$ generate the infinite cyclic groups $\pi_4\mathrm{KO}$ and $\pi_8\mathrm{KO}$, respectively.

## Details

### Homotopy orbits {.paragraph}

Conjugation sends $u$ to $-u$. The classes of $u$ and $u^3$ both have order two in the coinvariants, but $j(u)$ has order two and $j(u^3)=0$.

### Homotopy fixed points {.paragraph}

Both $u^2$ and $u^4$ are invariant. Only even multiples of $u^2$ lift to homotopy fixed points, whereas $u^4$ itself lifts to $\beta$.

### Explanation {.explanation}

The norm is an equivalence by [Tate vanishing for conjugation](#reference/chromatic-tate-fixed-points?at=ku-tate-actions). The composite $\mathrm{Nm}\,j$ is the trace of $\mathrm{KU}$ over $\mathrm{KO}$. On a complex vector bundle it takes the underlying real bundle. Complexifying again gives the sum of the bundle and its conjugate.

## Sources

- [Rognes · Galois extensions of structured ring spectra (2008)](https://arxiv.org/pdf/math/0502183#page=23) — Proposition 5.3.1 for homotopy fixed points and restriction, Definition 6.4.1 and Example 6.4.4 (pp. 44–45) for the trace and realification.
- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/pdf/1401.2581#page=14) — §§5–7, in particular Proposition 6.1.
- [Rognes · Topological K-theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf#page=12) — Lemma 4.5 and Remark 4.6 for the coefficient maps.
