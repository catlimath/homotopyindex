---
kind: Homotopy groups
objects: [sphere, hz]
related: [strict-units-comparison, units-hopf-action, units-k-theory]
names:
  - Homotopy groups of gl1 R
  - Homotopy groups and strict units
index:
  - term: spectrum of units
    principal: true
---

# Homotopy groups of $\mathrm{gl}_1 R$

## Result

Let $R$ be an $\mathbb E_\infty$ ring. The space $\mathrm{GL}_1 R$ is the union of the components of $\Omega^\infty R$ corresponding to units in $\pi_0 R$. With the multiplication of $R$ it is an infinite loop space, and we write $\mathrm{gl}_1 R$ for the associated connective spectrum.

For a space $X$ we have $(\mathrm{gl}_1 R)^0(X)\cong R^0(X)^\times$. In particular,
$$\pi_i\mathrm{gl}_1 R\cong
\begin{cases}
(\pi_0 R)^\times&i=0,\\
\pi_i R&i>0.
\end{cases}$$ {.primary}
In degree zero, an ordinary unit of $R$ need not lift to a [strict unit](#reference/strict-units?at=strict-units-comparison).

For $i>0$ the isomorphism from $\pi_i R$ to $\pi_i\mathrm{gl}_1 R$ is
$$u\colon x\longmapsto 1+x,\qquad x\in\widetilde R^0(S^i).$$

## Details

### Explanation {.explanation}

For $i>0$ the reduced diagonal of $S^i$ is null, so $xy=0$ for $x,y\in\widetilde R^0(S^i)$. Hence $(1+x)(1+y)=1+x+y$.

## Sources

- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (preprint, 2004)](https://arxiv.org/pdf/math/0407022#page=3) — §1.5 for the space of units and the homotopy groups.
