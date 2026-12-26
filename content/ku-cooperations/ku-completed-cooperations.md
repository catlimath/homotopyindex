---
title: Localization and completion of $\mathrm{KU}_*\mathrm{KU}$ at $p$
aliases:
  - L_{K(1)}(KU_p smash KU_p)
  - p-adic K-theory cooperations
  - $\pi_*L_{K(1)}(KU_p^\wedge\otimes KU_p^\wedge)$ as continuous functions on $\mathbb Z_p^\times$, with coproduct
group: Cooperations and homology comodules
keywords: KU completed cooperations K(1) local smash product continuous functions p-adic units
objects:
  - ku-periodic
  - kn
legacy: proposal
names:
  - Completed KU cooperations
  - Continuous functions on p-adic units and KU cooperations
  - name: idempotent in 2-adic KU cooperations
    heading: Example. An idempotent at $p=2$
index:
  - continuous functions on p-adic units
  - Morava stabilizer group
---

# Localization and completion at $p$

## Result

Let $w$ be the ratio of the right Bott class to the left. For a prime $p$, evaluation on $\mathbb Z_p^\times$ gives

$$
\begin{aligned}
(\mathrm{KU}_0\mathrm{KU})_{(p)}
 &=\{f\in\mathbb Q[w^{\pm1}]\mid f(\mathbb Z_p^\times)\subseteq\mathbb Z_p\},\\
(\mathrm{KU}_0\mathrm{KU})^\wedge_p
 &\cong C(\mathbb Z_p^\times,\mathbb Z_p),\\
w&\longmapsto (a\mapsto a).
\end{aligned}
$$ {.primary}

Here $C$ denotes continuous functions with pointwise multiplication. In both cases multiplication by $u^d$, with $u$ the left Bott class, identifies degree zero with degree $2d$. The [Adams pairing](#reference/ku-cooperations?at=ku-cooperation-adams) in degree zero is evaluation at $a\in\mathbb Z_{(p)}^\times$ before completion and at $a\in\mathbb Z_p^\times$ afterwards.

The completed ring is the height-one case of [completed Morava $E$-theory cooperations](#reference/morava-e-cooperations?at=en-stable-operations).

## Details

### Explanation {.explanation}

The [integrality test](#reference/ku-cooperations?at=ku-integral-cooperations) requires $f(k)$ to be $p$-integral whenever $p\nmid k$. Conversely, given this condition, clearing the prime-to-$p$ part of the coefficient denominators gives a Laurent polynomial passing the integral test. Integers prime to $p$ are dense in $\mathbb Z_p^\times$. Applying the same criterion to $f/p^r$ shows that $f$ is divisible by $p^r$ in $(\mathrm{KU}_0\mathrm{KU})_{(p)}$ exactly when all its values on units lie in $p^r\mathbb Z_p$.

To see density, extend a continuous function by zero on $p\mathbb Z_p$. Mahler's theorem gives a uniformly convergent expansion on $\mathbb Z_p$ in the polynomials $\binom wi$ with coefficients in $\mathbb Z_p$. Modulo $p^r$, only finitely many terms remain, and their coefficients can be lifted to integers.

### Example. An idempotent at $p=2$

The subset $1+4\mathbb Z_2$ is open and closed in $\mathbb Z_2^\times$, so its characteristic function is a nontrivial idempotent in the completion. The ring $(\mathrm{KU}_0\mathrm{KU})_{(2)}$ is a domain and has only the idempotents $0$ and $1$.

## Sources

- [Baker · Power operations in $K$-theory completed at a prime (preprint, 2020)](https://arxiv.org/pdf/1406.5620#page=3) — §2, pp. 3–4, (2.1) and the pairing that follows.
- [Clarke · $p$-adic analysis and operations in $K$-theory (1987)](https://www.numdam.org/article/GAU_1986-1987__14__A7_0.pdf#page=9) — Theorem 6 (Mahler). Restriction to the units gives the density argument above.
