---
kind: Maps
objects: [sphere, ko-periodic]
related: [spectrum-completion, ku-ko-coefficients]
names:
  - Rationalization of a spectrum
  - p-localization of spectra
  - name: KO at odd primes
    heading: Example. $\mathrm{KO}$ at odd primes
---

# $p$-localization and rationalization

## Result

Let $X$ be a spectrum and $p$ a prime. For $x\in\pi_q X$, the localization maps send $x$ to $x\otimes 1$ under the identifications
$$\begin{aligned}
\pi_q(X_{(p)})&\cong\pi_q X\otimes_{\mathbb Z}\mathbb Z_{(p)},\\
\pi_q(X_{\mathbb Q})&\cong\pi_q X\otimes_{\mathbb Z}\mathbb Q.
\end{aligned}$$ {.primary}

If $x$ has order $p^am$ with $p\nmid m$, its $p$-local image has order $p^a$ and its rational image is zero.

## Details

### Example. $\mathrm{KO}$ at odd primes

Let $p$ be odd. In the [integral presentation](#reference/periodic-topological-k-theory?at=ku-ko-coefficients), $|\eta|=1$, $|\alpha|=4$, and $|\beta|=8$. Localization induces
$$\begin{aligned}
\pi_*\mathrm{KO}&\longrightarrow\pi_*\mathrm{KO}_{(p)}\\
\frac{\mathbb Z[\eta,\alpha,\beta^{\pm1}]}{(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta)}
&\longrightarrow\mathbb Z_{(p)}[\alpha^{\pm1}]\\
\eta&\longmapsto0,\\
\alpha&\longmapsto\alpha,\\
\beta&\longmapsto\alpha^2/4.
\end{aligned}$$
Thus $\mathrm{KO}_{(p)}$ has period four.

## Sources

- [Strickland · Arithmetic localisation and completion of spectra (preprint, 2024)](https://arxiv.org/pdf/2412.09361) — Proposition 4.6(a) and Corollary 4.7, applied first to the set of primes other than $p$ and then to all primes.
- [Grady–Sati · Differential KO-theory: Constructions, computations, and applications](https://arxiv.org/html/1809.07059v4) — Equation (2.1) for the integral presentation.
