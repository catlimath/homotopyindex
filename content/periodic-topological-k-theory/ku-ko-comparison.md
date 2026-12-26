---
kind: Coefficients
objects:
  - ko-periodic
  - ku-periodic
names:
  - complex conjugation on KU
  - realification KU to KO
  - complexification KO to KU
  - complexification and realification on coefficients
  - complexification of the Bott and degree-four generators from KO to KU
  - realification of powers of the Bott class from KU to KO
arrows:
  - from: ko-periodic
    to: ku-periodic
    role: named
  - from: ku-periodic
    to: ko-periodic
    role: named
crossReferenceTitle: Periodic real and complex $K$-theory · $\mathrm{KO}$ and $\mathrm{KU}$ · Complexification and realification
title: Complexification and realification
---

# Complexification and realification

## Result

Write $u$ and $\beta$ for the complex and real Bott classes in degrees $2$ and $8$, respectively, and $I=(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta)$ for the ideal of relations. On [coefficients](#reference/periodic-topological-k-theory?at=ku-ko-coefficients), complexification is the ring map

$$
\begin{aligned}
c\colon\mathrm{KO}&\longrightarrow\mathrm{KU}\\
\mathbb Z[\eta,\alpha,\beta^{\pm1}]/I&\longrightarrow\mathbb Z[u^{\pm1}]\\
\eta&\longmapsto 0\\
\alpha&\longmapsto 2u^2\\
\beta&\longmapsto u^4.
\end{aligned}
$$ {.primary}

Realification, which forgets the complex structure, is given for $k\in\mathbb Z$ by

$$
\begin{aligned}
r\colon\mathrm{KU}&\longrightarrow\mathrm{KO}\\
\mathbb Z[u^{\pm1}]&\longrightarrow\mathbb Z[\eta,\alpha,\beta^{\pm1}]/I\\
u^{4k}&\longmapsto 2\beta^k\\
u^{4k+1}&\longmapsto \eta^2\beta^k\\
u^{4k+2}&\longmapsto \alpha\beta^k\\
u^{4k+3}&\longmapsto 0.
\end{aligned}
$$

It is $\mathrm{KO}_*$-linear, so $r(c(x)y)=x\,r(y)$. The composites are $rc=2$ and $cr=1+t$, where $t$ is complex conjugation and $t(u)=-u$.

## Details

### Wood's cofiber sequence {.paragraph}

In the cofiber sequence of $\mathrm{KO}$-modules

$$
\Sigma\mathrm{KO}\xrightarrow{\eta}\mathrm{KO}
\xrightarrow{c}\mathrm{KU}\xrightarrow{\partial}\Sigma^2\mathrm{KO},
$$

the boundary lowers degree by $2$. With the sign chosen so that $\partial(u)=2$, we have $\partial(ux)=r(x)$ for $x\in\mathrm{KU}_*$.

### Explanation {.explanation}

As a real bundle, the complexification of a real bundle $V$ is isomorphic to $V\oplus V$, so $rc=2$. Going the other way, if we forget the complex structure of a bundle $W$ and then complexify, we obtain $W\oplus\overline W$, giving $cr=1+t$.

In particular, $c(r(1))=2$ and $c(r(u^2))=2u^2$. Since $c$ is injective in degrees $0$ and $4$, we get $r(1)=2$ and $r(u^2)=\alpha$. In degree $2$, where $c$ vanishes, exactness of

$$
\mathrm{KU}_4\xrightarrow{\partial}\mathrm{KO}_2
\xrightarrow{\eta}\mathrm{KO}_3=0
$$

implies that $\partial$ is surjective, so $r(u)=\partial(u^2)$ must be the generator $\eta^2$ of $\mathrm{KO}_2$. We also have $r(u^3)=0$ since $\mathrm{KO}_6=0$. This suffices for all powers of $u$, as $r(u^4x)=r(c(\beta)x)=\beta r(x)$.

### Example. The square of the complex Bott class

The square $u^2$ in the coefficient ring is the external product of $u\in\widetilde{\mathrm{KU}}^0(S^2)$ with itself on $S^2\wedge S^2\simeq S^4$. Conjugation fixes this generator of $\widetilde{\mathrm{KU}}^0(S^4)$, but only its even multiples lift to real $K$-theory, since $c(\alpha)=2u^2$. Realification sends the square to $r(u^2)=\alpha$, whereas $r(u)^2=\eta^4=0$.

## Sources

- [Atiyah, Bott, and Shapiro · Clifford modules (1964)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/abs.pdf#page=14) — §6, paragraph preceding (6.11), (6.11), and Theorem 11.5 for complexification.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=35) — Proposition 5.3.1, especially (5.3.2)–(5.3.3) and their discussion. The realification formulas follow by exactness and module linearity.
