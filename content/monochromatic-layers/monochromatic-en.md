---
kind: Homotopy groups
objects: [en]
related: [bp-to-en, en-change-height]
names:
  - Monochromatic layers of Morava E theory
  - Homotopy groups of M_n E_n
  - M_1 E_2 and M_2 E_2
index:
  - monochromatic layer
  - deformation parameter
---

# Morava $E$-theory

## Result

Let $E_h$ denote Morava $E$-theory of the height-$h$ Honda formal group over $\mathbb F_{p^h}$, and put $W=W(\mathbb F_{p^h})$. In the [usual choice of parameters](#reference/morava-e-theory?at=bp-to-en), we have
$$A=(E_h)_*=W[[u_1,\ldots,u_{h-1}]][u^{\pm1}],\qquad |u|=-2,$$
with $v_i=u_i u^{1-p^i}$ for $1\le i\le h$, where $u_h=1$. The [formula for fractions](#reference/monochromatic-layers?at=monochromatic-mu) gives
$$\pi_*M_n E_h\cong
\begin{cases}
\Sigma^{-n}A[1/u_n]/(p^\infty,u_1^\infty,\ldots,u_{n-1}^\infty)&1\le n\le h,\\
0&n>h.
\end{cases}$$ {.primary}

## Details

### The top layer {.paragraph}

At height $h$ every power series in a numerator can be truncated modulo the powers of $u_1,\ldots,u_{h-1}$ in the denominator. In particular,
$$\pi_*M_h E_h\cong\Sigma^{-h}\bigoplus_{\substack{b\in\mathbb Z\\a_1,\ldots,a_{h-1}\ge1}}
(W[1/p]/W)\left\{\frac{u^b}{u_1^{a_1}\cdots u_{h-1}^{a_{h-1}}}\right\}.$$

### Example. Two layers of $E_2$

The same fraction $1/(p u_1^2)$ gives classes in both layers. In $M_1 E_2$ the parameter $u_1$ is inverted, whereas in $M_2 E_2$ it is one of the parameters at which we take torsion. Consequently
$$u_1^2\cdot\frac{1}{p u_1^2}=
\begin{cases}
1/p\ne0&\text{in }\pi_{-1}M_1 E_2,\\
0&\text{in }\pi_{-2}M_2 E_2.
\end{cases}$$

## Sources

- [Heard–Li–Shi · Picard groups and duality for Real Morava E-theories (preprint, 2020)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HLS.pdf#page=6) — §2.3, (2–6) and the proof of Proposition 2.7 for the top layer at $p=2$.
- [Barthel–Stapleton · Centralizers in good groups are good (2016)](https://msp.org/agt/2016/16-3/agt-v16-n3-p09-p.pdf#page=7) — Lemma 3.6. Substituting the indicated orientation in the fiber calculation gives all layers at any prime.
