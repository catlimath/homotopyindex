---
kind: Homotopy groups
aliases:
  - Integer-graded differentials for $E_2^{hC_4}$ at $p=2$
  - C4 HFPSS differentials on height two Morava E-theory
  - d_3 d_5 d_7 d_11 d_13 for E_2^{hC_4}
  - periodicity generator for E2 hC4
objects:
  - morava-stabilizer
  - en
names:
  - Periods of Morava E homotopy fixed points at 2
  - Vanishing lines in the Morava E homotopy fixed point spectral sequence
  - name: Periods for C4 and Q8 at height two
    heading: Example. Height two
title: Periods and vanishing lines for finite subgroups at $p=2$
---

# Periods and vanishing lines for finite subgroups at $p=2$

## Result

Let $G\subset\mathbb G_n$ be finite, put $G_0=G\cap\mathbb S_n$, and choose a Sylow $2$-subgroup $H$ of $G_0$. At $p=2$ a period of $E_n^{hG}$ is

$$
[G_0:H]\cdot
\begin{cases}
2&H=1,\\
2^{n+r+1}&H=C_{2^r},\quad r\ge1,\\
2^{n+4}&H=Q_8.
\end{cases}
$$ {.primary}

The formula applies to every form of Morava $E$-theory admitting the action, with no additional factor of $[G:G_0]$ for the Galois quotient. In general it leaves open whether the period is minimal.

## Details

### Vanishing line {.paragraph}

For $H\ne 1$ let

$$
N=\begin{cases}
2^{n+r}-2^r+1&H=C_{2^r},\\
2^{n+3}-9&H=Q_8,\quad n\equiv2\pmod{4}.
\end{cases}
$$

The homotopy fixed point spectral sequence stabilizes at $\mathcal E_{N+1}=\mathcal E_\infty$, with $\mathcal E_\infty^{s,t}=0$ for $s\ge N$. If $H=1$ it collapses onto filtration zero at $\mathcal E_2$.

### Example. Height two

Inside $\mathbb S_2$, the [central involution](#reference/morava-e-homotopy-fixed-points?at=e3-c2-differentials), the [cyclic group of order four](#reference/morava-stabilizer-cyclic?at=e2-c4-cohomology-two), and the quaternion group $Q_8$ give periods $16,32,64$, respectively. For $C_4$ in the signed orbit model, $\Delta_1=(r_{1,0}r_{1,1})^2$ has degree eight and $\Delta_1^4$ detects the periodicity class. The [Picard group calculation](#reference/tmf-picard-groups?at=e2-c4-picard-mackey) also gives the effect of suspending by a $C_4$-representation.

For $G_{24}=Q_8\rtimes C_3$ the period is $3\cdot64=192$, and it remains $192$ for the Galois extension $G_{48}$. For $Q_8$, $G_{24}$, and $G_{48}$ only filtrations $s<23$ contribute to homotopy. For $E_2^{hG_{48}}\simeq L_{K(2)}\mathrm{TMF}$ the periodicity generator is detected by $\Delta^8$, where $\Delta$ is the degree-$24$ discriminant.

### Example. Height four

For $C_4\subset\mathbb S_4$ we obtain period $128$ and vanishing for $s\ge61$, and for $C_8$ we obtain period $256$ and vanishing for $s\ge121$. Adjoining a commuting $C_3$ to $C_4$ gives period $384$ for $C_{12}$.

## Sources

- [Duan–Hill–Li–Liu–Shi–Wang–Xu · Periodicity and finite complexity in higher real K-theories (2025)](https://arxiv.org/pdf/2512.01161#page=3) — preprint, Definition 1.2 and Theorem A, Lemmas 2.11–2.12, and Remark 2.13.
- [Duan–Li–Shi · Vanishing lines in chromatic homotopy theory (2024)](https://arxiv.org/pdf/2204.08600#page=16) — Definition 1.1 and Theorem A for cyclic $H$. Lemma 6.2 and the proof of Theorem 6.1 pass the bound from $H$ to $G$ by restriction, transfer, and Galois descent. See also §1.3 and Example 6.9.
- [Beaudry–Bobkova–Hill–Stojanoska · Invertible K(2)-local E-modules in C₄-spectra (2021)](https://arxiv.org/pdf/1901.02109#page=18) — Remark 5.2.
- [Duan–Kong–Li–Lu–Wang · RO(G)-graded homotopy fixed point spectral sequence for height 2 Morava E-theory (2024)](https://arxiv.org/pdf/2209.01830#page=21) — Theorem C and Theorem 4.8(2) for the improved quaternionic bound. Theorems A–B, Table 8, and Figures 9–10 for the height-two calculations with $Q_8$ and $G_{24}$.
- [Bobkova–Goerss · Topological resolutions in K(2)-local homotopy theory at the prime 2 (2018)](https://arxiv.org/pdf/1610.00158#page=25) — Proposition 2.18 for $\Delta^8$.
- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004#page=43) — Remark 5.16 for $L_{K(2)}\mathrm{TMF}$.
