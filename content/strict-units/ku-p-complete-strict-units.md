---
title: 'Strict units of $p$-completed $\mathrm{KU}$'
kind: Mapping spaces
objects: [spherical-laurent, ku-p-complete]
aliases:
  - 'Strict units of p-completed periodic complex K-theory'
  - 'strict units of p-complete KU'
  - 'strict units of KU_p'
  - 'Map(S[Z], KU_p^wedge)'
  - 'G_m of p-adic complex K-theory'
related: [ku-strict-units, lubin-tate-strict-units, ku-units-cp-bcp-mapping, spherical-group-ring-maps]
arrows:
  - {from: spherical-laurent, to: ku-p-complete, role: space}
names:
  - maps of commutative rings from S[Z] to p completed KU
  - strict units of p complete complex K theory
index:
  - term: strict units
    principal: true
  - Teichmüller lift
  - theta operation
  - Adams operations
---

# Strict units of $\mathrm{KU}_p^\wedge$

## Result

An element of $\mathbb Z_p^\times$ is the underlying unit of a strict unit of $\mathrm{KU}_p^\wedge$ if and only if it is a $(p-1)$st root of unity. Writing $U(R)=\Omega^\infty\mathbb G_m R$ for the space of strict units of $R$, we have
$$U(\mathrm{KU}_p^\wedge)\simeq
\mathbb F_p^\times\times K(\mathbb Z_p,1)\times K(\mathbb Z_p,2)$$ {.primary}
noncanonically, with $\mathbb F_p^\times$ discrete. On components, evaluation at $1\in\mathbb Z$ gives the Teichmüller lift
$$\begin{aligned}
\mathbb F_p^\times&\longrightarrow\mathbb Z_p^\times\\
a&\longmapsto [a].
\end{aligned}$$
In particular, at $p=2$ the space is connected and the underlying unit is $1$.

## Details

### Explanation {.explanation}

For $R=\mathrm{KU}_p^\wedge$, the space $U(R)$ is the fiber over $0$ of the operation $\theta\colon GL_1R\to\Omega^\infty R$ given by $p\theta(x)=\psi^p(x)-x^p$. On $\pi_0$ this is $t\mapsto(t-t^p)/p$, and $\pi_1 R=0$.

For $s\in\widetilde R^0(S^{2j})$, $j\ge1$, we have $s^2=0$ and $\psi^p(s)=p^js$. Indeed $\psi^p([L]-1)=[L]^p-1=p([L]-1)$ on $\mathbb{CP}^1$, and external products give the higher Bott powers. Consequently
$$\theta(1+s)=(p^{j-1}-1)s.$$
The multiplier vanishes for $j=1$ and is a $p$-adic unit for $j\ge2$. The kernel and cokernel at $j=1$ give $\pi_2 U(R)$ and $\pi_1 U(R)$ respectively. Evaluation identifies $\pi_2U(R)$ with $\pi_2 R$. The strict unit spectrum splits as a $\mathbb Z$-module since abelian groups have projective dimension at most one.

## Sources

- [Carmeli–Luecke · The spectrum of units of algebraic $K$-theory (2026)](https://arxiv.org/pdf/2410.10126v3) — §3.1, the fiber sequence immediately before Lemma 3.1.2, p. 13, for a $T(1)$-local commutative ring spectrum.
- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2) — §1.8, pp. 4–5, for $\psi^p(x)=x^p+p\theta(x)$ and its identification in completed $\mathrm{KU}$-cohomology. The displayed mapping space follows by the sphere calculation above.
- [Carmeli–Nikolaus–Yuan · Maps between spherical group rings (2026)](https://arxiv.org/pdf/2405.06448v1) — Definition 3.2, p. 20, for the spectrum and space of strict units.
