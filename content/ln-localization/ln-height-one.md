---
kind: Homotopy groups
objects: [bp, mu, johnson-wilson]
related: [ln-cech, height-localization, ku-localizations]
names:
  - L1 BP
  - L_1 BP
---

# Example. $L_1\mathrm{BP}$

## Result

The [height-one pullback](#reference/ln-localization?at=ln-cech) for $\mathrm{BP}$ is
$$\begin{array}{ccc}
L_1\mathrm{BP}&\longrightarrow&\mathrm{BP}[1/v_1]\\[3pt]
\big\downarrow&&\big\downarrow\\[3pt]
\mathrm{BP}[1/p]&\longrightarrow&\mathrm{BP}[1/p,1/v_1].
\end{array}$$
Writing $R=\mathrm{BP}_*=\mathbb Z_{(p)}[v_1,v_2,\ldots]$, we have
$$\pi_qL_1\mathrm{BP}\cong\begin{cases}
R_q&q\text{ even},\\[3pt]
\left(\frac{R[1/p,1/v_1]}{R[1/p]+R[1/v_1]}\right)_{q+1}&q\text{ odd}.
\end{cases}$$

For instance, $1/(pv_1)$ represents a class of order $p$ in $\pi_{1-2p}L_1\mathrm{BP}$ annihilated by $v_1$.

## Details

### The kernel and cokernel {.explanation}

In the [calculation of $\pi_*L_1M$](#reference/ln-localization?at=ln-cech&heading=Computing+%24%5Cpi_%2AL_1M%24+from+the+pullback), the kernel for $M=\mathrm{BP}$ is the diagonal copy of $R$, since $R[1/p]\cap R[1/v_1]=R$ in $R[1/p,1/v_1]$. In particular, $1/v_1$ in the upper right corner does not lift to $\pi_*L_1\mathrm{BP}$.

The fraction $1/(pv_1)$ is nonzero in the cokernel. Multiplying by $p$ or $v_1$ gives $1/v_1$ or $1/p$, respectively, both zero in the quotient.

## Sources

- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Proposition 3.4(1), applied to $(p,v_1)$. The formulas follow from the long exact sequence.
