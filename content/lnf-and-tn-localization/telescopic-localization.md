---
kind: Homotopy groups
objects: [kn, mu, ku-connective, sphere]
related: [finite-localization, ku-localizations, chromatic-vanishing]
names:
  - L_T(n)
  - Telescopic localization
  - T(n) localization of MU modules
---

# When $T(n)$- and $K(n)$-localization agree

## Result

The comparison
$$L_{T(n)}X\longrightarrow L_{K(n)}X$$
is an equivalence for every spectrum $X$ at height one. At heights $n\ge2$, where [the telescope conjecture](#reference/lnf-and-tn-localization?at=telescope-failure) fails, it is still an equivalence whenever $X$ is $L_n$-local or a $p$-local $\mathrm{MU}$-module.

In particular, for a [$p$-local $\mathrm{MU}$-module](#reference/kn-localization?at=bp-module-localization) $M$ and $I_n=(p,v_1,\ldots,v_{n-1})$, we have
$$L_{T(n)}M\simeq L_{K(n)}M\simeq\bigl(M[v_n^{-1}]\bigr)^\wedge_{I_n}.$$ {.primary}
For a regularity hypothesis under which this formula also holds on homotopy groups, see [When completion can be computed on coefficients](#reference/kn-localization?at=flat-en-localization).

## Details

### Explanation {.explanation}

For $L_n$-local $X$, the [chromatic fracture square](#reference/ln-localization?at=chromatic-fracture) identifies the fiber of $X\to L_{K(n)}X$ with the fiber of $L_{n-1}X\to L_{n-1}L_{K(n)}X$. This fiber is $L_{n-1}$-local, hence $T(n)$-acyclic. The target $L_{K(n)}X$ is already $T(n)$-local.

For $M$ as above, the map $M\to L_n^fM\simeq L_nM$ is both a $T(n)$-equivalence and a $K(n)$-equivalence. We can therefore apply the preceding calculation to $L_nM$.

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Proposition 3.2, the discussion following Theorem 3.3, Theorem 3.5, and Proposition 3.6(3).
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemmas 2.2 and 2.3 for connective covers, completion, and vanishing, and the proof of Corollary 4.21 for $\mathrm{tmf}$ and $E(n)$-local spectra.
- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Proposition 3.7 for inversion and completion.
