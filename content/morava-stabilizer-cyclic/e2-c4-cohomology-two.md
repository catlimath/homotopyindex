---
kind: Group actions
objects:
  - morava-stabilizer
  - en
aliases:
  - C4 cohomology with height two Morava E-theory coefficients
  - H^*(C4; E2_*)
  - Beaudry Bobkova Hill Stojanoska C4 cohomology ring
  - $H^*(C_4;\pi_*E_2)$ at the prime $2$
  - The cup-product ring $H^*(C_4;\pi_* E_2)$ at $p=2$
related:
  - en-cyclic-two-action
  - e2-q8-action-two
names:
  - C4 invariants in the coefficients of Morava E theory at height two
index:
  - term: periodic cohomology
    principal: true
  - invariant ring
title: The $C_4$-module and its invariants at height two and $p=2$
---

# The $C_4$-module and its invariants at height two and $p=2$

## Result

Let $k$ be a finite field of characteristic two and $W=W(k)$. In the [signed orbit model](#reference/morava-stabilizer-cyclic?at=en-cyclic-two-action) $E=E(k,\Gamma_2)$ for $C_4$, the two degree-two generators are the units $r_{1,j}=b_j$ for $j=0,1$. With $\mu_0=1-r_{1,1}/r_{1,0}$ we have $E_*=W[[\mu_0]][r_{1,0}^{\pm1}]$, and a generator $\gamma$ acts by

$$
\begin{aligned}
\gamma\colon r_{1,0}&\longmapsto r_{1,1}=(1-\mu_0)r_{1,0}\\
r_{1,1}&\longmapsto-r_{1,0}\\
\mu_0&\longmapsto\mu_1=\frac{2-\mu_0}{1-\mu_0}.
\end{aligned}
$$

With $\mu=\mu_0+\mu_1$, $T_2=r_{1,0}^2+r_{1,1}^2$, and $\Delta_1=(r_{1,0}r_{1,1})^2$, the invariant ring is

$$
E_*^{C_4}\cong
\frac{W[[\mu]][T_2,\Delta_1^{\pm1}]}
{(T_2^2-\Delta_1((\mu-2)^2+4))}.
$$ {.primary}

Here $|\mu|=0$, $|T_2|=4$, and $|\Delta_1|=8$. Multiplication by the norm $\Delta_1$ gives a $C_4$-module isomorphism $E_j\cong E_{j+8}$. Its fourth power $\Delta_1^4$ detects a unit of degree $32$, the [period of the homotopy fixed points](#reference/morava-e-homotopy-fixed-points?at=finite-fixed-point-periods).

## Details

### Four coefficient modules {.paragraph}

Writing $A=W[[\mu]]$, we can choose $A$-bases for the four nonzero modules in one period as follows.

$$
\begin{aligned}
E_0&=A\{1,\mu_0\},&
E_2&=A\{r_{1,0},r_{1,1}\},\\
E_4&=A\{r_{1,0}^2,r_{1,0}r_{1,1}\},&
E_6&=(r_{1,0}r_{1,1})E_2.
\end{aligned}
$$

In degree four $\gamma$ negates $r_{1,0}r_{1,1}$ and sends $r_{1,0}^2$ to $r_{1,1}^2=r_{1,0}^2-(\mu-2)r_{1,0}r_{1,1}$.

### Explanation {.explanation}

In degree zero $\mu_0$ satisfies $\mu_0^2=\mu\mu_0-\mu+2$, so we can use $1,\mu_0$ as a basis. Multiplying by $r_{1,0}^j$ gives a basis of $E_{2j}$, which we can rewrite using $1-\mu_0=r_{1,1}/r_{1,0}$.

The fixed submodule is $A$ in degree zero and vanishes in degrees two and six since $\gamma^2$ acts by $-1$ there. In degree four, $a r_{1,0}^2+b r_{1,0}r_{1,1}$ is fixed precisely when $2b=-(\mu-2)a$. As $\mu-2$ is a nonzero divisor modulo $2$, $a$ must be even, so the fixed submodule is $A\{T_2\}$. Squaring $T_2$ gives the displayed relation.

### Lifting degree-eight invariants {.paragraph}

The image of restriction $\pi_8 E^{hC_4}\to E_8^{C_4}$ is $(4,\mu)A\Delta_1$. In the homotopy fixed point spectral sequence, $\Delta_1$ supports a nonzero $d_5$, and both $2\Delta_1$ and $\Delta_1^2$ support nonzero $d_7$ differentials. The class $\mu\Delta_1$ survives.

### Explanation {.explanation}

Transfer from the trivial subgroup gives $4\Delta_1$. For $f\in A$, the [central $C_2$ calculation](#reference/morava-e-homotopy-fixed-points?at=e3-c2-differentials) shows that $\mu_0 f\Delta_1$ lifts in degree eight since $\mu_0$ belongs to the maximal ideal. Transferring to $C_4$ gives $\mu f\Delta_1$.

Thus only the constant coefficient modulo $4$ remains to check. Witt vectors lift, so the differentials on $\Delta_1$ and $2\Delta_1$ exclude coefficients that are units or twice a unit, respectively.

### Example. Transfer in degree zero

The additive transfer $\operatorname{tr}=\sum_{j=0}^3\gamma^j$ sends $1$ to $4$ and $\mu_0$ to $2\mu$. Thus the cyclic resolution gives

$$
H^2(C_4,E_0)\cong E_0^{C_4}/\operatorname{tr}(E_0)
\cong W[[\mu]]/(4,2\mu).
$$

## Sources

- [Beaudry–Bobkova–Hill–Stojanoska · Invertible K(2)-local E-modules in C₄-spectra (2021)](https://arxiv.org/pdf/1901.02109#page=18) — Table 5.1, Remarks 5.2–5.3, Lemma 5.4, and Remark 5.5. The displayed bases eliminate one generator in degrees zero and four. The transfer calculation follows from those bases.
- [Beaudry–Bobkova–Hill–Stojanoska · Invertible K(2)-local E-modules in C₄-spectra (2021)](https://arxiv.org/pdf/1901.02109#page=32) — Propositions 5.24 and 5.27 for the differentials and survival of $\mu\Delta_1$, giving the stated restriction ideal. Proposition 5.10 gives the cup products.
- [Heard–Mathew–Stojanoska · Picard groups of higher real K-theory spectra at height p−1 (2015)](https://arxiv.org/pdf/1511.08064#page=13) — Proposition 3.6 and Lemma 3.9 for the Witt vectors.
- [Duan–Hill–Li–Liu–Shi–Wang–Xu · Periodicity and finite complexity in higher real K-theories (2025)](https://arxiv.org/pdf/2512.01161#page=12) — preprint, Proposition 3.3 for passage between finite fields and the algebraic closure.
