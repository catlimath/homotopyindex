---
title: 'H^*(BC_{p^r};\mathbb F_p)'
display: '$H^*(BC_{p^r};\mathbb F_p)$'
kind: Cohomology
objects: [bcp, cochains-bcp, hf]
aliases:
  - 'mod p cohomology of BCp'
  - 'H^*(BC_p; F_p)'
family: {space: bcp, theory: hf, variance: Cohomology, primes: all, degrees: all}
names:
  - mod 2 cohomology of BC_4
  - 'H^*(BC_p;\mathbb F_p)'
  - 'mod p cohomology of BC_{p^r}'
  - mod p cohomology of BC_p
  - mod 2 cohomology of BC2
  - mod p cohomology of the cyclic group C_p
index:
  - Bockstein homomorphism
---

# Ordinary mod-$p$ cohomology

## Answer

The degree-one class squares to zero except for $C_2$.

## Result

Let $s\in H^1(BC_{p^r};\mathbb F_p)$ be reduction modulo $p$ and let $z=c_1(L)\bmod p$ for a faithful character line $L$. Then
$$H^*(BC_{p^r};\mathbb F_p)\cong\begin{cases}\Lambda(s)\otimes\mathbb F_p[z]&p^r>2,\\\mathbb F_2[s]&p^r=2,\end{cases}\qquad |s|=1,\quad |z|=2.$$
For $C_2$ we have $z=s^2$. The [mod-$p$ Bockstein](#reference/cohomology-bcp?at=bcp-general-cohomology&heading=The+mod-%24p%24+Bockstein) $\beta(s)$ generates $H^2$ for $r=1$ and vanishes for $r>1$.

## Sources

- [Totaro · Group Cohomology and Algebraic Cycles](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the following discussion (p. 5): cyclic groups, ring structure, and Bockstein.
