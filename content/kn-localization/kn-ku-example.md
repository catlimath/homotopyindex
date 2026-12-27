---
kind: Homotopy groups
objects: [ku-connective, ku-periodic, kn]
related: [ku-localizations, adams-summand-bott]
names:
  - K(1) loc of ku
  - K(1) localization of ku
  - L_K(1) ku
  - K(1) localization of connective complex K theory
---

# Example. $\mathrm{ku}$

## Result

Let $u\in\pi_2\mathrm{ku}$ be the Bott class such that $\mathrm{ku}_*\cong\mathbb Z[u]$. The localization map $\mathrm{ku}\to L_{K(1)}\mathrm{ku}\simeq\mathrm{KU}^\wedge_p$ induces
$$\begin{aligned}
\pi_*\mathrm{ku}&\longrightarrow\pi_*L_{K(1)}\mathrm{ku}\\
\mathbb Z[u]&\longrightarrow\mathbb Z_p[u^{\pm1}]\\
u&\longmapsto u.
\end{aligned}$$

## Details

### Explanation {.explanation}

The usual complex orientation $\mathrm{MU}_*\to\mathrm{ku}_*$ gives the multiplicative formal group law $x+_{\mathrm{ku}}y=x+y-uxy$ on $\mathrm{ku}$. This complex orientation sends the reduction of $v_1$ modulo $p$ to the coefficient of $x^p$ in $[p]_{\mathrm{ku}}(x)\bmod p$, which is $u^{p-1}$, because
$$[p]_{\mathrm{ku}}(x)=\frac{1-(1-ux)^p}{u}\equiv u^{p-1}x^p\pmod p.$$
In particular, the image of $v_1$ in $\mathbb Z_{(p)}[u]$ is a unit multiple of $u^{p-1}$.
Thus inverting $v_1$ under $\mathrm{ku}$’s $\mathrm{MU}$-module structure is equivalent to inverting $u$, and in fact
$$L_{K(1)}\mathrm{ku}\simeq\bigl(\mathrm{ku}_{(p)}[u^{-1}]\bigr)^\wedge_p\simeq\mathrm{KU}^\wedge_p.$$

## Sources

- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for $K(1)$-localization and $p$-completed complex $K$-theory.
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemma 2.2(ii), (iv), and (viii) for connective covers.
- [Sagave · Logarithmic structures on topological K-theory spectra](https://arxiv.org/html/1204.0699) — §4.12 for the inclusion of the connective Adams summand at odd primes, with the generator normalized to map to $u^{p-1}$.
- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — Definition 1.11, Theorem 1.14, and the proof of Theorem 7.6, pp. 29–30, including the identification of $\mathrm{BP}\langle1\rangle$ with $\mathrm{ku}_{(2)}$ at $p=2$.
