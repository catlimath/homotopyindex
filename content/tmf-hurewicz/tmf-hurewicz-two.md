---
objects:
  - tmf-connective
  - sphere
related:
  - sphere-third-stem
mapDisplay: value
arrows:
  - from: sphere
    to: tmf-connective
    role: named
legacy: proposal
names:
  - 2-primary tmf Hurewicz image
  - stable stems detected by tmf at 2
index:
  - term: Hurewicz homomorphism
    principal: true
  - c4-torsion
  - stable Hopf map
aliases:
  - The image of $\pi_k \mathbb{S}\to\pi_k\mathrm{tmf}$ at $p=2$ for $0\le k\le48$
  - The image of $\pi_k\mathbb{S}\to\pi_k\mathrm{tmf}$ at $p=2$ for $0\leq k\leq 48$
kind: Homotopy groups
title: The image in each stem at $p=2$
---

# The image in each stem at $p=2$

## Result

Work at $p=2$ and choose the lift $c_4\in\mathrm{tmf}_8$ of Adams filtration $4$. Let $T_n$ be the $c_4$-power torsion subgroup of $\mathrm{tmf}_n$ unless $n\equiv3\pmod{24}$, in which case we set $T_n=0$. For $n>0$ the image of the unit $h_n\colon\pi_n\mathbb S\to\mathrm{tmf}_n$ is

$$
\operatorname{im}(h_n)=T_n\oplus
\begin{cases}
\mathbb Z/8\{\nu\} & n=3,\\
\mathbb Z/2\{c_4^i\eta^j\} & n=8i+j,\quad i\ge0,\quad j=1,2,\\
0 & \text{otherwise}.
\end{cases}
$$ {.primary}

The classes $c_4^i\eta$ and $c_4^i\eta^2$ are the images of Adams’s classes $\mu_{8i+1}$ and $\mu_{8i+2}$, respectively.

A class $x$ is $c_4$-power torsion precisely when $c_4^2x=0$. For example, $\kappa\in\mathrm{tmf}_{14}$ comes from the sphere because $c_4^2\kappa=0$, even though $c_4\kappa=\epsilon\kappa\ne0$.

## Details

### The $192$-periodic summand {.paragraph}

Write $n=192t+r$ with $t\ge0$ and $0\le r<192$. Multiplication by $(\Delta^8)^t$, where $\Delta^8\in\mathrm{tmf}_{192}$, identifies $T_r$ with $T_n$, and the nonzero groups in the first period are

$$
T_r\cong
\begin{cases}
\mathbb Z/8 & r=20,150,\\
\mathbb Z/4 & r=40,54,60,110,116,130,\\
(\mathbb Z/2)^2 & r=65,105,\\
\mathbb Z/2 &
\begin{aligned}
r={}&6,8,9,14,15,17,21,22,28,\\
&32,33,34,35,39,41,42,45,46,\\
&52,53,57,59,66,68,70,80,85,\\
&90,100,102,104,111,113,117,\\
&118,124,125,128,129,131,135,\\
&136,137,138,142,148,149,153,\\
&155,156,161,162,164.
\end{aligned}
\end{cases}
$$

### Explanation {.explanation}

Bruner, Greenlees, and Rognes denote $c_4$ and $\Delta^8$ by $B$ and $M$, respectively. Their Table 8.1 gives the $c_4$-power torsion in the first period, from which we omit the stems congruent to $3$ modulo $24$. Multiplication by $\Delta^8$ carries this torsion isomorphically to the next period.

In the sphere, Behrens, Mahowald, and Quigley realize the periodic families mapping to these summands using a $v_2^{32}$ self-map of the generalized Moore spectrum $M(8,v_1^8)$. The full Hurewicz image is not closed under multiplication by $\Delta^8$. For instance, $\nu$ comes from the sphere but $\Delta^8\nu$ does not.

### Example. Two classes of order two in stem $25$

Of the two basis elements $c_4^3\eta$ and $\eta_1$ of $\mathrm{tmf}_{25}$ over $\mathbb F_2$, only $c_4^3\eta$ comes from the sphere. Here $\eta_1$ is detected by $\eta\Delta$ in the elliptic spectral sequence.

### Example. Stem $65$

Let $\nu_2$ generate $\mathrm{tmf}_{51}\cong\mathbb Z/8$. Neither $\eta_1$ nor $\nu_2$ comes from the sphere, but $\eta_1\bar\kappa^2$ and $\nu_2\kappa$ form a basis of $T_{65}$ over $\mathbb F_2$. Together with $c_4^8\eta$ they generate the image of order $8$.

## Sources

- [Behrens, Mahowald, and Quigley · The 2-primary Hurewicz image of tmf (2023)](https://arxiv.org/pdf/2011.08956#page=4) — Equation (1.1), Figure 1.1, Theorem 1.2 and the preceding conventions, the paragraph after Corollary 1.5, Proposition 1.6, and Theorem 1.8.
- [Bruner, Greenlees, and Rognes · The local cohomology spectral sequence for topological modular forms (2022)](https://arxiv.org/pdf/2107.02272#page=27) — Theorems 8.2 and 8.4, Table 8.1, and Remark 8.12. The orders above follow by omitting the degrees $3\bmod24$.
