---
title: 'Strict units of integral and prime-local $\mathrm{KU}$'
kind: Mapping spaces
objects: [spherical-laurent, ku-periodic, ku-connective]
aliases:
  - 'Strict units of integral and prime-local complex K-theory'
  - 'strict units of KU'
  - 'strict units of ku'
  - 'Map(S[Z],KU)'
  - 'strict units of KU_(p)'
  - 'integral topological K theory strict units'
related: [ku-units-cp-bcp-mapping, ku-p-complete-strict-units, spherical-group-ring-maps, lubin-tate-strict-units]
arrows:
  - {from: spherical-laurent, to: ku-periodic, role: space}
  - {from: spherical-laurent, to: ku-connective, role: space}
names:
  - algebra maps from S[Z] to integral KU
  - strict units of complex K theory
  - strict units of p local KU
index:
  - term: strict units
    principal: true
  - arithmetic fracture square
  - finite adeles
  - spectrum of units
---

# Strict units of $\mathrm{KU}$ and $\mathrm{KU}_{(p)}$

## Result

The only strict unit of $\mathrm{KU}$ up to homotopy is $1$. For $\mathrm{KU}_{(p)}$ the strict units up to homotopy are $1$ at $p=2$ and $\pm1$ at odd primes. In positive degrees, the arithmetic fracture square gives the following groups.

Let $U(R)=\Omega^\infty\mathbb G_m R$ be the space of strict units. Write $\widehat{\mathbb Z}=\prod_{\ell\ \mathrm{prime}}\mathbb Z_\ell$ and $\mathbb A_f=\mathbb Q\otimes\widehat{\mathbb Z}$, with $\mathbb Q$ embedded diagonally. For $j\ge2$ we have
$$\begin{array}{c|cc}
 & U(\mathrm{KU}) & U(\mathrm{KU}_{(p)})\\ \hline
\pi_1 & \widehat{\mathbb Z} & \mathbb Z_p\\
\pi_2 & \mathbb Z & \mathbb Z_{(p)}\\
\pi_{2j-1} & \mathbb A_f/\mathbb Q & \mathbb Q_p/\mathbb Q\\
\pi_{2j} & 0 & 0
\end{array}$$ {.primary}

Evaluation identifies $\pi_2 U(R)$ with the Bott summand $\pi_2R$ in both cases. These spaces split noncanonically as products of Eilenberg–MacLane spaces. Replacing $\mathrm{KU}$ by $\mathrm{ku}$ leaves the integral, $p$-local, and [$p$-complete](#reference/strict-units?at=ku-p-complete-strict-units) calculations unchanged.

## Details

### Explanation {.explanation}

Take $R=\mathrm{KU}$ or $\mathrm{KU}_{(p)}$ and $T=\prod_\ell\mathrm{KU}_\ell^\wedge$ or $\mathrm{KU}_p^\wedge$, respectively. Put $C=\pi_0 T$ and $D=\mathbb Q\otimes C$. The arithmetic square gives a pullback
$$U(R)\simeq U(T)\times_{U(T_{\mathbb Q})} U(R_{\mathbb Q})$$
since $U$ is represented by $\mathbb S[\mathbb Z]$. Indeed, before applying $U$, the square is a pullback by the exact sequence in each even degree
$$0\longrightarrow\pi_0 R\longrightarrow C\oplus\mathbb Q
\xrightarrow{(v,q)\mapsto v-q}D\longrightarrow0.$$
Surjectivity follows by choosing an integer congruent to the numerator of a fraction in $D$ modulo its denominator in $C$.

On rational targets evaluation identifies strict and ordinary units. In degree zero we therefore intersect $\mathbb Q^\times$ with the [Teichmüller lifts](#reference/strict-units?at=ku-p-complete-strict-units) at the primes appearing in $T$. The only rational roots of unity are $\pm1$, and $-1$ is excluded at $p=2$.

In degree two, evaluation identifies the map in the long exact sequence with
$$\begin{aligned}
\pi_2U(T)\oplus\pi_2U(R_{\mathbb Q})&\longrightarrow\pi_2U(T_{\mathbb Q})\\
C\oplus\mathbb Q&\longrightarrow D\\
(v,q)&\longmapsto v-q.
\end{aligned}$$
This gives $\pi_2U(R)=C\cap\mathbb Q$ and $\pi_1U(R)\cong\pi_1U(T)\cong C$. In degrees $2j\ge4$ the corresponding map sends $q\in\mathbb Q$ to $-q\in D$, since $\pi_{2j}U(T)=0$. Its cokernel $D/\mathbb Q$ occurs in degree $2j-1$.

## Sources

- [Carmeli–Luecke · The spectrum of units of algebraic $K$-theory (2026)](https://arxiv.org/pdf/2410.10126v3) — §6.1, p. 27: the arithmetic fracture square for strict units, evaluation on rational targets and the comparison map. The paper applies this method to algebraic $K$-theory; the groups here are obtained by applying it to topological $K$-theory. For the completed input see §3.1, p. 13, the fiber sequence immediately before Lemma 3.1.2.
- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2) — §§1.5, 1.8: units and their positive homotopy groups, and the operation $\theta$ on completed complex $K$-theory.
- [Carmeli–Nikolaus–Yuan · Maps between spherical group rings (2026)](https://arxiv.org/pdf/2405.06448v1) — Definition 3.2, p. 20, for strict units and the equivalent description as a connective $\mathbb Z$-module.
