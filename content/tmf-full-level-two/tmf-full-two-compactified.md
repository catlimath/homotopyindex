---
kind: Coefficients
objects:
  - tmf-full-two-compactified
  - tmf-full-two-connective
aliases:
  - negative homotopy of Tmf(2)
  - connective tmf(2) coefficients
  - full level two compactified coefficients
  - The compactified coefficient ring $\pi_*\mathrm{Tmf}(2)$
related:
  - tmf-full-two-periodic
names:
  - Tmf(2)
  - compactified full level two coefficients
  - homotopy of connective tmf(2)
index:
  - Čech cohomology
  - square-zero ideal
  - level structure
crossReferenceTitle: TMF with level $\Gamma_0(2)$ or $\Gamma(2)$ structure · Compactified coefficients
title: Compactified coefficients
---

# Compactified coefficients

## Result

Write $R=\mathbb Z[1/2]$ and use $u,v$ for the two polynomial generators, taking $(u,v)=(\lambda_1,\lambda_2)$ for $E=\mathrm{Tmf}(2)$ and $(u,v)=(q_2,q_4)$ for $E=\mathrm{Tmf}_0(2)$. In either compactified theory the negative homotopy groups form a square-zero ideal $I$, and we have

$$
\begin{gathered}
\pi_*E=R[u,v]\oplus I,\qquad I^2=0,\\
I=\bigoplus_{i,j>0} R\{e_{ij}\},\\
|e_{ij}|=-i|u|-j|v|-1.
\end{gathered}
$$ {.primary}

We have $ue_{ij}=e_{i-1,j}$ and $ve_{ij}=e_{i,j-1}$, with the convention that a zero index gives zero. The class $e_{11}$ is in the highest nonzero negative degree, namely $-9$ at full level and $-13$ with one marked point. At full level $S_3$ acts on $e_{11}$ by the sign character.

## Details

### Explanation {.explanation}

The two compactified stacks are weighted projective lines of weights $(2,2)$ and $(2,4)$, respectively. Since the standard opens are quotients of affine schemes by $\mathbb G_m$, we can compute the cohomology by the Čech complex for $u\ne0$ and $v\ne0$. In $H^0$ we get $R[u,v]$, while in $H^1$ we retain just the Laurent monomials $u^{-i}v^{-j}$ with $i,j>0$, since every other monomial is defined on at least one of the two opens.

The monomial $u^{-i}v^{-j}$ represents $e_{ij}$ in filtration one, accounting for the shift by $-1$ in its degree. At full level the transposition $(12)$ fixes the monomial $1/(\lambda_1\lambda_2)$ but reverses the order of the two Čech opens, so it negates $e_{11}$.

The two filtrations contribute in opposite parities, so there are no additive extensions. Products of two classes in $I$ vanish because there is no filtration two.

### The action in negative degrees {.paragraph}

At full level, each $e\in I$ defines a functional $f$ on $R[\lambda_1,\lambda_2]$ by letting $f(a)$ be the coefficient of $e_{11}$ in $ae$. This identifies $e_{ij}$ with the dual of $\lambda_1^{i-1}\lambda_2^{j-1}$. For the [change of basis action](#reference/tmf-full-level-two?at=tmf-full-two-periodic) on the polynomial ring, the induced action on these functionals is

$$
(gf)(a)=\operatorname{sgn}(g)f(g^{-1}a).
$$

### Example. A three-cycle in degree $-13$

For $g=(012)$, $g^{-1}\lambda_1=-\lambda_2$ and $g^{-1}\lambda_2=\lambda_1-\lambda_2$. On the dual basis of $\pi_{-13}\mathrm{Tmf}(2)$ this gives

$$
\begin{aligned}
e_{21}&\longmapsto e_{12},\\
e_{12}&\longmapsto-e_{21}-e_{12}.
\end{aligned}
$$

## Sources

- [Stojanoska · Duality for topological modular forms (2012)](https://arxiv.org/pdf/1105.3968#page=16) — Lemma 7.3, Proposition 8.1, Theorem 8.5, and §9 for the full level coefficients and the signed dual action.
- [Meier · (Topological) modular forms with level structures: decompositions and duality (preprint, 2017)](https://arxiv.org/pdf/1609.09264#page=8) — Examples 3.1. The same Čech computation applied to weights $(2,4)$ gives the marked case.
