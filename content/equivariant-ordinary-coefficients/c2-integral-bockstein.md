---
kind: Coefficients
objects:
  - c2-bredon
index:
  - Bockstein homomorphism
names:
  - Integral Bockstein in RO(C2)-graded cohomology
  - Reduction modulo 2 on the C2-equivariant coefficients
title: Reduction and the integral Bockstein
---

# Reduction and the integral Bockstein

## Result

Write $M$ and $M_2$ for the [integral](#reference/equivariant-ordinary-coefficients?at=c2-integral-coefficients) and [mod-two](#reference/equivariant-ordinary-coefficients?at=c2-mod-two-coefficients) cohomology rings of a point with constant coefficients. We use $(p,q)$ for degree $(p-q)+q\sigma$. For $i,j\ge0$ and $n\ge1$, reduction modulo two is given by

$$
\begin{aligned}
r\colon M^{p,q}&\longrightarrow M_2^{p,q}\\
\rho&\longmapsto\rho\\
x&\longmapsto\tau^2\\
\frac{2}{x^n}&\longmapsto\frac{\theta}{\tau^{2n-2}}\\
\frac{\mu}{\rho^i x^j}&\longmapsto\frac{\theta}{\rho^i\tau^{2j+1}}.
\end{aligned}
$$ {.primary}

## Details

### The Bockstein {.paragraph}

For the integral Bockstein associated to $0\to\underline{\mathbb Z}\xrightarrow{2}\underline{\mathbb Z}\to\underline{\mathbb F}_2\to0$, the only nonzero values on basis elements are

$$
\begin{aligned}
\beta\colon M_2^{p,q}&\longrightarrow M^{p+1,q}\\
\rho^i\tau^{2j+1}&\longmapsto\rho^{i+1}x^j\\
\frac{\theta}{\rho^{i+1}\tau^{2j}}&\longmapsto\frac{\mu}{\rho^i x^j}
\qquad (i,j\ge0).
\end{aligned}
$$ {.computation}

Every other basis element lifts to an integral class. Reducing the values of $\beta$ modulo two gives $\mathrm{Sq}^1=r\beta$.

### Explanation {.explanation}

The coefficient sequence gives a short exact sequence

$$
0\longrightarrow M^{p,q}/2
\longrightarrow M_2^{p,q}
\xrightarrow{\ \beta\ }\ker(2\colon M^{p+1,q}\to M^{p+1,q})
\longrightarrow0.
$$

In each bidegree where $M_2^{p,q}\cong\mathbb F_2$, exactly one of the two outer groups is nonzero. If $M^{p,q}/2\ne0$, its generator reduces to the mod-two generator. Otherwise $\beta$ carries the mod-two generator to the unique element of order two in $M^{p+1,q}$. Thus the additive groups alone determine both maps.

### Example. Two classes of weight $-3$

The class $\theta/\rho$ in bidegree $(-1,-3)$ has Bockstein $\mu$, which reduces to $\theta/\tau$ in bidegree $(0,-3)$. Thus $\mathrm{Sq}^1(\theta/\rho)=\theta/\tau$.

## Sources

- [Hazel · The cohomology of $C_2$-surfaces with $\underline{\mathbb Z}$-coefficients (2021)](https://arxiv.org/pdf/2112.04656v1#page=8) — Remark 2.1 and Figures 6–7 give the basic reductions. The formulas in all degrees follow by exactness.
- [Kong · The $C_2$-effective spectral sequence for $C_2$-equivariant connective real $K$-theory (2020)](https://arxiv.org/pdf/2004.00806#page=15) — §3.2, Proposition 3.2 and Remark 3.3, for the corresponding $2$-Bockstein differentials in homotopy grading.
