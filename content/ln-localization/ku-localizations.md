---
kind: Homotopy groups
crossReferenceTitle: '$L_1$ and $L_{K(1)}$ of $\mathrm{ku}$ and $\mathrm{KU}$'
objects: [ku-connective, ku-periodic, kn, johnson-wilson]
related: [spectrum-completion, ko-connective-coefficients, ku-ko-coefficients, height-localization]
names:
  - L_1 ku
  - L_1 KU
  - L1 ku
  - L1 KU
  - L1ku
  - L1KU
  - K(1) localization of ku and KU
  - Chromatic fracture square for ku
  - Inverse Bott class
---

# Example. $L_1\mathrm{ku}$

## Result

Let $u\in\pi_2\mathrm{ku}$ be the Bott class. The [chromatic fracture square](#reference/ln-localization?at=chromatic-fracture) for $\mathrm{ku}$ at height one is given by
$$\begin{array}{ccc}
L_1\mathrm{ku}&\longrightarrow&\mathrm{KU}^\wedge_p\\[3pt]
\big\downarrow&&\big\downarrow\\[3pt]
\mathrm{ku}_{\mathbb Q}&\longrightarrow&(\mathrm{KU}^\wedge_p)_{\mathbb Q}
\end{array}
\allowbreak{\quad\text{and on }\pi_{-2}\text{ by}\quad}\allowbreak
\begin{array}{ccc}
0&\longrightarrow&\mathbb Z_p\{u^{-1}\}\\[3pt]
\big\downarrow&&\big\downarrow\\[3pt]
0&\longrightarrow&\mathbb Q_p\{u^{-1}\}.
\end{array}$$

In degrees $-2$ and $-3$, the long exact sequence associated to this pullback gives
$$0\longrightarrow\mathbb Z_p\{u^{-1}\}
\longrightarrow\mathbb Q_p\{u^{-1}\}
\xrightarrow{\partial}\pi_{-3}L_1\mathrm{ku}
\longrightarrow0.$$
For instance, $\partial(p^{-1}u^{-1})$ has order $p$ in $\pi_{-3}L_1\mathrm{ku}$.

More generally, we have
$$\pi_qL_1\mathrm{ku}\cong
\begin{cases}
\mathbb Z_{(p)}\{u^j\}&q=2j,\quad j\ge0,\\[3pt]
\mathbb Q_p/\mathbb Z_p&q=2j-1,\quad j<0,\\[3pt]
0&\text{otherwise}.
\end{cases}$$

For periodic complex $K$-theory, we have
$$\pi_*L_1\mathrm{KU}\cong\mathbb Z_{(p)}[u^{\pm1}].$$

## Details

### Explanation {.explanation}

The connective cover $\mathrm{ku}\to\mathrm{KU}$ induces an equivalence on [$K(1)$-localizations](#reference/kn-localization?at=kn-ku-example), both of which are $\mathrm{KU}^\wedge_p$. The chromatic fracture square identifies $L_1\mathrm{ku}$ with the fiber of the difference map
$$\begin{aligned}
\mathrm{ku}_{\mathbb Q}\oplus\mathrm{KU}^\wedge_p
&\longrightarrow(\mathrm{KU}^\wedge_p)_{\mathbb Q}\\
\mathbb Q[u]\oplus\mathbb Z_p[u^{\pm1}]
&\longrightarrow\mathbb Q_p[u^{\pm1}]\\
(f,g)&\longmapsto f-g,
\end{aligned}$$
where the second map is the induced map on homotopy groups.

In nonnegative even degrees this map is surjective with kernel $\mathbb Z_{(p)}$, since $\mathbb Q+\mathbb Z_p=\mathbb Q_p$ and $\mathbb Q\cap\mathbb Z_p=\mathbb Z_{(p)}$. In negative even degrees, its cokernel is $\mathbb Q_p/\mathbb Z_p$, which contributes to the homotopy of the fiber one degree lower.

Replacing $\mathrm{ku}$ by $\mathrm{KU}$ replaces $\mathbb Q[u]$ by $\mathbb Q[u^{\pm1}]$, so the kernel calculation applies in all even degrees.

## Sources

- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for $K(1)$-localization and $p$-completed complex $K$-theory.
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemma 2.2(ii), (iv), and (viii) for connective covers.
- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — §3.1. The graded groups of $L_1\mathrm{ku}$ and $L_1\mathrm{KU}$ follow from the fracture square as above.
