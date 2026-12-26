---
kind: Homotopy groups
objects: [ku-connective, ku-periodic, kn, tmf-connective, tmf-periodic]
names:
  - Connective covers and completion
  - name: T(2) localization of tmf
    heading: Example. $\mathrm{tmf}$ and $\mathrm{TMF}$
  - name: T(1) localization of ku
    heading: Example. The Bott class in $\mathrm{ku}$ and $\mathrm{KU}$
---

# Connective covers and $p$-completion

## Result

For $n\ge1$, we can replace a spectrum $X$ by any connective cover or by its $p$-completion when computing $L_{T(n)}X$. For every $k\in\mathbb Z$ the canonical maps induce equivalences
$$L_{T(n)}(\tau_{\ge k}X)\xrightarrow{\sim}L_{T(n)}X
\xrightarrow{\sim}L_{T(n)}(X^\wedge_p).$$ {.primary}
In particular, if $X$ is bounded above, then $\tau_{\ge k}X\simeq0$ for $k$ sufficiently large, so $L_{T(n)}X\simeq0$. This applies to every Eilenberg–MacLane spectrum $A$.

## Details

### Example. The Bott class in $\mathrm{ku}$ and $\mathrm{KU}$

Since $\mathrm{ku}$ is the connective cover of $\mathrm{KU}$, we have $L_{T(1)}\mathrm{ku}\simeq L_{T(1)}\mathrm{KU}\simeq\mathrm{KU}^\wedge_p$. The localization map on homotopy groups is given in terms of the Bott class $u\in\pi_2\mathrm{ku}$ by
$$\begin{aligned}
\pi_*\mathrm{ku}&\longrightarrow\pi_*L_{T(1)}\mathrm{ku}\\
\mathbb Z[u]&\longrightarrow\mathbb Z_p[u^{\pm1}]\\
u&\longmapsto u.
\end{aligned}$$
In degree $-2$, the map $\mathrm{ku}\to\mathrm{KU}$ induces
$$\begin{aligned}
\pi_{-2}L_1^f\mathrm{ku}&\longrightarrow\pi_{-2}L_1^f\mathrm{KU}\\
0&\longrightarrow\mathbb Z_{(p)}\{u^{-1}\},\\[6pt]
\pi_{-2}L_{T(1)}\mathrm{ku}&\xrightarrow{\sim}\pi_{-2}L_{T(1)}\mathrm{KU}\\
\mathbb Z_p\{u^{-1}\}&\xrightarrow{\sim}\mathbb Z_p\{u^{-1}\}.
\end{aligned}$$
The distinction comes from the rational summand $T(0)$ in the definition of $L_1^f$ (see the [calculation of $L_1\mathrm{ku}$](#reference/ln-localization?at=ku-localizations)).

### Example. $\mathrm{tmf}$ and $\mathrm{TMF}$

For connective $\mathrm{tmf}$ and periodic $\mathrm{TMF}$, we have
$$L_{T(n)}\mathrm{tmf}\simeq
\begin{cases}
L_{T(2)}\mathrm{TMF}\simeq L_{K(2)}\mathrm{TMF}&n=2,\\
0&n\ge3.
\end{cases}$$

### The maps $\mathrm{tmf}\to\mathrm{Tmf}\to\mathrm{TMF}$ {.explanation}

In the composite
$$\mathrm{tmf}\longrightarrow\mathrm{Tmf}\longrightarrow\mathrm{TMF},$$
the first map is a connective cover. The second is a $K(2)$-equivalence since the smooth locus $\Delta\ne0$ contains every generalized elliptic curve of height two. As $\mathrm{Tmf}_{(p)}$ and $\mathrm{TMF}_{(p)}$ are both $L_2$-local, the second map is also a [$T(2)$-equivalence](#reference/lnf-and-tn-localization?at=telescopic-localization). The vanishing for $n\ge3$ follows since $\mathrm{Tmf}_{(p)}$ is $L_2$-local.

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Proposition 3.2, the discussion following Theorem 3.3, Theorem 3.5, and Proposition 3.6(3).
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemmas 2.2 and 2.3 for connective covers, completion, and vanishing, and the proof of Corollary 4.21 for $\mathrm{tmf}$ and $E(n)$-local spectra.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for $L_{K(1)}\mathrm{KU}$.
