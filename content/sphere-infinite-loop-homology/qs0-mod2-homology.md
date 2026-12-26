---
kind: Homology
objects:
  - infinite-loop-sphere
  - hf
aliases:
  - H_*(QS^0;F_2)
  - H_*(Q_0S^0;F_2)
  - mod 2 homology of QS^0
  - homology of Omega^infinity S^infinity
  - Dyer-Lashof generators of QS^0
  - $H_*(Q_0S^0;\mathbb F_2)\cong\mathbb F_2\bigl[Q^I[1]*[-2^{\ell(I)}]\bigr]$
  - 'H_*(Q_0S^0;F_2) = F_2[Q^I[1]*[−2^{ℓ(I)}] : I admissible, e(I) > 0]'
related:
  - qsn-mod2-homology
  - bsigma-mod2-dyer-lashof
names:
  - Dyer–Lashof generators of H_*(QS^0)
  - mod 2 homology of Q_0S^0
  - mod 2 homology of the zero component of QS^0
  - translating May's mod 2 homology generators between components of QS^0
  - Odd primary homology of QS^0
  - Mod p homology of QS^0
index:
  - term: Dyer–Lashof operations
    principal: true
  - admissible monomials
  - excess
  - Pontryagin product
title: The components of $QS^0$
---

# The components of $QS^0$

## Result

Write $[m]\in H_0(QS^0;\mathbb F_p)$ for the class of a point in component $m\in\mathbb Z$. The nonbasepoint of $S^0$ gives $[1]$ and the reduced generator maps to $[1]-[0]$. The Pontryagin unit is $[0]$ since $[m]*[k]=[m+k]$. For the whole space and its basepoint component we have

$$
\begin{aligned}
H_*(QS^0;\mathbb F_p)
  &\cong \mathbb F_p[\mathbb Z]\otimes
  \operatorname{Sym}_{\mathbb F_p}\{Q^I[1]\mid I\in\mathcal I_0^+\},\\
H_*(Q_0S^0;\mathbb F_p)
  &\cong\operatorname{Sym}_{\mathbb F_p}
  \{Q^I[1]*[-p^{\ell(I)}]\mid I\in\mathcal I_0^+\}.
\end{aligned}
$$ {.primary}

Here $\operatorname{Sym}$ denotes the free graded-commutative algebra and $\mathcal I_0^+$ consists of the nonempty words satisfying the [generator conditions](#reference/sphere-infinite-loop-homology?at=qsn-mod2-homology) with $n=0$. Since $Q^I[1]$ lies in component $p^{\ell(I)}$, where $\ell(I)$ is the length of $I$, we translate back to component zero after applying the entire word.

## Details

### Coproduct {.paragraph}

Since $[1]$ is grouplike, even the generators of length one need not become primitive upon translation. At $p=2$ put $x_s=Q^s[1]*[-2]$ for $s\ge 0$. Then

$$
\Delta x_s=\sum_{i+j=s}x_i\otimes x_j,\qquad x_0=[0].
$$

### Explanation {.explanation}

Group completion inverts $[1]$ in the Pontryagin algebra, giving the group ring $\mathbb F_p[\mathbb Z]$ in degree zero. Each $Q^s$ multiplies the component index by $p$, while $\beta$ leaves it unchanged.

At $p=2$ the Cartan formula applied to $\Delta[1]=[1]\otimes[1]$ gives $\Delta Q^s[1]=\sum_{i+j=s} Q^i[1]\otimes Q^j[1]$. Translating both factors by $[-2]$ gives the formula for $\Delta x_s$, since $Q^0[1]=[2]$.

### Example. Degrees one through three at $p=2$

Both $x_1$ and $x_2$ are indecomposable, but only $x_1$ is primitive, as the reduced coproduct of $x_2$ is $x_1\otimes x_1$. They are related by the first Nishida relation $\mathrm{Sq}_*^1 x_2=x_1$.

Since translation leaves the homology suspension of a positive-degree class unchanged and $\sigma_*[1]=g_1$, in $H_*(QS^1;\mathbb F_2)$ we get

$$
\sigma_*x_1=Q^1g_1=g_1^2,\qquad
\sigma_*x_2=Q^2g_1.
$$

For a generator in degree three, positive excess requires $s_1>3-s_1$. The two admissible words are $(3)$ and $(2,1)$, with $2=2\cdot 1$ in the admissibility test for the latter. They give classes in components $2$ and $4$, respectively. Translating each and including products gives

$$
H_3(Q_0S^0;\mathbb F_2)
=\mathbb F_2\{x_3,\ Q^2Q^1[1]*[-4],\ x_1x_2,\ x_1^3\}.
$$

## Sources

- [May · The homology of $E_\infty$ spaces (1976)](https://www.math.uchicago.edu/~may/BOOKS/homo_iter.pdf) — Part I of Cohen–Lada–May, Theorem 1.1, Definition 2.1, Theorem 4.2, formulas (1)–(2) after Corollary 4.5, and Lemmas 4.6 and 4.9. The coproduct and example follow from these formulas.
- [Galatius · Mod $p$ homology of the stable mapping class group (2004)](https://arxiv.org/pdf/math/0401168#page=14) — Remark 3.10 for translation to the basepoint component.
