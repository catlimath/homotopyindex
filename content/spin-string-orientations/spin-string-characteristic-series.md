---
kind: Orientation
objects:
  - mspin
  - mstring
  - ko-connective
  - tmf-connective
names:
  - Characteristic series for spin and string orientations
  - E infinity orientations of ko and tmf
title: Characteristic series of $E_\infty$ orientations
---

# Characteristic series of $E_\infty$ orientations

## Result

Write $Q(x)$ for the contribution of a pair of tangent roots $\pm x$ to a genus. On string bundles $\sum_i x_i^2=p_1=0$, so we normalize the string series by setting the quadratic term of $\log Q(x)$ to zero. For $E_\infty$ orientations $\mathrm{MSpin}\to\mathrm{KO}$ and $\mathrm{MString}\to\mathrm{tmf}$ the possible series are

$$
\begin{aligned}
\mathrm{Spin}\colon\quad
\log Q(x)&=2\sum_{k\ge2}\left(-\frac{B_k}{2k}+a_k\right)\frac{x^k}{k!},\\
\mathrm{String}\colon\quad
\log Q(x)&=2\sum_{k\ge4}(1+b_k)G_k\frac{x^k}{k!}.
\end{aligned}
$$ {.primary}

Here both sums run over even $k$, the $B_k$ are Bernoulli numbers with $B_2=1/6$, and we normalize the Eisenstein series by $G_k(q)=-B_k/(2k)+\sum_{n\ge1}(\sum_{d\mid n}d^{k-1})q^n$.

The $a_k$ and $b_k$ must be integers. For each prime $p$ there must be a $\mathbb Z_p$-valued measure on $U_p=\mathbb Z_p^\times/\{\pm1\}$, denoted $\mu_p$ in the spin case and $\lambda_p$ in the string case, satisfying the corresponding identities simultaneously for all even $k$ in the indicated range.

$$
\begin{aligned}
\mathrm{Spin}\colon\quad
 (1-p^{k-1})a_k&=\int_{U_p} t^k\,d\mu_p(t) && (k\ge2),\\
\mathrm{String}\colon\quad
 b_k&=\int_{U_p} t^k\,d\lambda_p(t) && (k\ge4),\\
 0&=\int_{U_p}1\,d\lambda_p.
\end{aligned}
$$

These conditions are also sufficient. Each such sequence $(a_k)$ comes from a unique homotopy class of $E_\infty$ spin orientations. For each admissible sequence $(b_k)$, the homotopy classes of $E_\infty$ string orientations with that sequence form a torsor for $[\mathrm{ko}\langle8\rangle,\mathrm{gl}_1(\mathrm{tmf})]_{\mathrm{tors}}$, where $\mathrm{ko}\langle8\rangle$ is the $7$-connected cover of $\mathrm{ko}$.

## Details

### The distinguished orientations {.paragraph}

Taking all $a_k=0$ gives the $\widehat A$-series, and taking all $b_k=0$ gives the Witten series.

In the spin case one can equally well take $\mathrm{ko}$ as the target, since $\mathrm{MSpin}$ is connective.

### Example. Changing one coefficient

Suppose we set $a_2=1$ and leave all higher $a_k$ zero. On $U_3$ the functions $t^{2+2\cdot3^r}$ converge uniformly to $t^2$, so if $\mu_3$ existed, its second moment would be the limit of a sequence of zero moments. But the required second moment is $1-3=-2$, so this series cannot come from an $E_\infty$ orientation.

## Sources

- [Ando, Hopkins, and Rezk · Multiplicative orientations of KO-theory and of the spectrum of topological modular forms (2010)](https://www.rezk.web.illinois.edu/koandtmf.pdf#page=19) — Proposition 5.14, Example 5.15, Proposition 5.19, and Theorems 6.1, 12.1, and 12.3.
- [Naumann and Sprang · Simultaneous Kummer congruences and $E_\infty$-orientations of KO and tmf (2019)](https://arxiv.org/pdf/1409.5314#page=25) — Definition 2.3.9, Corollary 2.3.12, Definitions 2.4.1 and 2.4.6, Theorem 3.1.1, Remark 3.1.2, equation (8), and §3.2 through Theorem 3.2.6. The example follows from continuity of integration.
