---
title: 'Mod-$p$ homology and the Pontryagin product for finite abelian groups'
kind: Homology
objects: [finite-abelian, bcp, hf]
related: [bcp-hf-homology, finite-abelian-mod-p-cohomology]
names:
  - mod p Pontryagin algebra of a finite abelian group
  - mod p homology of finite abelian groups
  - H_*(BA; F_p) finite abelian
index:
  - divided power algebra
---

# $H_*(BA;\mathbb F_p)$ for finite abelian $A$

## Result

Let $A$ be a finite abelian group with $p$-primary subgroup $\prod_{i=1}^r C_{p^{a_i}}$. For the product induced by addition on $A$,
$$H_*(BA;\mathbb F_p)\cong\bigotimes_{i=1}^r
\begin{cases}
\Gamma_{\mathbb F_2}(e_i)&p^{a_i}=2,\\
\Lambda_{\mathbb F_p}(e_i)\otimes\Gamma_{\mathbb F_p}(b_i)&p^{a_i}>2,
\end{cases}
\qquad |e_i|=1,\quad |b_i|=2.$$ {.primary}

Here $\Gamma$ denotes the [divided power algebra](#reference/homology-bcp?at=bcp-hf-homology). On the $i$th cyclic factor, let $x_i$ be reduction modulo $p$ and $z_i=c_1(L_i)\bmod p$ for the character $L_i$ sending $1$ to $\exp(2\pi\sqrt{-1}/p^{a_i})$. With respect to the [dual basis](#reference/finite-abelian-mod-p?at=finite-abelian-mod-p-cohomology) we have, for $j\ge0$,
$$\begin{aligned}
\gamma_j(e_i)&=(x_i^j)^\vee && p^{a_i}=2,\\
\gamma_j(b_i)&=(z_i^j)^\vee,\qquad e_i\gamma_j(b_i)=(x_i z_i^j)^\vee && p^{a_i}>2.
\end{aligned}$$

## Details

### Explanation {.explanation}

Both $x_i$ and $z_i$ are primitive under addition on each cyclic factor. Dualizing gives the [homology rings of the cyclic factors](#reference/homology-bcp?at=bcp-hf-homology), and the Künneth isomorphism gives their graded tensor product.

### The diagonal

The diagonal $\Delta\colon BA\to BA\times BA$ induces the coproduct
$$\begin{aligned}
\Delta_*(e_i)&=e_i\otimes1+1\otimes e_i,\\
\Delta_*\gamma_j(u)&=\sum_{a+b=j}\gamma_a(u)\otimes\gamma_b(u),
\end{aligned}$$ {.computation}
where $u=e_i$ for $p^{a_i}=2$ and $u=b_i$ for $p^{a_i}>2$.

### Explanation {.explanation}

The coproduct is dual to cup product on each cyclic factor and preserves the Pontryagin product.

## Sources

- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the following paragraphs (p. 5): $H^*(B\mathbb Z/n;\mathbb Z)=\mathbb Z[y]/(ny)$, the mod-$p$ rings of $B\mathbb Z/p^r$, and the Bockstein ($\beta x=y$ for $r=1$, $\beta x=0$ for $r>1$).
- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, Examples 2.4(1)–(3), p. 4: $B(G\times H)\simeq BG\times BH$ and the Künneth formula for $(\mathbb Z/p)^n$.
- [Hatcher · Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) — Theorem 3.15: the cross product is a ring isomorphism when one factor has finitely generated free cohomology over the coefficient ring.
