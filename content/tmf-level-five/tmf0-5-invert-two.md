---
kind: Homotopy groups
objects:
  - tmf0-5-periodic
  - tmf1-5-periodic
aliases:
  - TMF0(5) coefficients with 2 inverted
  - Gamma0(5) invariant forms
  - b_2 b_4 Gamma0(5)
  - b2 b4 Gamma0(5)
  - f_2 f_4 Gamma0(5)
  - TMF0(5) restriction to TMF1(5)
  - The coefficient ring of $\mathrm{TMF}_0(5)[1/2]$ and its restriction to $\mathrm{TMF}_1(5)[1/2]$
related:
  - tmf1-5-periodic-coefficients
  - tmf0-5-fricke
names:
  - coefficients of TMF_0(5) away from 2
  - restriction from level Gamma0(5) to Gamma1(5) with 2 inverted
index:
  - diamond operator
  - invariant ring
  - modular discriminant
crossReferenceTitle: TMF with level $\Gamma_1(5)$ or $\Gamma_0(5)$ structure · Homotopy groups of $\mathrm{TMF}_0(5)$ by stem
title: Homotopy groups of $\mathrm{TMF}_0(5)$ by stem
---

# Homotopy groups of $\mathrm{TMF}_0(5)$ by stem

## Result

Let $I_r$ be the [image of restriction](#reference/tmf-level-five?at=tmf0-5-isogenies) in stem $r$, so $I_r=0$ if $4\nmid r$. Let $P$ be the unit in stem $32$ restricting to $\delta^4$. Writing $n=32m+r$ with $0\le r<32$, we have an additive decomposition
$$
\pi_n\mathrm{TMF}_0(5)
 \cong P^m\bigl(I_r\oplus L_r\oplus F_r\bigr).
$$ {.primary}
Within one period, the kernel of restriction is the sum of two torsion groups, an infinite family $L_r$ described below and a finite cyclic group $F_r$ given in the table. Each is zero in the stems omitted from its description.

In the [point coordinates](#reference/tmf-level-five?at=tmf1-5-periodic-coefficients), $\delta=x^2y^2$ and $\tilde j=b_4/\delta=x/y-y/x$. The families in filtrations one and two have coefficients in $\bar S=\mathbb F_2[\tilde j,(\tilde j-1)^{-1}]$, with one exception in stem nine. Explicitly,
$$
\begin{aligned}
L_{8k+1}
 &=\begin{cases}
 \tilde j\bar S& k=1,\\
 \bar S& k=0,2,3,
 \end{cases}\\
L_{8k+2}&=\bar S\qquad (0\le k\le3).
\end{aligned}
$$
In the $C_4$ homotopy fixed point spectral sequence, $f\in L_r$ labels the detector $f\delta^k\eta$ in stem $8k+1$ or $f\delta^k\eta^2$ in stem $8k+2$. The decomposition involves choices of additive lifts of $I_r$ and of these two families.

In stem nine the constant term of $f\in\bar S$ means $f(0)$, evaluation at $\tilde j=0$. Any lift of the detector $\delta\eta$ has order four and generates $F_9$. The coefficients $f-f(0)$ give $L_9=\tilde j\bar S$.

## Table

Each row gives the order and a generator of $F_r$. Brackets denote a choice of class with the indicated spectral sequence detector. Sphere classes denote their images under the unit. The class $\alpha$ in stem one is detected by $\delta^{-1}\nu\xi$.

Data: [tmf0-5-invert-two.csv](tmf0-5-invert-two.csv)

## Details

### Reading the detectors {.paragraph}

In the homotopy fixed point spectral sequence
$$
H^s(C_4,\pi_t\mathrm{TMF}_1(5))
 \Longrightarrow\pi_{t-s}\mathrm{TMF}_0(5),
$$
choose a generator $\beta$ of $H^2(C_4,\mathbb Z[1/5])$ and set $\xi=\delta\beta$. Write $\partial$ for the Bockstein associated to multiplication by $2$ and $v$ for the reduction of $x+y$ modulo $2$. Then
$$
\begin{aligned}
\eta&=\partial(v),&\nu&=\partial(xy),\\
\gamma&=\partial(v^3+xyv),&|\xi|&=(6,2).
\end{aligned}
$$
We give bidegrees in the order (stem, filtration), so $\eta,\nu,\gamma$ lie in filtration one in stems $1,3,5$ respectively. Although $\delta$ supports a differential, the products $\delta\eta$, $\delta\nu^2$, and $\delta\xi^2$ survive. The last two detect $\kappa$ in stem $14$ and $\bar\kappa$ in stem $20$, respectively. The double $2\nu$ is detected in filtration three by $\delta^{-1}\gamma\xi$.

### Explanation {.explanation}

In Behrens and Ormsby’s calculation, the families $\delta^k\eta$ and $\delta^k\eta^2$ each have coefficients in $\bar S$ on the $E_4$-page and survive to $E_\infty$. To recover the orders of the corresponding homotopy classes we use the extensions with higher filtrations in Figures 8–9. In particular,
$$
\begin{aligned}
2\nu&=[\delta^{-1}\gamma\xi],\\
2[\delta\eta]&=\nu^3=\eta\epsilon,\\
2[\nu\delta^2]&=[\delta\gamma\xi].
\end{aligned}
$$
In stem nine, $\tilde j$ annihilates $\nu^3$, so the multiples of $\tilde j$ in $\bar S$ give a summand of exponent two. The constant term gives the cyclic summand of order four since $2[\delta\eta]=\nu^3$. In stem $20$, $\bar\kappa$ already has a detector of order four, namely $\delta\xi^2$.

Finally, $I_r$ is free over $\mathbb Z[1/5]$ since it is a submodule of the free module of invariant forms in degree $r$. Thus the extension of $I_r$ by the torsion splits additively.

### Example. Stems eight and nine

With $S=\mathbb Z[1/5][\tilde j,(\tilde j-11)^{-1}]$, the formulas for $I_8$ and $L_9$ and the two corresponding rows of the table give
$$
\begin{aligned}
\pi_8\mathrm{TMF}_0(5)
 &\cong\delta(4,\tilde j-2)S
 \oplus\mathbb F_2\{\epsilon\},\\
\pi_9\mathrm{TMF}_0(5)
 &\cong \tilde j\bar S\oplus\mathbb Z/4 .
\end{aligned}
$$
Here $\epsilon$ generates the kernel of restriction in stem eight, and $\eta\epsilon$ is twice the generator of the cyclic summand in stem nine.

## Sources

- [Behrens and Ormsby · On the homotopy of $Q(3)$ and $Q(5)$ at the prime 2 (2016)](https://msp.org/agt/2016/16-5/agt-v16-n5-p01-s.pdf#page=43) — Theorem 2.3.12 and Figures 8–9, with Lemmas 2.3.3 and 2.3.7 for $\bar\kappa$ and $\kappa$, the proof of Proposition 2.3.1 for $2\nu$, and Lemma 2.3.11 and Remarks 2.3.13–14 for products. See also the proof of Proposition 2.1.7 for the Bocksteins and Corollary 2.3.2 for the filtration-one and filtration-two families.
