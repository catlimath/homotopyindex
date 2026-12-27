---
kind: Homology
objects:
  - infinite-loop-sphere
  - hf
aliases:
  - H_*(QS^n;F_2)
  - mod 2 homology of QS^n
  - homology of Omega^infinity Sigma^infinity S^n
  - H_*(QS^1;F_2)
  - $H_*(QS^n;\mathbb F_2)\cong\mathbb F_2\bigl[Q^I\iota_n:e(I)>n\bigr]$
  - 'H_*(QS^n;F_2) = F_2[Q^I ι_n : I admissible, e(I) > n], n ≥ 1'
related:
  - qs0-mod2-homology
names:
  - Dyer–Lashof generators for QS^n
  - mod 2 homology of QS^n for n positive
  - Odd primary Dyer Lashof generators of QS^n
  - Mod p homology of QS^n
  - Homology suspension of QS^n
index:
  - term: Dyer–Lashof operations
    principal: true
  - admissible monomials
  - excess
  - instability condition
title: $H_*(QS^n;\mathbb F_p)$ for $n>0$
---

# $H_*(QS^n;\mathbb F_p)$ for $n>0$

## Result

Write $g_n$ for the image of the fundamental class under $S^n\to QS^n=\Omega^\infty\Sigma^\infty S^n$. With the Pontryagin product induced by loop addition, we have

$$
H_*(QS^n;\mathbb F_p)
  \cong \operatorname{Sym}_{\mathbb F_p}\{Q^I g_n\mid I\in\mathcal I_n\}.
$$ {.primary}

Here $\operatorname{Sym}$ denotes the free graded-commutative algebra on the indicated primitive generators. It is polynomial at $p=2$ and, at odd primes, polynomial on the even generators and exterior on the odd ones. An infinite loop map $f$ sends each generator $Q^I g_n$ to $Q^I f_*(g_n)$.

We include the empty word in $\mathcal I_n$ to obtain $g_n$ itself. For a nonempty word of Dyer–Lashof operations, acting from right to left, the conditions for membership in $\mathcal I_n$ are as follows.

## Details

### At $p=2$ {.paragraph}

Write $Q^I=Q^{s_1}\cdots Q^{s_r}$ with $s_i\ge 0$, so that $|Q^I g_n|=n+\sum_j s_j$. We require

$$
s_i\le 2s_{i+1}\quad(1\le i<r),
\qquad
s_1-\sum_{j=2}^r s_j>n.
$$

### At odd primes {.paragraph}

Write $Q^I=\beta^{\epsilon_1}Q^{s_1}\cdots\beta^{\epsilon_r}Q^{s_r}$, where $\beta$ is the homology Bockstein, $\epsilon_i\in\{0,1\}$, and $s_i\ge\epsilon_i$. The $i$th factor raises degree by $d_i=2(p-1)s_i-\epsilon_i$, so that $|Q^I g_n|=n+\sum_j d_j$. We require

$$
s_i\le ps_{i+1}-\epsilon_{i+1}\quad(1\le i<r),
\qquad
2s_1-\sum_{j=2}^r d_j>n.
$$

### Admissibility and excess {.paragraph}

In each case the first inequalities say that $I$ is admissible. To see why the last inequality is strict, let $y$ be the class to which we apply the leftmost $Q^{s_1}$. If $s_1$ at $p=2$, or $2s_1$ at odd primes, is less than $|y|$, then $Q^{s_1}y=0$. At equality we get the power $Q^{s_1}y=y^p$, so in particular $\beta Q^{s_1}y=0$ at odd primes. In May's notation the odd-primary condition is $e(I)+\epsilon_1>n$.

### Extended powers {.paragraph}

In the Snaith splitting of $\Sigma^\infty_+QS^n$, the summand of weight $m$ is $((\Sigma^\infty S^n)^{\otimes m})_{h\Sigma_m}$, with the sphere spectrum in weight zero. A generator $Q^I g_n$ of length $r$ has weight $p^r$, and the weight of a monomial is the sum of the weights of its factors.

### Homology suspension {.paragraph}

The suspension $\sigma_*:H_k(QS^n;\mathbb F_p)\to H_{k+1}(QS^{n+1};\mathbb F_p)$ vanishes on products of positive-degree classes. Taking the circle factor first in the evaluation map and choosing $g_{n+1}=\sigma_*g_n$, we have

$$
\sigma_*(Q^I g_n)=(-1)^{\sum_i\epsilon_i}Q^I g_{n+1},
$$

where the sign is $+1$ at $p=2$.

### Explanation {.explanation}

The Dyer–Lashof–May calculation of $H_*(QX;\mathbb F_p)$ for connected $X$ gives the stated generators since $S^n$ has a single reduced homology generator. As $g_n$ is primitive, so is each $Q^I g_n$ by the Cartan formula for the diagonal. The weight is $p^r$ because $g_n$ has weight one and each $Q^s$ multiplies the weight by $p$.

Evaluating a concatenation of loops pinches the circle into two circles, one for each factor. Thus products of two positive-degree classes suspend to zero. Suspension commutes with $Q^s$. The sign comes from moving the Bockstein past the fundamental class of the circle, since $\beta([S^1]\times y)=-[S^1]\times\beta y$.

### Example. Suspension at the power relation

At $p=2$ the generator $Q^{n+1}g_n$ in degree $2n+1$ suspends to $Q^{n+1}g_{n+1}=g_{n+1}^2$, so its second suspension vanishes.

At odd primes $Q^1g_1$ and $\beta Q^1g_1$ are both generators, in degrees $2p-1$ and $2p-2$ respectively. The first suspends to $g_2^p$ and the second to $-\beta(g_2^p)=0$.

## Sources

- [May · The homology of $E_\infty$ spaces (1976)](https://www.math.uchicago.edu/~may/BOOKS/homo_iter.pdf) — Part I of Cohen–Lada–May, Theorem 1.1, Definition 2.1, Theorem 4.2, formulas (1)–(2) after Corollary 4.5, and the proof of Theorem 4.2 on p. 45 for the suspension sign.
- [Kuhn · The Whitehead conjecture, the tower of $S^1$ conjecture, and Hecke algebras of type A (2014)](https://arxiv.org/pdf/1308.4441#page=8) — §§2.1–2.3, especially pp. 8–10, for extended powers and primitives.
