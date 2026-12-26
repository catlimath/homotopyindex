---
kind: Coefficients
objects:
  - c2-bredon
index:
  - transfer
names:
  - Restriction and transfer for RO(C2)-graded coefficients
title: Restriction and transfer for $C_2$
---

# Restriction and transfer for $C_2$

## Result

In bidegree $(p,q)$ the representation is $(p-q)+q\sigma$, where $\sigma$ is the sign representation. For $R=\mathbb Z$ or $\mathbb F_2$, we have $H^{*,*}_{C_2}(C_2/e;\underline R)=R[t^{\pm1}]$, where $t$ is the class of degree $(0,1)=\sigma-1$ given by the nonequivariant identification $\sigma\cong\mathbb R$. The nonidentity Weyl element sends $t$ to $-t$, and restriction from the point to the free orbit is given by

$$
\begin{aligned}
\operatorname{res}\colon H^{*,*}_{C_2}(*;\underline R)&\longrightarrow R[t^{\pm1}]\\
\rho&\longmapsto 0\\
x&\longmapsto t^2\\
2/x^n&\longmapsto 2t^{-2n}\\
\tau&\longmapsto t.
\end{aligned}
$$ {.primary}

Here $x$ and $2/x^n$ for $n\ge1$ belong to the [integral ring](#reference/equivariant-ordinary-coefficients?at=c2-integral-coefficients) $M$, $\tau$ belongs to the [mod-two ring](#reference/equivariant-ordinary-coefficients?at=c2-mod-two-coefficients) $M_2$, and $\rho$ is the Euler class in both. The classes $\mu\in M^{0,-3}$ and $\theta\in M_2^{0,-2}$ are the unique nonzero elements in their respective groups. All classes with numerator $\mu$ or $\theta$ restrict to zero.

## Details

### Transfer from the free orbit {.paragraph}

For $j\ge0$ and $n\ge1$ the nonzero transfers are

$$
\begin{aligned}
\operatorname{tr}_{\mathbb Z}\colon \mathbb Z[t^{\pm1}]&\longrightarrow H^{*,*}_{C_2}(*;\underline{\mathbb Z})\\
t^{2j}&\longmapsto 2x^j\\
t^{-2n}&\longmapsto 2/x^n\\
t^{-3-2j}&\longmapsto \mu/x^j\\[4pt]
\operatorname{tr}_{\mathbb F_2}\colon \mathbb F_2[t^{\pm1}]&\longrightarrow H^{*,*}_{C_2}(*;\underline{\mathbb F}_2)\\
t^{-2-j}&\longmapsto \theta/\tau^j.
\end{aligned}
$$ {.computation}

### Explanation {.explanation}

Since the nonidentity Weyl element acts on $S^\sigma$ by reflection, we have $\operatorname{res}\operatorname{tr}(t^q)=(1+(-1)^q)t^q$. For even $q$, this determines the integral transfer of $t^q$, since restriction is injective on $M^{0,q}$.

Smashing the cofiber sequence $C_{2+}\to S^0\to S^\sigma$ with $H\underline R$ identifies the image of transfer in each degree with the kernel of multiplication by $\rho$. In bidegree $(0,q)$, this kernel is either zero or cyclic of order two when $q$ is odd or the coefficients are mod two. Whenever it is nonzero, $\operatorname{tr}(t^q)$ must generate it.

### Example. Weight $-2$

With integral coefficients, restriction sends the generator $2/x$ to $2t^{-2}$, while transfer is an isomorphism sending $t^{-2}$ to $2/x$. Reducing modulo two gives $\operatorname{res}(\theta)=0$ and $\operatorname{tr}(t^{-2})=\theta$.

## Sources

- [Dugger · An Atiyah–Hirzebruch spectral sequence for $KR$-theory (2003)](https://arxiv.org/pdf/math/0304099#page=8) — Theorem 2.8(c–d), Corollary 2.12(b), and Appendix B.1.
- [May · A structure theorem for $RO(C_2)$-graded Bredon cohomology (2019)](https://arxiv.org/pdf/1804.03691#page=7) — Lemma 3.1 on mod-two restriction.
- [Sikora · On the $RO(Q)$-graded coefficients of Eilenberg–MacLane spectra (2022)](https://arxiv.org/pdf/2105.09768v2#page=7) — the transfer formulas follow from the exact sequence in Lemma 3.1 and the coefficient rings in Theorems 7.4 and 10.2.
