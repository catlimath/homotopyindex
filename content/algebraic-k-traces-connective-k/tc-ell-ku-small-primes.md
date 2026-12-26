---
kind: Homotopy groups
browse: trace
title: TC of the Adams summand and ku at small primes
aliases:
  - $\ell$ and $ku$ at $p=3$ and syntomic cohomology at $p=2$
crossReferenceTitle: TC of the Adams summand and ku at small primes
objects:
  - ku-connective
  - ell
  - v-one
names:
  - TC(ku) at p=3
  - TC of the Adams summand at 3
  - name: syntomic cohomology of ku at 2
    heading: Syntomic cohomology at $p=2$
---

# $\ell$ and $ku$ at $p=3$ and syntomic cohomology at $p=2$

## Result

At $p=3$ the Smith–Toda complex $V(1)=\mathbb S/(3,v_1)$ admits a $v_2^9$ self-map of degree $144$. With $\mathrm{TC}$ taken $3$-complete, the $V(1)$-homotopy groups of $\mathrm{TC}(\ell)$ and $\mathrm{TC}(ku)$ are free over $\mathbb F_3[v_2^9]$ with ranks

$$
\begin{aligned}
\operatorname{rank}_{\mathbb F_3[v_2^9]}
 V(1)_*\mathrm{TC}(\ell)&=144,\\
\operatorname{rank}_{\mathbb F_3[v_2^9]}
 V(1)_*\mathrm{TC}(ku)&=288.
\end{aligned}
$$ {.primary}

The calculation for $ku$ is due to Schrimpel (December 2026 preprint). At this prime we use $v_2$ and the higher Bott element to describe shifts in the motivic associated graded, without assuming that either acts on $V(1)$-homotopy.

## Details

### Generator degrees at $p=3$ {.paragraph}

To find the generator degrees, evaluate the [basis for $\ell$](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1) and the [basis for $ku$](#reference/algebraic-k-traces-connective-k?at=k-ku-higher-bott) at $p=3$. For $ku$ this leaves only $i=0$ in the third summand, and the fourth consists of $t^6\lambda_2$ and its $\lambda_1$ multiple. Each list has $16$ entries. Each occurrence of a degree $q$ gives free generators over $\mathbb F_3[v_2^9]$ in degrees

$$
\begin{aligned}
\ell:\quad &q+16j,\qquad 0\le j<9,\\
ku:\quad &q+8j,\qquad 0\le j<18.
\end{aligned}
$$

In Schrimpel's notation the degree-eight class is $b_1$, $a_0$ is written $du$, and $\lambda_2$ agrees with $b_1a_1$ up to a unit. In the associated graded, $b_1^2$ is a nonzero scalar multiple of $v_2$.

### The trace at $p=3$ {.paragraph}

For both $R=\ell$ and $R=ku$, the cyclotomic trace from $V(1)_*K(R^\wedge_3)$ has cokernel $\mathbb F_3$ in degree $-1$. Thus the free generators of $V(1)_*K(R^\wedge_3)$ have the degrees listed above with the single occurrence of $-1$ replaced by $143$. In addition there is one copy of $\mathbb F_3$ in degree $3$ killed by $v_2^9$, namely the kernel of the trace.

### Explanation {.explanation}

For $\ell$, Hahn–Raksit–Wilson compute the mod-$(3,v_1)$ syntomic cohomology as a free $\mathbb F_3[v_2]$-module and prove that the motivic spectral sequence collapses. Schrimpel proves the corresponding collapse for $ku$ with polynomial generator $b_1$. A period of length $144$ contains nine shifts by $|v_2|=16$ or eighteen by $|b_1|=8$, giving ranks $16\cdot9$ and $16\cdot18$, respectively. Since $v_2^9$ is realized by a self-map, we can lift these bases over $\mathbb F_3[v_2^9]$ to homotopy.

The trace calculation for $\ell^\wedge_3$ follows from that for $ku^\wedge_3$ by taking invariants under the Adams operation of order two. Taking invariants is exact since $2$ is invertible, and the action on the trace cofiber $\Sigma^{-1}\mathbb Z_3$ is trivial by naturality over $\pi_0$. Thus both the kernel and the cokernel survive passage to invariants. The cokernel in degree $-1$ accounts for the shift of one free generator by a full period. For $ku$, Schrimpel lists the eighteen shifts starting with $\partial b_1$ in place of $\partial$. The degrees $7+8j$ for $0\le j<18$ replace $-1$ by $143$ and leave the other seventeen degrees unchanged.

### Syntomic cohomology at $p=2$ {.paragraph}

At $p=2$ we have $\ell=ku_{(2)}$. The [Adams summand basis](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1) evaluated at $p=2$ gives a basis for the mod-$(2,v_1)$ syntomic cohomology

$$
\pi_*\big((\operatorname{gr}_{\mathrm{mot}}^*
  \mathrm{TC}(\ell))/(2,v_1)\big)
$$

as a free $\mathbb F_2[v_2]$-module of rank $12$, with $|v_2|=6$. The Adams weight of a class in degree $q$ and graded piece $m$ is $2m-q$. We can read it off by counting the occurrences of $\partial,\lambda_1,\lambda_2$ in the name of the basis element. This calculation takes place in the motivic associated graded. There is no Smith–Toda complex $\mathbb S/(2,v_1)$ realizing these coefficients.

## Sources

- [Hahn, Raksit, and Wilson · A motivic filtration on the topological cyclic homology of commutative ring spectra (preprint, 2025)](https://arxiv.org/pdf/2206.11208#page=8) — Theorem 1.4.1, Definition 1.4.2, Corollary 1.4.3, and the diagram after Theorem 6.0.4. Product degrees follow the diagrams and the degrees of the factors.
- [Schrimpel · The mod $(p,v_1)$ syntomic cohomology of $ku$ (preprint, 2026)](https://arxiv.org/pdf/2612.08918#page=17) — Theorem 6.4, Corollary 6.5 with the following remarks, and Theorem 6.6.
- [Ausoni · Topological Hochschild homology of connective complex $K$-theory (2005)](https://www.math.univ-paris13.fr/~ausoni/papers/thhku.pdf#page=5) — Theorems 1.5 and 10.2 for descent at odd primes.
