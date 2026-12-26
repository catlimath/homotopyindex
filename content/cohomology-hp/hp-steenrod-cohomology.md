---
kind: Cohomology
objects:
  - hp
  - hf
index:
  - Steenrod squares
  - reduced powers
names:
  - Steenrod squares on HP infinity
  - reduced powers on quaternionic projective space
title: Steenrod operations on quaternionic projective space
---

# Steenrod operations on quaternionic projective space

## Result

Write $q=-c_2(\mathcal H)$, where we regard the tautological quaternionic line $\mathcal H$ as a complex two-plane. For $i,r\geq 0$ the Steenrod operations in the $\mathbb F_p$-cohomology of $\mathbb{HP}^m$ or $\mathbb{HP}^\infty$ are given by
$$
\begin{aligned}
\mathrm{Sq}^{4r}(q^i)&=\binom{i}{r}q^{i+r} &&(p=2),\\
P^r(q^i)&=\binom{2i}{r}q^{i+r(p-1)/2} &&(p\text{ odd}).
\end{aligned}
$$ {.primary}

Here $q^k=0$ for $k>m$ on $\mathbb{HP}^m$, and all other squares and all Bocksteins vanish on both spaces. With $c_2(\mathcal H)$ in place of $q$ the coefficient of the reduced power acquires a factor of $(-1)^{r(p-1)/2}$. Transposing the formulas gives the [right action on homology](#reference/homology-hp?at=hp-steenrod-homology).

## Details

### Explanation {.explanation}

Since restriction to the maximal torus is injective and sends $q$ to $x^2$ with $|x|=2$, it suffices to compute the operations on $x^{2i}$. By the Cartan formula its total square is $(x+x^2)^{2i}=(x^2+x^4)^i$ and its total reduced power at an odd prime is $(x+x^p)^{2i}$. Expanding in powers of $x^2$ gives the formulas for $\mathbb{HP}^\infty$, which restrict to each $\mathbb{HP}^m$. The Bocksteins vanish since every class lifts integrally.

### Example. Operations into the top cell

On a closed string manifold neither $\mathrm{Sq}^4$ at $p=2$ nor $P^1$ at $p=3$ can hit the top class. This rules out a string structure on $\mathbb{HP}^2$ since $\mathrm{Sq}^4 q=q^2$. On $\mathbb{HP}^3$ the corresponding square $\mathrm{Sq}^4(q^2)$ vanishes, but we still get an obstruction at $p=3$ since $P^1(q^2)=4q^3=q^3$.

## Sources

- [Lurie · Quaternionic Projective Space (2007)](https://ocw.mit.edu/courses/18-917-topics-in-algebraic-topology-the-sullivan-conjecture-fall-2007/0f66a3c93d18c7729c7e88b092033c6b_lecture34.pdf#page=2) — Lecture 34, Lemma 2 and the restriction after Corollary 3, pp. 1–2, for odd primes. The formulas on all powers follow by the Cartan formula.
- [Douglas, Henriques, and Hill · Homological obstructions to string orientations (2008)](https://arxiv.org/pdf/0810.2131#page=6) — Preprint, Proposition 2.5 and the discussion around Theorem 2.10, p. 5, for the top-degree criterion. See §3 and Figure 2 for the two examples.
