---
kind: Homotopy groups
objects: [kn, en]
related: [en-change-height, telescopic-localization]
names:
  - K(n) detection
  - Detection and vanishing
  - K(m) homology of K(n)
  - K(m) homology of E_n
  - K(n) acyclic spectra
  - K(n) localization of HA
  - K(n) localization of Eilenberg MacLane spectra
  - K(n) localization of K(m)
---

# Detecting height $n$ data

## Result

Let $n\ge1$ and write $K(0)=\mathbb Q$. Both $K(n)$ and $E_n$ are $K(n)$-local, but only $E_n$ has nonzero $K(m)$-homology for $0\le m<n$.

For Morava $K$-theory, $K(m)_*K(n)\ne0$ if and only if $m=n$. In fact,
$$L_{K(m)}K(n)\simeq\begin{cases}
K(n)&m=n,\\
0&m\ne n.
\end{cases}$$ {.primary}

For Morava $E$-theory, we have
$$\begin{aligned}
K(m)_*E_n&\ne 0 &&(0\le m\le n),\\
K(m)_*E_n&=0 &&(m>n).
\end{aligned}$$ {.computation}

For $1\le m<n$, $K(m)$-localizing $E_n$ inverts the deformation parameter $u_m$ (see [Morava $E$-theory](#reference/kn-localization?at=en-change-height)).

## Details

### Explanation {.explanation}

Distinct Morava $K$-theories have trivial smash product, and $K(n)$ is local with respect to itself. On the other hand, $E_n$ has the Bousfield class of $K(0)\oplus\cdots\oplus K(n)$. Smashing this sum with $K(m)$ leaves a nonzero summand precisely for $0\le m\le n$.

### Comparison with spaces {.continuation}

If $X$ is bounded above, then $L_{K(n)}X\simeq0$ for $n\ge1$. This applies in particular to the Eilenberg–MacLane spectrum of an abelian group $A$, whereas the [reduced $K(n)$-homology of the space $K(A,q)$](#reference/morava-k-eilenberg-maclane) can be nonzero.

## Sources

- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemmas 2.2 and 2.3 for vanishing and bounded spectra. The calculation for $K(n)$ uses the orthogonality of distinct Morava K-theories.
- [Hovey–Strickland · Morava K-theories and localisation](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf) — Proposition 5.3 and its proof for the Bousfield classes.
- [Devalapurkar · Chromatic homotopy theory (2018)](https://sanathdevalapurkar.github.io/files/iap-2018.pdf#page=4) — §1.3 on $K(n)$.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.4.7 and proof of Proposition 5.4.9(a). Morava $E$-theory is finite free of positive rank over completed Johnson–Wilson theory, so the two have the same Bousfield class.
