---
kind: Homotopy groups
objects:
  - tmf-connective
  - tmf-periodic
names:
  - 3 primary torsion in tmf
crossReferenceTitle: Topological modular forms $\mathrm{tmf}$ and $\mathrm{TMF}$ · Torsion at $p=3$
title: Torsion at $p=3$
---

# Torsion at $p=3$

## Result

At $p=3$ let $H\in\mathrm{tmf}_{72}$ be the lift of $\Delta^3$. The $3$-primary torsion in $\mathrm{tmf}_*$ is free over $\mathbb F_3[H]$ on the following eight classes, with their degrees given in the second row.

$$
\begin{array}{c|rrrrrrrr}
 &\alpha&\beta&\alpha\beta&\beta^2&b&\beta^3&b\beta&\beta^4\\ \hline
|\cdot|&3&10&13&20&27&30&37&40
\end{array}
$$ {.primary}

The same classes form a basis over $\mathbb F_3[H^{\pm1}]$ for the torsion at $p=3$ in $\mathrm{TMF}_*$. Here $\alpha$ and $\beta$ are the images of $\alpha_1$ and $\beta_1$ under the unit. In the descent spectral sequence $\alpha\Delta$ survives even though $n\Delta$ lifts to homotopy only when $3$ divides $n$. The class $\alpha\Delta$ detects $b$ up to sign. We choose $b$ so that $b\alpha=\beta^3$.

## Details

### Products {.paragraph}

All products of torsion classes are determined by graded commutativity and the relations

$$
b\alpha=\beta^3,\qquad
\alpha\beta^2=b\beta^2=\beta^5=0.
$$

The torsion is annihilated by both $c_4$ and $c_6$.

### Explanation {.explanation}

In the descent spectral sequence we have
$$
d_5(\Delta)=\pm\alpha\beta^2,\qquad
d_9(\alpha\Delta^2)=\pm\beta^5
$$
while $\Delta^3$ and $\alpha\Delta$ survive. Since $\alpha^2=0$, the product of $\alpha\Delta$ with $\alpha$ vanishes in the associated graded. In homotopy, Bauer applies the shuffle relation to the Toda brackets $\langle\alpha,\alpha,\alpha\rangle$ for $\beta$ and $\langle\beta^2,\alpha,\alpha\rangle$ for $b$ to obtain $b\alpha=\beta^3$ up to sign.

## Sources

- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://msp.org/gtm/2008/13/gtm-2008-13-002s.pdf#page=11) — §6, Figures 1–2 and the product calculation on pp. 21–22.
- [Bruner, Greenlees, and Rognes · The local cohomology spectral sequence for topological modular forms (2022)](https://arxiv.org/pdf/2107.02272#page=31) — Theorems 8.14–8.15 and Table 8.2 in the linked version. Their $\nu$ and $\nu_1$ correspond up to sign to $\alpha$ and $b$.
- [Carrick, Davies, and van Nigtevecht · The descent spectral sequence for topological modular forms (preprint, 2026)](https://arxiv.org/pdf/2412.01640#page=84) — Proposition 7.2 and Corollary E.
