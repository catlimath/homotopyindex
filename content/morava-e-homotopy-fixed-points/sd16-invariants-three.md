---
objects:
  - en
  - morava-stabilizer
alsoIn:
  - groups
legacy: proposal
aliases:
  - $\pi_*E_2^{hSD_{16}}$ at $3$ from the action of $SD_{16}$ on Morava $E$-theory coefficients
  - The homotopy ring of $E_2^{hSD_{16}}$ at $p=3$
  - $\pi_*E_2^{hSD_{16}}$ at $p=3$ from the action of $SD_{16}$ on $\pi_*E_2$
  - Restriction and transfer for $Q_8\subset SD_{16}$ at $p=3$
  - Restriction from $E_2^{hSD_{16}}$ to $E_2^{hQ_8}$ at $p=3$
  - Q8 homotopy fixed points of Morava E2 at 3
  - Restriction and transfer between semidihedral and quaternion fixed points
  - Index two norm on the invariant coefficients at height two
names:
  - Homotopy groups of E_2^{hSD16} at 3
  - Semidihedral group invariants of E_2 at 3
  - Restriction from Morava E homotopy fixed points
  - Morava module of E_n homotopy fixed points
index:
  - term: invariant ring
    principal: true
  - homotopy fixed point spectral sequence
  - semidihedral group
kind: Homotopy groups
title: Descent and the image of restriction
---

# Descent and the image of restriction

## Result

Let $E=E_n$ be Morava $E$-theory for the Honda group over $k=\mathbb F_{p^n}$, with $E_*=\pi_* E$. For a finite subgroup $G\subset\mathbb G_n=\mathbb S_n\rtimes\operatorname{Gal}(k/\mathbb F_p)$, the multiplicative homotopy fixed point spectral sequence is

$$
\begin{aligned}
\mathcal E_2^{s,t}&=H^s(G,E_t)\Longrightarrow \pi_{t-s}E^{hG},\\
d_r&\colon\mathcal E_r^{s,t}\longrightarrow\mathcal E_r^{s+r,t+r-1}.
\end{aligned}
$$ {.primary}

Restriction $\pi_t E^{hG}\to E_t$ has image $\mathcal E_\infty^{0,t}\subset E_t^G$, so an invariant unit of degree $t$ gives a period of $E^{hG}$ if it survives. The terms in positive filtration give the associated graded of the kernel of restriction. There may still be additive and multiplicative extensions.

## Details

### Removing the Galois quotient {.paragraph}

Let $G_0=G\cap\mathbb S_n$ be the kernel of the action on $k$. To pass from $G_0$ to $G$ in either group cohomology or homotopy, it suffices to take invariants under the semilinear action of $G/G_0$.

$$
\begin{aligned}
H^s(G,E_t)&\cong H^s(G_0,E_t)^{G/G_0},\\
\pi_* E^{hG}&\cong (\pi_* E^{hG_0})^{G/G_0}.
\end{aligned}
$$

In particular, if $p\nmid |G_0|$, restriction is an isomorphism $\pi_*E^{hG}\cong E_*^G$, even when $p\mid |G|$.

### Explanation {.explanation}

By descent along $W(k^{G/G_0})\to W(k)$, taking $G/G_0$-invariants is exact on semilinear $W(k)$-modules. Consequently both the group extension spectral sequence and the homotopy fixed point spectral sequence for the quotient acting on $E^{hG_0}$ collapse onto filtration zero. When $p\nmid |G_0|$, the higher cohomology of $G_0$ itself vanishes by averaging.

### Example. The Adams summand

At odd $p$ and height one, $E=\mathrm{KU}^\wedge_p$ and $E^{hC_{p-1}}$ is the periodic $p$-complete Adams summand. The [Teichmüller weights](#reference/morava-stabilizer-cyclic?at=en-cyclic-weights) give $\pi_*E^{hC_{p-1}}=\mathbb Z_p[(u^{1-p})^{\pm1}]$ with $|u|=-2$.

### Example. The semidihedral group at $p=3$

At height two, $SD_{16}=\mathbb F_9^\times\rtimes\operatorname{Gal}(\mathbb F_9/\mathbb F_3)$. Write $v_1=u_1u^{-2}$ and $v_2=u^{-8}$. Taking invariants first under $\mathbb F_9^\times$ and then under Frobenius gives

$$
\pi_*E^{hSD_{16}}\cong
\mathbb Z_3[v_1,v_2^{\pm1}]^\wedge_{(3,v_1)}.
$$

The completion is degreewise and the period is $16$.

### Completed Morava homology {.paragraph}

For every finite $G$ one also has an isomorphism of Morava modules

$$
\pi_*L_{K(n)}(E\otimes E^{hG})
\cong \operatorname{Map}_c(\mathbb G_n/G,E_*),
$$

where $(g f)(xG)=g(f(g^{-1}xG))$. Every invariant unit $z\in E_d^G$ gives a degree-$d$ isomorphism of this Morava module, even if $z$ supports a differential. Explicitly, one multiplies pointwise by the function $xG\mapsto x(z)$.

## Sources

- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004#page=18) — (3.10), Remark 3.39, and Remark 4.3.
- [Heard–Mathew–Stojanoska · Picard groups of higher real K-theory spectra at height p−1 (2015)](https://arxiv.org/pdf/1511.08064#page=12) — Proposition 3.6 and proof of Proposition 3.10, for arbitrary height. The invariant formulas follow by descent.
- [Goerss–Henn–Mahowald–Rezk · A resolution of the K(2)-local sphere at the prime 3 (2005)](https://arxiv.org/pdf/0706.2175#page=28) — (2.7) and Remark 3.12(2)–(3).
