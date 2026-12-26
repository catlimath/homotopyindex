---
kind: Homology
objects:
  - hp
  - hf
index:
  - Steenrod coaction
  - Milnor generators
names:
  - name: Steenrod coaction on the homology of HP infinity
    heading: Left coaction
  - dual Steenrod squares on quaternionic projective space
title: Dual Steenrod operations on quaternionic projective space
---

# Steenrod action and coaction

## Result

Write $q=-c_2(\mathcal H)$, where we regard the tautological quaternionic line $\mathcal H$ as a complex two-plane. In the $\mathbb F_p$-homology of $\mathbb{HP}^m$ or $\mathbb{HP}^\infty$ let $\gamma_i$ be dual to $q^i$. We use the right action $\langle a,\gamma_i\cdot\theta\rangle=\langle\theta a,\gamma_i\rangle$. Then for $r\geq 0$ we have
$$
\begin{aligned}
\gamma_i\cdot\mathrm{Sq}^{4r}&=\binom{i-r}{r}\gamma_{i-r} &&(p=2),\\
\gamma_i\cdot P^r&=\binom{2i-r(p-1)}{r}\gamma_{i-r(p-1)/2} &&(p\text{ odd}).
\end{aligned}
$$ {.primary}

We interpret either expression as zero if the subscript on the right is negative. All other squares and all Bocksteins act trivially.

## Details

### Explanation {.explanation}

The coefficient of $\gamma_j$ in $\gamma_i\cdot\theta$ is the coefficient of $q^i$ in the [cohomology operation](#reference/cohomology-hp?at=hp-steenrod-cohomology) $\theta(q^j)$. For $\mathrm{Sq}^{4r}$ the only possible index is $j=i-r$, giving the coefficient $\binom{j}{r}$. For $P^r$ it is $j=i-r(p-1)/2$, giving $\binom{2j}{r}$.

### Left coaction {.paragraph}

Let $\xi_s$ for $s\geq 1$ be the polynomial Milnor generators of the dual Steenrod algebra $\mathcal A_*$. Put $\xi_0=1$ and write $\xi(t)=\sum_{s\geq 0}\xi_s t^{p^s}$. For either space $X$ the left coaction $\psi\colon H_*(X;\mathbb F_p)\to\mathcal A_*\otimes H_*(X;\mathbb F_p)$ is given by
$$
\psi(\gamma_i)=
\begin{cases}
\displaystyle\sum_{j=0}^i\bigl([t^{4i}]\xi(t)^{4j}\bigr)\otimes\gamma_j & p=2,\\[6pt]
\displaystyle\sum_{j=0}^i\bigl([t^{2i}]\xi(t)^{2j}\bigr)\otimes\gamma_j & p\text{ odd}.
\end{cases}
$$ {.computation}
Here $[t^k]$ extracts the coefficient of $t^k$.

### Explanation {.explanation}

We can lift each $\gamma_i$ on $\mathbb{HP}^\infty$ along the composite $BC_p\to B\mathrm U(1)\to B\mathrm{Sp}(1)$. Indeed, for $p=2$ the class $q$ pulls back to $v^4$, where $v$ generates $H^1(BC_2;\mathbb F_2)$. For odd $p$ it pulls back to $v^2$, where $v$ is the restriction of $c_1(L)$ in degree two. Thus if $d_a$ is dual to $v^a$, we can lift $\gamma_i$ to $d_{4i}$ at $p=2$ and to $d_{2i}$ at odd primes.

In the Milnor coaction on $BC_p$ the coefficient of $d_b$ in $\psi(d_a)$ is $[t^a]\xi(t)^b$. On mapping to $B\mathrm{Sp}(1)$ only the terms with $b=4j$ at $p=2$ or $b=2j$ at odd primes survive, and at odd primes all terms dual to monomials involving the exterior generator map to zero. By naturality the resulting sums give the coaction on $\mathbb{HP}^\infty$. They apply to $\mathbb{HP}^m$ as well since the inclusion is injective on homology.

### Example. The $16$-cell at $p=2$

For the top class of $\mathbb{HP}^4$ we get
$$
\psi(\gamma_4)=1\otimes\gamma_4+\xi_1^4\otimes\gamma_3+
\xi_1^8\otimes\gamma_2+\xi_2^4\otimes\gamma_1.
$$

The term $\xi_2^4\otimes\gamma_1$ detects the composite $(\gamma_4\cdot\mathrm{Sq}^8)\cdot\mathrm{Sq}^4=\gamma_1$, even though the single square $\gamma_4\cdot\mathrm{Sq}^{12}$ vanishes.

## Sources

- [Baker · Power Operations and Coactions in Highly Commutative Homology Theories (2015)](https://ems.press/content/serial-article-files/41249#page=8) — §4, pp. 244–245 and 247, for the right action and Milnor conventions. For the coaction on $BC_p$ at $p=2$, see the proof of Theorem 4.1, p. 246. At odd primes see (4.3) and (4.5), pp. 249–250. The formulas here follow by restriction and duality.
