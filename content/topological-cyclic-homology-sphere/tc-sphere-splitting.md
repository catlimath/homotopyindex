---
title: The summands of $\mathrm{TC}(\mathbb{S})_p^\wedge$ and the projection to the $p$-complete sphere
group: Algebraic K-theory and the cyclotomic trace
keywords: topological cyclic homology TC sphere CP minus one spectrum cyclotomic trace Bökstedt Hsiang Madsen
objects:
  - sphere
  - tc-sphere
alsoIn:
  - maps
legacy: proposal
names:
  - CP infinity minus one in TC of the sphere
  - p-complete TC(S) Thom summand
  - splitting of TC of the sphere
  - bottom homotopy group of TC of the sphere
  - π_-1 TC(S) after p-completion
  - Bottom homotopy group and sphere projection of p-completed TC(S)
index:
  - term: Bökstedt–Hsiang–Madsen splitting
    principal: true
  - Thom spectrum
aliases:
  - $\mathrm{TC}(\mathbb S)_p^\wedge\simeq\mathbb S_p^\wedge\vee(\Sigma\mathbb{CP}^{\infty}_{-1})_p^\wedge$ · Sphere and Thom summands
  - TC sphere negative degree
  - pi minus one TC sphere
kind: Homotopy groups
crossReferenceTitle: The summands of $\mathrm{TC}(\mathbb{S})_p^\wedge$ and the projection to the $p$-complete sphere
---

# The splitting and the circle transfer

## Result

For every prime $p$ there is an equivalence of spectra

$$
\mathrm{TC}(\mathbb S)_p^\wedge
\simeq \mathbb S_p^\wedge
\oplus \Sigma(\mathbb{CP}^\infty_{-1})_p^\wedge.
$$ {.primary}

The inclusion of the first summand is the unit, and the projection onto it is the canonical map
$\mathrm{TC}(\mathbb S)_p^\wedge\to\mathrm{THH}(\mathbb S)_p^\wedge\simeq\mathbb S_p^\wedge$. The fiber of this projection is also the cofiber of the unit. The splitting is canonical before we identify the fiber with a Thom spectrum.

Here $\mathbb{CP}^\infty_{-1}$ denotes the Thom spectrum of $-\gamma$, where $\gamma$ is the tautological complex line on $\mathbb{CP}^\infty$. Its suspension is the fiber of the circle transfer for the universal circle bundle,

$$
\Sigma\mathbb{CP}^\infty_{-1}
\longrightarrow \Sigma\Sigma^\infty_+\mathbb{CP}^\infty
\xrightarrow{\ \mathrm{tr}_{S^1}\ } \mathbb S.
$$

Since $\Sigma\mathbb{CP}^\infty_{-1}$ has cells in degrees $-1,1,3,\ldots$, we have $\pi_{-1}\mathrm{TC}(\mathbb S)_p^\wedge\cong\mathbb Z_p$ and all lower homotopy groups vanish.

## Details

### Explanation {.explanation}

For $\mathrm{THH}(\mathbb S)\simeq\mathbb S$ the Frobenius lift comes from iterating loops in a point, so its underlying map is the identity. After $p$-completion the pullback formula of Nikolaus and Scholze therefore takes the form

$$
\mathrm{TC}(\mathbb S)
\simeq \mathbb S
\times_{\mathbb S}
\Sigma\Sigma^\infty_+\mathbb{CP}^\infty,
$$

where we have suppressed the completions. The map on the left is $1-\mathrm{id}=0$ and the map on the right is the circle transfer, so the pullback splits as the sum of the left copy of $\mathbb S$ and the fiber of the transfer. By equivariant collapse for the unit circle in $\mathbb C$, this fiber is the Thom spectrum of $1-\gamma$, where $1$ denotes a trivial real line.

### The extra sphere at odd primes {.paragraph}

The circle transfer restricts to the stable Hopf map $\eta$ on the summand $\Sigma\mathbb S$ coming from the basepoint of $\mathbb{CP}^\infty$. Write $t$ for the restriction to the other summand $\Sigma\Sigma^\infty\mathbb{CP}^\infty$. At odd primes $\eta$ vanishes after completion, so the basepoint contributes a suspended sphere to the fiber,

$$
\Sigma(\mathbb{CP}^\infty_{-1})_p^\wedge
\simeq \Sigma\mathbb S_p^\wedge
\oplus \operatorname{fib}(t)_p^\wedge.
$$

Rognes writes $\Sigma\overline{\mathbb{CP}}{}^\infty_{-1}$ for the fiber of the restricted transfer at these primes.

### Example. Lifting the basepoint at $p=2$

On $\pi_1$ the completed transfer sends $1\in\mathbb Z_2$ to $\eta\in\mathbb Z/2$, so precisely the even multiples of the basepoint inclusion lift to the fiber.

## Sources

- [Bökstedt, Hsiang, and Madsen · The cyclotomic trace and algebraic K-theory of spaces (1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/bokstedt-hsiang-madsen.pdf) — Lemma 5.15, Definition 5.16, and Theorem 5.17, applied to a point.
- [Nikolaus and Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799) — Corollary IV.3.3, Proposition IV.3.4, and Theorem IV.3.6.
- [Blumberg and Mandell · The homotopy groups of the algebraic K-theory of the sphere spectrum (2019)](https://msp.org/gt/2019/23-1/gt-v23-n1-p03-s.pdf) — pp. 107–108, (2.1)–(2.2), for the unit and retraction.
- [Bergsaker and Rognes · Homology operations in the topological cyclic homology of a point (2010)](https://msp.org/gt/2010/14-2/gt-v14-n2-p03-p.pdf) — Lemma 1.1 and its proof, pp. 759–760.
- [Rognes · The smooth Whitehead spectrum of a point at odd regular primes (2003)](https://msp.org/gt/2003/7-1/gt-v7-n1-p04-p.pdf) — pp. 165–166, (3.5), for the restriction to the two summands.
