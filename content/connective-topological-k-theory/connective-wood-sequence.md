---
kind: Coefficients
objects:
  - ko-connective
  - ku-connective
  - hopf-cofiber
aliases:
  - ko -> ku
  - ku -> ko
  - connective complexification
  - connective realification
  - Wood theorem
  - Wood equivalence
  - Wood exact sequence
  - ko smash C eta
  - Complexification, realification, and Wood’s cofiber sequence
  - Connective complexification, realification, and Wood’s cofiber sequence
related:
  - ku-ko-coefficients
  - connective-k-steenrod-comodules
  - hopf-cofiber-ku-adams
arrows:
  - from: ko-connective
    to: ku-connective
    role: named
  - from: ku-connective
    to: ko-connective
    role: named
names:
  - Wood cofiber sequence for ko and ku
  - complexification and realification in connective K theory
  - Boundary normalization in Wood's connective K theory cofiber sequence
  - Realification of the cubed Bott generator from ku to ko
  - Wood's cofiber sequence modulo powers of the real Bott element
index:
  - realification
  - complexification
  - Hopf map
  - Postnikov truncation
crossReferenceTitle: Connective real and complex $K$-theory · $\mathrm{ko}$ and $\mathrm{ku}$ · Complexification and realification
title: Complexification and realification for $ko$ and $ku$
---

# Complexification and realification for $ko$ and $ku$

## Result

Write $u$ and $\beta$ for the complex and real Bott classes in degrees $2$ and $8$, respectively, and $I=(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta)$ for the ideal of relations. On [coefficients](#reference/connective-topological-k-theory?at=ko-connective-coefficients), complexification is the ring map

$$
\begin{aligned}
c\colon\mathrm{ko}&\longrightarrow\mathrm{ku}\\
\mathbb Z[\eta,\alpha,\beta]/I&\longrightarrow\mathbb Z[u]\\
\eta&\longmapsto 0\\
\alpha&\longmapsto 2u^2\\
\beta&\longmapsto u^4.
\end{aligned}
$$ {.primary}

Realification, which forgets the complex structure, is given for $k\geq0$ by

$$
\begin{aligned}
r\colon\mathrm{ku}&\longrightarrow\mathrm{ko}\\
\mathbb Z[u]&\longrightarrow\mathbb Z[\eta,\alpha,\beta]/I\\
u^{4k}&\longmapsto 2\beta^k\\
u^{4k+1}&\longmapsto \eta^2\beta^k\\
u^{4k+2}&\longmapsto \alpha\beta^k\\
u^{4k+3}&\longmapsto 0.
\end{aligned}
$$

It is $\mathrm{ko}_*$-linear, so $r(c(x)y)=x\,r(y)$. The composites are $rc=2$ and $cr=1+t$, where $t$ is complex conjugation and $t(u)=-u$.

## Details

### Wood's cofiber sequence {.paragraph}

In the cofiber sequence of $\mathrm{ko}$-modules

$$
\Sigma\mathrm{ko}\xrightarrow{\eta}\mathrm{ko}
\xrightarrow{c}\mathrm{ku}\xrightarrow{\partial}\Sigma^2\mathrm{ko},
$$

we normalize the boundary by the identity of $\mathrm{ko}$-module maps

$$
\partial\circ(u\cdot -)\simeq\Sigma^2r\colon
\Sigma^2\mathrm{ku}\longrightarrow\Sigma^2\mathrm{ko}.
$$

On coefficients, $\partial(1)=0$ and $\partial(ux)=r(x)$ for $x\in\mathrm{ku}_*$, so $\partial(u)=2$. Tensoring the sequence with any spectrum $X$ gives the same formula $\partial(ux)=r(x)$ for $x\in\pi_*(\mathrm{ku}\otimes X)$.

### Explanation {.explanation}

We can read off $c$ and $r$ in all nonnegative degrees from the [periodic formulas](#reference/periodic-topological-k-theory?at=ku-ko-comparison), since the connective cover maps commute with both operations and induce isomorphisms in these degrees. The boundary lowers degree by $2$, so its value on $1$ lies in $\mathrm{ko}_{-2}=0$.

### Example. Degree two of the cofiber of $\eta$

Although $(\mathrm{ko}_*/(\eta))_2=0$, the cofiber has $\mathrm{ku}_2=\mathbb Z\{u\}$. Under the boundary, this copy of $\mathbb Z$ maps isomorphically onto the kernel of multiplication by $\eta$ from $\mathrm{ko}_0$ to $\mathrm{ko}_1$, with $\partial(u)=r(1)=2$.

## Sources

- [Bruner · On the Postnikov towers for real and complex connective K-theory (preprint, 2012)](https://arxiv.org/pdf/1208.2232#page=1) — Theorem 1 and the paragraph following it, with $R$ for $\partial$ and $v$ for $u$.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=35) — §5.3 and (5.3.2)–(5.3.3). The coefficient maps are obtained by restricting the periodic formulas to nonnegative degrees.
