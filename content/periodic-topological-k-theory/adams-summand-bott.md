---
objects:
  - ku-periodic
alsoIn:
  - maps
legacy: proposal
names:
  - Adams summand
  - periodic Adams summand
  - v1 to Bott
  - Adams splitting of KU
  - periodic Adams summand and E(1)
  - Bott generator for the periodic Adams summand
  - inclusion of the periodic Adams summand in KU
index:
  - Bott element
  - v1-periodicity
aliases:
  - The Adams summand at odd primes
  - A periodicity generator under the inclusion of the Adams summand into $KU_{(p)}$ at odd primes
kind: Coefficients
crossReferenceTitle: Periodic real and complex $K$-theory · $\mathrm{KO}$ and $\mathrm{KU}$ · Adams operations after $p$-completion
title: Adams operations after $p$-completion
---

# Adams operations after $p$-completion

## Result

For a prime $p$, the [coefficient rings](#reference/periodic-topological-k-theory?at=ku-ko-coefficients) of $\mathrm{KU}^{\wedge}_p$ and $\mathrm{KO}^{\wedge}_p$ are obtained from the integral ones by replacing $\mathbb Z$ with $\mathbb Z_p$. For $a\in\mathbb Z_p^\times$, the stable Adams operation $\psi^a$ induces the graded ring automorphisms

$$
\begin{aligned}
\psi^a\colon\mathbb Z_p[u^{\pm1}]&\longrightarrow\mathbb Z_p[u^{\pm1}]\\
u^k&\longmapsto a^k u^k \qquad(k\in\mathbb Z),\\[4pt]
\psi^a\colon\mathbb Z_p[\eta,\alpha,\beta^{\pm1}]/I
&\longrightarrow\mathbb Z_p[\eta,\alpha,\beta^{\pm1}]/I\\
\eta&\longmapsto\eta\\
\alpha&\longmapsto a^2\alpha\\
\beta&\longmapsto a^4\beta,
\end{aligned}
$$ {.primary}

where $I=(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta)$. At odd primes $\eta$ vanishes, while at $p=2$ the classes $\eta\beta^k$ and $\eta^2\beta^k$ are fixed for all $k\in\mathbb Z$.

## Details

### Explanation {.explanation}

Since $\psi^a(u)=au$ and $\psi^a$ commutes with complexification, it acts on $c(\alpha)=2u^2$ and $c(\beta)=u^4$ by multiplication by $a^2$ and $a^4$, respectively. The same is true of $\alpha$ and $\beta$ because $c$ is injective in these degrees. As $\psi^a$ preserves the unit, it also fixes the image $\eta$ of the Hopf map.

### Example. The Adams summand at odd primes

For odd $p$, the roots of unity in $\mathbb Z_p^\times$ form a cyclic group of order $p-1$. Its action fixes $u^k$ precisely when $p-1$ divides $k$. Before completion, these powers come from the periodic Adams summand $L$ of $\mathrm{KU}_{(p)}$. With $v_1$ in degree $2(p-1)$ normalized by its image, the inclusion induces

$$
\begin{aligned}
L&\longrightarrow\mathrm{KU}_{(p)}\\
\mathbb Z_{(p)}[v_1^{\pm1}]&\longrightarrow\mathbb Z_{(p)}[u^{\pm1}]\\
v_1&\longmapsto u^{p-1}.
\end{aligned}
$$

Thus $\pi_*\mathrm{KU}_{(p)}$ is free over $L_*$ on $1,u,\ldots,u^{p-2}$. At $p=5$, the image after completion is the ring of invariants $\mathbb Z_5[u^{\pm4}]$ under the fourth roots of unity.

### Example. The third stem of the $K(1)$-local sphere at $p=2$

At $p=2$ we have the fiber sequence

$$
L_{K(1)}\mathbb S\longrightarrow\mathrm{KO}^{\wedge}_2
\xrightarrow{\psi^3-1}\mathrm{KO}^{\wedge}_2.
$$

Since $\mathrm{KO}_3=0$, the boundary identifies $\pi_3 L_{K(1)}\mathbb S$ with the cokernel of $\psi^3-1$ on $\mathbb Z_2\{\alpha\}$ in degree $4$. Here $\psi^3-1$ is multiplication by $3^2-1=8$, so this stem is $\mathbb Z/8$.

## Sources

- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=43) — §§5.5.1–5.5.2 for the action on $\mathrm{KU}^{\wedge}_p$ and the fiber sequence. The real formulas and the third stem are deductions.
- [Rognes, Sagave, and Schlichtkrull · Logarithmic topological Hochschild homology of topological K-theory spectra (2018)](https://ems.press/content/serial-article-files/32279?nt=1#page=22) — p. 510, (6.1) and the following paragraph, with $v$ for $v_1$. The periodic formula follows by inverting $v$ and $u$.
