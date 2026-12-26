---
title: 'The exotic $K(2)$-local Picard group at $p=3$ and the suspension shifts it induces on $L_{K(2)}V(1)$'
group: Picard groups and duality
keywords: 'exotic Picard group kappa2 K(2) prime 3 V(1) GHMR'
objects: [kn, v-one]
legacy: proposal
related: [gross-hopkins-v1, k2-v1-three, det-sphere-v1-three]
names:
  - Exotic Picard group acting on E2 homotopy fixed points G24
  - Detecting the Gross Hopkins exotic factor on V(1)
  - Exotic Picard group at height two prime three
  - Kappa 2 action on V(1) at 3
index:
  - term: exotic invertible spectra
    principal: true
  - Smith–Toda complex
  - v2-periodicity
---

# Detecting the exotic factor in $I_2$ at $p=3$

## Result

Let $V=L_{K(2)}V(1)$ at $p=3$. With the determinant sphere of Goerss–Henn, the [Gross–Hopkins dualizing spectrum](#reference/gross-hopkins-duality?at=gross-hopkins-v1) is
$$I_2\simeq\Sigma^2\mathbb S\langle\det\rangle\otimes P.$$
Here $P$ is the unique element of $\kappa_2\cong(\mathbb Z/3)^2$ such that
$$P\otimes V\simeq\Sigma^{48}V.$$ {.primary}
By contrast, three exotic classes induce the same shift on $A=E_2^{hG_{24}}$, where $G_{24}$ is a maximal finite subgroup of $\mathbb G_2$ containing an element of order three.

Choose a generator $Q$ of the subgroup of classes $X\in\kappa_2$ with $X\otimes A\simeq A$. Every exotic class is uniquely of the form $X=P^aQ^b$ with $a,b\in\mathbb Z/3$. The actions on $A$ and $V$ are given by
$$\begin{aligned}
P^aQ^b\otimes A&\simeq\Sigma^{48a}A,\\
P^a\otimes V&\simeq\Sigma^{48a}V.
\end{aligned}$$ {.computation}
If $b\ne0$, then $P^aQ^b\otimes V$ is not a suspension of $V$.

The periods of $A$ and $V$ are $72$ and $144$, respectively.

## Details

### Explanation {.explanation}

If $b\ne0$, Goerss–Henn show that $\pi_*(Q^b\otimes V)$ fails to be free over the exterior algebra on the class $\zeta\in\pi_{-1}L_{K(2)}\mathbb S$, whereas $\pi_*V$ is free. Tensoring also with $P^a$ shifts these groups by $48a$, so the obstruction persists.

### Distinguishing the three classes {.continuation}

$P$, $PQ$, and $PQ^2$ all shift $A$ by $48$. Of these three classes, only $P$ acts by a suspension on $V$.

## Sources

- [Goerss–Henn–Mahowald–Rezk · On Hopkins’ Picard groups for the prime 3 and chromatic level 2 (2015)](https://arxiv.org/pdf/1210.7033) — Theorems 1.1, 5.5, and 5.9 for the exotic group and its action on $E_2^{hG_{24}}$.
- [Goerss–Henn · The Brown–Comenetz dual of the K(2)-local sphere at the prime 3 (2016)](https://arxiv.org/pdf/1212.2836#page=16) — Theorem 1.1 and the discussion following it, Example 3.7, Proposition 5.2, Lemma 5.3, and Theorems 5.4 and 7.1. The two formulas follow by taking tensor powers.
