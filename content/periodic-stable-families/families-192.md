---
kind: Homotopy groups
objects:
  - sphere
names:
  - 192 periodic families at 2
crossReferenceTitle: Periodic families in $\pi_* \mathbb{S}$ · Families of period 192 at $p=2$
title: Families of period 192 at $p=2$
---

# Families of period 192 at $p=2$

## Result

The classes $\kappa$ and $\bar\kappa$ in stems $14$ and $20$ begin two $v_2$-periodic families detected by $\mathrm{tmf}$. For $x=\kappa$ or $\bar\kappa$ there are classes $x_t$ with $x_0=x$ such that for every $t\ge0$

$$
\begin{gathered}
x_t\in\pi_{|x|+192t}\mathbb S_{(2)},\\
h(x_t)=(\Delta^8)^t h(x)\ne0 .
\end{gathered}
$$ {.primary}

Here $h$ is the $\mathrm{tmf}$-Hurewicz map and $\Delta^8\in\pi_{192}\mathrm{tmf}_{(2)}$. In the mod-two Adams spectral sequence, $\kappa$ and $\bar\kappa$ are detected by $d_0$ and $g$, respectively.

## Details

### Explanation {.explanation}

Let $F=M(8,v_1^8)$ be the cofiber of the degree-$16$ self-map $v_1^8$ of $M(8)$. Since its top cell lies in degree $18$, lifting $\kappa$ and $\bar\kappa$ along the projection $q:F\to\Sigma^{18}\mathbb S$ requires classes in $\pi_{32}F$ and $\pi_{38}F$, respectively. Behrens–Mahowald–Quigley construct such lifts and a self-map $v_2^{32}:\Sigma^{192}F\to F$.

For each of their lifts $\widetilde x$, put $x_t=q_*((v_2^{32})^t\widetilde x)$. After projection to the top cell they identify $h(x_t)$ with $(\Delta^8)^t h(x)$ first modulo higher Adams filtration, then exactly by ruling out the possible higher-filtration terms. Since these images are nonzero, we know that each $x_t$ is nonzero without having to compute the entire stem.

### Example. The next two stems in the families

After one iteration we obtain classes in stems $206$ and $212$ detected in $\mathrm{tmf}$ by $\Delta^8 h(\kappa)$ and $\Delta^8 h(\bar\kappa)$. Here we iterate the degree-$192$ self-map of $M(8,v_1^8)$. If we tried to generate either family by repeated multiplication by a class in the $192$-stem of the sphere, Nishida nilpotence would force all sufficiently late terms to vanish.

## Sources

- [Behrens, Mahowald, and Quigley · The 2-primary Hurewicz image of tmf (2023)](https://arxiv.org/pdf/2011.08956) — Figure 1.1, Theorem 1.2, Corollary 1.7 through Theorem 1.8 and the following discussion, Theorem 6.1, Lemma 7.3, and Corollary 7.16 through Lemma 7.17 on pp. 48–49 of the linked version.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf) — Theorem 1.1.9 for nilpotence.
