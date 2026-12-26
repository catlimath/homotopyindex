---
crossReferenceTitle: The Picard group of $E_2^{hC_4}$ at $p=2$
kind: Picard groups
browse: functors
objects:
  - en
  - kn
  - morava-stabilizer
aliases:
  - Pic(E_2^{hC_4}) at 2
  - height two C4 Picard Mackey functor
  - restriction and norm on the Picard group of E2 hC4
  - C4 representation suspensions in Morava E-theory
  - Picard norm from C2 to C4 at height 2
  - H^1(C4; E_0^times) at height 2
  - Restriction and norm for $\operatorname{Pic}(E_2^{hC_4})$ at $p=2$
related:
  - real-morava-e-picard-duality-two
  - e2-c4-cohomology-two
  - finite-fixed-point-periods
names:
  - Norm and restriction in Pic(E_2^{hC4})
  - Picard Mackey functor for E_2 with C4 action
index:
  - representation sphere
  - term: norm map
    principal: true
  - Mackey functor
  - sign representation
title: The $C_4$-action at height two and $p=2$
---

# The $C_4$-action at height two and $p=2$

## Result

Let $E$ be Morava $E$-theory over $\overline{\mathbb F}_2$ for a height-two formal group defined over $\mathbb F_2$. Fix an automorphism of order four generating $C_4$, with square $[-1]$. For $H\subseteq C_4$ write $P_H$ for the Picard group of $K(2)$-local $E^{hH}$-modules and $s_H=[\Sigma E^{hH}]$.

Up to suspension there are two invertible modules over $E^{hC_4}$, the ring itself and $Q=(E\otimes S^{7+\sigma})^{hC_4}$, where $\sigma$ is the sign representation of $C_4/C_2$.
$$
\begin{aligned}
P_{C_4}&\cong\mathbb Z/32\{s_{C_4}\}\oplus\mathbb Z/2\{[Q]\},\\
P_{C_2}&\cong\mathbb Z/16\{s_{C_2}\},\\
P_1&\cong\mathbb Z/2\{s_1\}.
\end{aligned}
$$ {.primary}

## Details

### Restriction and norm {.paragraph}

In these coordinates, extension of scalars and the module norm are given by
$$
\begin{aligned}
\operatorname{res}^{C_4}_{C_2}(a,b)&=a+8b\pmod{16},\\
N_{C_2}^{C_4}(c)&=(26c\bmod32,\,c\bmod2),\\[3pt]
\operatorname{res}^{C_2}_1(c)&=c\bmod2,\\
N_1^{C_2}(d)&=0.
\end{aligned}
$$ {.computation}

Since $\sigma$ restricts to the trivial line on $C_2$, the extension of scalars of $Q$ is $\Sigma^8 E^{hC_2}$.

### Representation suspensions {.paragraph}

Let $\lambda$ be the real plane on which a generator rotates by $\pi/2$. The class of $(E\otimes S^V)^{hC_4}$ is given by
$$
\begin{aligned}
J\colon RO(C_4)&\longrightarrow P_{C_4}\\
\mathbb Z\{1,\sigma,\lambda\}&\longrightarrow\mathbb Z/32\oplus\mathbb Z/2\\
d+e\sigma+f\lambda&\longmapsto(d-7e+6f,\,e+f).
\end{aligned}
$$ {.computation}

### Explanation {.explanation}

Since $J(7+\sigma)=[Q]$, we have $J(\sigma)=(-7,1)$. The regular representation $1+\sigma+\lambda$ maps to zero, giving $J(\lambda)=(6,1)$. Induction of the trivial line from $C_2$ gives $1+\sigma$, so the norm of a single suspension is $J(1+\sigma)=(26,1)$.

### Example. Changing the grading

Since $J(2-2\sigma)=(16,0)$, in the cofree $C_4$-spectrum $E$ we have
$$
\pi^{C_4}_{k+2-2\sigma} E\cong\pi_{k+16}(E^{hC_4}).
$$
For $V=d+e\sigma+f\lambda$, the homotopy fixed point spectral sequence in degrees $*+V$ is an integer shift of the one in degrees $*$ if $e+f$ is even, and of the one in degrees $*+1-\sigma$ if $e+f$ is odd.

### Semilinear actions on a line {.paragraph}

For comparison, the free rank-one $E_0$-modules with semilinear $H$-action are classified by
$$
H^1(H;E_0^\times)\cong
\begin{cases}
\mathbb Z/4&H=C_4,\\
\mathbb Z/2&H=C_2,\\
0&H=1.
\end{cases}
$$
In both nontrivial groups the generator is the class of $\pi_2E$. Restriction from $C_4$ to $C_2$ is reduction modulo $2$, and transfer sends $1$ to $2$.

## Sources

- [Beaudry–Bobkova–Hill–Stojanoska · Invertible K(2)-local E-modules in C₄-spectra (2020)](https://arxiv.org/pdf/1901.02109#page=3) — Theorem 1.1 and §3 for the Picard groups, restriction, and norm. For representation suspensions and changes of grading see Propositions 4.4, 4.5, and 4.7 and Remark 4.9. For semilinear lines see (6.1), Proposition 6.1, Corollary 6.3, and the diagram on p. 54.
