---
kind: Homotopy groups
objects: [kn, en]
names:
  - name: 'T(n) localization of Morava K and E theories'
    heading: 'Example. $K(n)$ and $E_n$'
  - T(n) vanishing
  - T(n) acyclic rings
---

# A vanishing criterion for ring spectra

## Result

For a unital ring spectrum $R$, $K(n)$-homology still detects whether $L_{T(n)}R$ vanishes. For $n\ge1$ we have
$$L_{T(n)}R\simeq0\quad\Longleftrightarrow\quad K(n)_*R=0.$$ {.primary}
This criterion tests vanishing only. It does not identify the two localizations of $R$.

## Details

### Example. $K(n)$ and $E_n$

Let $K(0)=\mathbb Q$ and let $E_n$ be Morava $E$-theory of height $n\ge1$. Using the [calculation of $K(m)$-homology](#reference/kn-localization?at=chromatic-vanishing), we obtain, for $m\ge1$,
$$\begin{aligned}
L_{T(m)}K(n)&\simeq\begin{cases}
K(n)&m=n,\\
0&m\ne n,
\end{cases}\\
L_{T(m)}E_n&\not\simeq0\quad\Longleftrightarrow\quad m\le n.
\end{aligned}$$
For $m=n$, both $K(n)$ and $E_n$ are already $K(n)$-local, hence $T(n)$-local. For $1\le m<n$, we can compute $L_{T(m)}E_n$ using the [$\mathrm{MU}$-module formula](#reference/kn-localization?at=en-change-height).

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Proposition 3.2, the discussion following Theorem 3.3, Theorem 3.5, and Proposition 3.6(3).
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemmas 2.2 and 2.3 for connective covers, completion, and vanishing, and the proof of Corollary 4.21 for $\mathrm{tmf}$ and $E(n)$-local spectra.
