---
title: 'H^*(BA;F_p) for a finite abelian group A'
display: '$H^*(BA;\mathbb F_p)$, $A$ finite abelian'
kind: Cohomology
objects: [finite-abelian, bcp, hf]
related: [finite-abelian-mod-p-homology, bcp-hf-cohomology, lens-ordinary-cohomology, elementary-abelian-two-integral]
aliases:
  - 'mod p cohomology of a finite abelian group'
  - 'H^*(BC_m;F_p)'
  - 'H^*(BZ/p^r;F_p)'
  - 'mod p cohomology of BZ/p^r'
  - 'H^*(B(Z/p)^r;F_p)'
  - 'H^*((Z/p)^n;F_p)'
  - 'cohomology of elementary abelian p-group'
  - 'B(C_p)^r versus BC_{p^r}'
family: {space: finite-abelian, theory: hf, variance: Cohomology, primes: all, degrees: all}
names:
  - Bockstein on the cohomology of a cyclic p power group
  - H^*(BA; F_p) finite abelian
  - mod p cohomology ring of a finite abelian group
index:
  - Bockstein homomorphism
  - Künneth theorem
  - first Chern class
---

# Cyclic factors and the Bockstein

## Result

Let $A$ be a finite abelian group with $p$-primary subgroup $\prod_{i=1}^r C_{p^{a_i}}$. Let $x_i\in H^1(BA;\mathbb F_p)$ be reduction modulo $p$ on the $i$th factor and $z_i\in H^2(BA;\mathbb F_p)$ the reduction of the first Chern class of its character $1\mapsto\exp(2\pi\sqrt{-1}/p^{a_i})$. Then
$$H^*(BA;\mathbb F_p)\cong\bigotimes_{i=1}^r
\begin{cases}
\mathbb F_2[x_i]&p^{a_i}=2,\\
\Lambda_{\mathbb F_p}(x_i)\otimes\mathbb F_p[z_i]&p^{a_i}>2.
\end{cases}$$ {.primary}
For $p^{a_i}=2$ one has $z_i=x_i^2$. The Bockstein for $0\to\mathbb F_p\to\mathbb Z/p^2\to\mathbb F_p\to0$ is the graded derivation given by
$$\beta x_i=\begin{cases}z_i&a_i=1,\\0&a_i>1,\end{cases}
\qquad \beta z_i=0.$$ {.computation}

## Details

### Explanation {.explanation}

The prime-to-$p$ part has trivial reduced mod-$p$ cohomology by transfer. The result follows by Künneth from the [cyclic calculation](#reference/cohomology-bcp?at=bcp-hf-cohomology). For $a_i>1$ the class $x_i$ lifts to a homomorphism with values in $\mathbb Z/p^2$.

## Sources

- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the following paragraphs (p. 5): $H^*(B\mathbb Z/n;\mathbb Z)=\mathbb Z[y]/(ny)$, the mod-$p$ rings of $B\mathbb Z/p^r$, and the Bockstein ($\beta x=y$ for $r=1$, $\beta x=0$ for $r>1$).
- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, Examples 2.4(1)–(3), p. 4: $B(G\times H)\simeq BG\times BH$ and the Künneth formula for $(\mathbb Z/p)^n$.
- [Hatcher · Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) — Theorem 3.15: the cross product is a ring isomorphism when one factor has finitely generated free cohomology over the coefficient ring.
