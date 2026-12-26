---
kind: Homotopy groups
objects:
  - moore
  - kn
names:
  - K(2) local Moore spectrum at 3
crossReferenceTitle: $E(2)$- and $K(2)$-localizations of $\mathbb{S}/p$ and $\mathbb{S}/(p,v_1^N)$ · $V(0)$ at $p=3$
title: $V(0)$ at $p=3$
---

# $V(0)$ at $p=3$

## Result

For $V(0)=\mathbb S/3$ the two localizations differ additively in the same way as at larger odd primes. Let $A=\mathbb F_3[v_1]\{1,\alpha\}$ and let $A^-$ consist of the strictly negative powers of $v_1$ on these two generators, where $|v_1|=4$ and $|\alpha|=3$. As graded vector spaces we have

$$
\begin{aligned}
\pi_*L_{K(2)}V(0)&\cong A\oplus\Sigma^{-1}A\oplus T,\\
\pi_*L_{E(2)}V(0)&\cong A\oplus\Sigma^{-2}A^-\oplus T.
\end{aligned}
$$ {.primary}

Here $T$ is the $v_1$-torsion subspace of the $K(2)$-local Adams–Novikov $E_\infty$ given in the [generator and relation tables of Henn, Karamanov, and Mahowald](https://arxiv.org/pdf/0811.0235#page=5), Theorem 1.8. Their four unbounded $v_1$-towers start at $1$, $\alpha(\mathbb G_2^1)$, and their $\zeta$ translates. With $\zeta$ normalized as in the remark following Theorem 1.7, the image of the spherical class $\alpha_1$ is detected by $\alpha=\alpha(\mathbb G_2^1)-v_1\zeta$.

## Details

### Reading the tables {.paragraph}

Each row gives a cyclic module over $\mathbb F_3[v_1,\beta]\otimes\Lambda(\zeta)$. In counting classes in a given stem, include the relations following the rows and use the degrees
$$
\begin{aligned}
|\Delta_k|&=24k,& |\bar\Delta_k|&=24k-3,\\
|b_r|&=8r-1,&|\bar b_r|&=8r-2
\end{aligned}
$$
for odd $r$. The degrees of $\widetilde\alpha,\beta,\zeta$ are $11,10,-1$, respectively, and $\Sigma^{48}$ raises the stem by $48$. Every factor in the name of a generator contributes to its degree, even when the corresponding product vanishes.

### Explanation {.explanation}

Since $3$ kills the identity of $V(0)$, we can recover the additive groups from the associated graded. In the chromatic fracture square the two groups we need to compare map to
$$
\pi_*L_{E(1)}L_{K(2)}V(0)\cong
\mathbb F_3[v_1^{\pm1}]\{1,\alpha,\zeta,\alpha\zeta\}.
$$
The map from $L_{K(2)}V(0)$ inverts $v_1$ on the associated graded, so its image consists of the four nonnegative towers. Indeed, a class mapping to zero on the associated graded cannot reappear in higher filtration, since the localized spectral sequence has only filtrations $0,1,2$ and internal degrees divisible by four.

The image from $L_{E(1)}V(0)$ consists of all powers of $v_1$ on $1,\alpha$. Thus the two images intersect in $A$, while the kernel on the $K(2)$-local side contributes $T$. Modulo the sum of the images we are left with the negative powers on $\zeta,\alpha\zeta$. Since $\zeta$ has degree $-1$ and the boundary lowers degree once more, these give $\Sigma^{-2}A^-$.

### A hidden $v_1$ extension {.paragraph}

The class $[\Delta_1\alpha(\mathbb G_2^1)]$ in stem $27$ is killed by $v_1$ in $E_\infty$. Every lift to homotopy has nonzero $v_1$ multiple. Thus the tables alone do not give the kernel and cokernel of $v_1$ in homotopy.

### Explanation {.explanation}

The [table for $V(1)$](#reference/height-two-finite-spectra?at=k2-v1-three) gives $\pi_{32}L_{K(2)}V(1)=0$. The cofiber sequence of $v_1$ gives the exact sequence
$$
0\longrightarrow \pi_{27}L_{K(2)}V(0)
  \xrightarrow{v_1} \pi_{31}L_{K(2)}V(0).
$$
In particular, multiplication by $v_1$ is injective in stem $27$.

## Sources

- [Henn, Karamanov, and Mahowald · The homotopy of the $K(2)$-local Moore spectrum at the prime 3 revisited (2013)](https://arxiv.org/pdf/0811.0235#page=5) — Theorems 1.1–1.2 and 1.7–1.8, the remark after Theorem 1.7 for the sign, and Corollary 7.2. The remarks after Theorem 1.8 give the hidden extension on p. 6 and discuss a $d_9$ discrepancy on p. 7.
- [Goerss, Henn, and Mahowald · The rational homotopy of the $K(2)$-local sphere and the chromatic splitting conjecture for the prime 3 and level 2 (2014)](https://arxiv.org/pdf/1210.7031#page=11) — Proposition 5.2, Lemma 5.3, and Proposition 5.4. The comparison of the two graded groups follows by chromatic fracture.
