---
kind: Coefficients
objects:
  - ko-connective
  - ku-connective
  - hz
aliases:
  - ko_*
  - pi_* ko
  - coefficients of ko
  - homotopy groups of ko
  - bo coefficients
  - ko Bott multiplication
  - The coefficients of $\mathrm{ko}$
  - ko coefficients and the real Bott class
  - The coefficients of $\mathrm{ku}$
  - ku coefficients and the Bott cofiber sequence
  - ku_*
  - pi_* ku
  - coefficients of ku
  - homotopy groups of ku
  - bu coefficients
  - ku/u
  - ku Bott cofiber
  - ku Postnikov sections
related:
  - ku-ko-coefficients
  - moore-topological-k-homology
names:
  - ko connective cover of KO
  - Bott inversion of ko
  - pi_* ko
  - connective real K theory
  - homotopy groups of ko
  - ko
  - Postnikov sections of ko as cofibers of real Bott powers
  - ku connective cover of KU
  - Bott inversion of ku
  - homotopy groups of ku
  - pi_* ku
  - connective complex K theory
  - ku
  - Postnikov sections of ku as cofibers of complex Bott powers
  - name: ku to KU
    heading: Passage to periodic $K$-theory
  - name: ko to KO
    heading: Passage to periodic $K$-theory
index:
  - stable Hopf map
  - complexification
  - Postnikov tower
  - connective cover
  - Bott element
crossReferenceTitle: Connective real and complex $K$-theory · $\mathrm{ko}$ and $\mathrm{ku}$ · Coefficient rings
title: Coefficient rings of $ko$ and $ku$
---

# Coefficient rings of $ko$ and $ku$

## Result

With the grading $E_n=\pi_n E=E^{-n}(*)$, the integral coefficient rings are

$$
\begin{aligned}
\mathrm{ku}_* &\cong \mathbb Z[u],\\
\mathrm{ko}_* &\cong
\mathbb Z[\eta,\alpha,\beta]/(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta).
\end{aligned}
$$ {.primary}

For the complex Bott class we take $u=[L]-1\in\mathrm{ku}_2$, where $L$ is the tautological line on $\mathbb{CP}^1$. We choose the signs of $\alpha\in\mathrm{ko}_4$ and the real Bott class $\beta\in\mathrm{ko}_8$ so that under [complexification](#reference/connective-topological-k-theory?at=connective-wood-sequence) we have $c(\alpha)=2u^2$ and $c(\beta)=u^4$. The class $\eta\in\mathrm{ko}_1$ is the image of the stable Hopf map under the unit.

## Details

### Homotopy groups {.paragraph}

Both spectra have trivial homotopy groups in negative degrees. For $k\geq0$ we have $\mathrm{ku}_{2k}=\mathbb Z\{u^k\}$ and $\mathrm{ku}_{2k+1}=0$. In real $K$-theory, writing the degree as $8k+j$ with $k\geq0$ and $0\leq j<8$, we have

$$
\mathrm{ko}_{8k+j}=
\begin{cases}
\mathbb Z\{\beta^k\} & j=0,\\
\mathbb Z/2\{\eta\beta^k\} & j=1,\\
\mathbb Z/2\{\eta^2\beta^k\} & j=2,\\
\mathbb Z\{\alpha\beta^k\} & j=4,\\
0 & j=3,5,6,7.
\end{cases}
$$

### Passage to periodic $K$-theory {.paragraph}

Under the connective cover maps these rings are precisely the nonnegative parts of the [periodic coefficient rings](#reference/periodic-topological-k-theory?at=ku-ko-coefficients). We recover the periodic spectra by inverting the Bott classes, so that

$$
\mathrm{ku}[u^{-1}]\simeq\mathrm{KU},
\qquad
\mathrm{ko}[\beta^{-1}]\simeq\mathrm{KO}.
$$

## Sources

- [Bruner · On the Postnikov towers for real and complex connective K-theory (preprint, 2012)](https://arxiv.org/pdf/1208.2232#page=2) — §§2–3 for the rings, with $v$ for $u$.
- [Atiyah, Bott, and Shapiro · Clifford modules (1964)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/abs.pdf#page=14) — (6.11) and Theorem 11.5 with its proof for the generators and their signs.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=35) — §5.3, opening paragraphs and proof of Proposition 5.3.1, for passage to periodic theory and the Hopf class.
