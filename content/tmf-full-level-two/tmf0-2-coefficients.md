---
kind: Coefficients
objects:
  - tmf0-2-connective
  - tmf0-2-compactified
  - tmf0-2-periodic
aliases:
  - tmf0(2) coefficients
  - TMF0(2) coefficients
  - Tmf0(2) negative homotopy
  - Gamma_0(2) modular form ring
  - TMF0(2) q2 q4 discriminant
  - Coefficient rings at level $\Gamma_0(2)$
  - Coefficient rings at level Gamma_0(2)
related:
  - tmf-full-two-periodic
  - tmf1-3-compactified-periodic
names:
  - TMF_0(2) coefficients
  - connective tmf_0(2)
  - topological modular forms with Gamma_0(2) structure
  - Negative homotopy groups of compactified Tmf_0(2) with 2 inverted
index:
  - modular discriminant
  - square-zero ideal
  - weighted projective stack
crossReferenceTitle: TMF with level $\Gamma_0(2)$ or $\Gamma(2)$ structure · One point of order two
title: One point of order two
---

# One point of order two

## Result

Marking a subgroup of order two is equivalent to marking its unique generator, so $\Gamma_0(2)=\Gamma_1(2)$. Over $R=\mathbb Z[1/2]$ we can put the marked point at $(0,0)$ and write the curve as $y^2=x(x^2+q_2x+q_4)$. With $q_2$ in degree $4$ and $q_4$ in degree $8$, we have

$$
\begin{gathered}
\begin{aligned}
\pi_*\mathrm{tmf}_0(2)&=R[q_2,q_4],\\
\pi_*\mathrm{TMF}_0(2)&=R[q_2,q_4,\Delta^{-1}],
\end{aligned}\\[3pt]
\Delta=16q_4^2(q_2^2-4q_4).
\end{gathered}
$$ {.primary}

These spectra are also denoted $\mathrm{tmf}_1(2)$ and $\mathrm{TMF}_1(2)$. The generators $q_2,q_4$ are often written $a_2,a_4$, or $-2\delta,\epsilon$ in the Jacobi quartic convention.

## Details

### Restriction to full level {.paragraph}

If we retain only the first of the three ordered points, the one with $x$-coordinate zero, we get the restriction map

$$
\begin{aligned}
\mathrm{tmf}_0(2)&\longrightarrow\mathrm{tmf}(2),\\
R[q_2,q_4]&\longrightarrow R[\lambda_1,\lambda_2],\\
q_2&\longmapsto-(\lambda_1+\lambda_2),\\
q_4&\longmapsto\lambda_1\lambda_2.
\end{aligned}
$$

Its image on coefficients is the subring fixed by the transposition $(12)$ exchanging $\lambda_1$ and $\lambda_2$. Over this subring, $R[\lambda_1,\lambda_2]$ is free with basis $1,\lambda_1$, where $\lambda_1^2+q_2\lambda_1+q_4=0$. The same description holds after inverting $\Delta$.

### Explanation {.explanation}

Since the stabilizer of the first point has order two and $2$ is invertible in $R$, there is no higher group cohomology to consider. To identify the invariants we need only compare $x^2+q_2x+q_4$ with $(x-\lambda_1)(x-\lambda_2)$. Substituting $\lambda_2=-q_2-\lambda_1$ in $q_4=\lambda_1\lambda_2$ gives the monic quadratic above.

### Period eight {.paragraph}

On inverting $\Delta$ we make both $q_4$ and $q_2^2-4q_4$ units. Thus $t=q_2^2/q_4$ has degree zero and $t-4$ is invertible, giving

$$
\pi_0\mathrm{TMF}_0(2)=R[t,(t-4)^{-1}].
$$

Every degree-four class is divisible by $q_2$ and vanishes at $(q_2,q_4)=(0,1)$, where $\Delta=-64$. Thus $q_4$ has the least positive degree of a unit. In the [full level coordinate](#reference/tmf-full-level-two?at=tmf-full-two-periodic), $t$ restricts to $s+2+s^{-1}$.

## Sources

- [Behrens · A modular description of the $K(2)$-local sphere at the prime 3 (2006)](https://arxiv.org/pdf/math/0507184#page=16) — §§1.3.2–1.3.3, with $y$ doubled in the equation of the curve.
- [Meier · Connective models for topological modular forms of level $n$ (2023)](https://arxiv.org/pdf/2104.12649#page=2) — Introduction and Theorem 1.1.
- [Höning and Richter · Detecting and describing ramification for structured ring spectra (2023)](https://www.cambridge.org/core/journals/glasgow-mathematical-journal/article/detecting-and-describing-ramification-for-structured-ring-spectra/19C8FB0C2D8E0F181869C19590357FE6) — Opening of §2.2 and proof of Theorem 2.5 at $p=3$. The symmetric polynomial argument works over $R$, and the description of the units follows from the presentation.
