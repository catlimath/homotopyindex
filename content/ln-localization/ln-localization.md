---
kind: Homotopy groups
objects: [kn, en, johnson-wilson, sphere]
related: [chromatic-vanishing, chromatic-fracture, ln-cech, finite-localization]
names:
  - L_n
  - Ln
  - L_E(n)
  - E(n)-localization
  - Smashing localization at E(n)
  - E(n) localization of spectra
  - Chromatic tower
  - Chromatic convergence
  - K(m) homology of L_n X
  - L_m L_n
---

# Detecting heights $0$ through $n$

## Result

For a spectrum $X$, the map $X\to L_nX$ induces an isomorphism on $K(m)$-homology through height $n$. Above height $n$, the $K(m)$-homology of $L_nX$ vanishes.
$$K(m)_*(L_nX)\cong
\begin{cases}
K(m)_*(X)&0\le m\le n,\\
0&m>n.
\end{cases}$$ {.primary}

By the Hopkins–Ravenel smash product theorem, $L_n$-localization is smashing. Hence the functors $L_m$ and $L_n$ commute. Explicitly,
$$L_nX\simeq L_n\mathbb S\otimes X,\qquad L_mL_nX\simeq L_{\min(m,n)}X.$$

The maps $L_nX\to L_{n-1}X$ form the **chromatic tower**
$$X\longrightarrow\cdots\longrightarrow L_2X\longrightarrow L_1X\longrightarrow L_0X\simeq X_{\mathbb Q}.$$
If $X$ is a finite $p$-local spectrum, the chromatic convergence theorem of Hopkins and Ravenel gives
$$X\xrightarrow{\ \sim\ }\lim_n L_nX.$$
For a [bounded above spectrum](#reference/kn-localization?at=chromatic-vanishing) $X$, on the other hand, every term of the tower is $X_{\mathbb Q}$. For instance, $L_n\mathbb F_p\simeq0$ for all $n$.

## Details

### Explanation {.explanation}

For $m\le n$ the assertion follows from the definition of $L_n$. For $m>n$, $L_nK(m)\simeq0$ since $K(i)\otimes K(m)\simeq0$ for $0\le i\le n$. Since $L_n$ is smashing, $K(m)\otimes L_nX\simeq L_nK(m)\otimes X\simeq0$.

If $m\le n$, the map $X\to L_nX$ is an $L_m$-equivalence. Since both localizations are smashing, they commute.

## Sources

- [Devalapurkar · Chromatic homotopy theory (2018)](https://sanathdevalapurkar.github.io/files/iap-2018.pdf#page=4) — §1.3 on $E(n)$ and Theorem 1.4 for chromatic convergence.
- [Hovey–Strickland · Morava K-theories and localisation](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf) — Theorem 5.1 and Proposition 5.3 for smashing and the Bousfield classes of $E(n)$ and its completion.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — proof of Proposition 5.4.9(a) for the finite free extension to $E_n$.
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemma 2.2 for bounded above spectra.
