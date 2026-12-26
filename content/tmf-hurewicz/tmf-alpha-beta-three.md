---
objects:
  - tmf-connective
  - sphere
alsoIn:
  - groups
arrows:
  - from: sphere
    to: tmf-connective
    role: named
legacy: proposal
names:
  - alpha one and beta one in tmf at 3
  - tmf Hurewicz images of beta one powers at 3
index:
  - term: Hurewicz homomorphism
    principal: true
  - alpha family
  - beta family
aliases:
  - The images of $\alpha_1$, $\beta_1$ and its powers at $p=3$
  - The images of $\alpha_1$, $\beta_1$, and the powers of $\beta_1$ in $\pi_*\mathrm{tmf}_{(3)}$
kind: Homotopy groups
title: The image at $p=3$
---

# The image at $p=3$

## Result

Work at $p=3$ and write $\alpha=h(\alpha_1)$ in stem $3$ and $\beta=h(\beta_1)$ in stem $10$, where $h\colon\pi_*\mathbb S\to\mathrm{tmf}_*$ is induced by the unit. In the elliptic spectral sequence the discriminant $\Delta$ does not survive, but $\alpha\Delta$ detects a class $b$ in stem $27$ and $\Delta^3$ lifts to homotopy in stem $72$. In this notation the image is

$$
\begin{aligned}
\operatorname{im}h
={}&\mathbb Z_{(3)}\{1\}\oplus\mathbb F_3\{\alpha\}\\
 &{}\oplus\mathbb F_3[\Delta^3]
 \{\beta,\alpha\beta,\beta^2,\beta^3,\beta b,\beta^4\}.
\end{aligned}
$$ {.primary}

In positive degrees the image has order $3$ in stem $3$ and in stems congruent to $10,13,20,30,37,40$ modulo $72$, and vanishes elsewhere. The only torsion classes outside the image are $\pm(\Delta^3)^t b$ and $\pm(\Delta^3)^{t+1}\alpha$ for $t\ge0$.

## Details

### Greek-letter representatives {.paragraph}

To lift $(\Delta^3)^s\beta$ and $(\Delta^3)^s\beta b$ to the sphere, we use different Greek-letter families according to the parity of $s$. For $t\ge0$ we have, up to units in $\mathbb F_3$,

$$
\begin{aligned}
\beta_{9t+1} &\longmapsto \Delta^{6t}\beta,\\
\beta_{(9t+6)/3} &\longmapsto \Delta^{6t+3}\beta,\\
\alpha_1\beta_{(9t+3)/3} &\longmapsto \Delta^{6t}\beta b,\\
\alpha_1\beta_{9t+7} &\longmapsto \Delta^{6t+3}\beta b.
\end{aligned}
$$

The left sides name Adams–Novikov permanent cycles. The class detected by $\alpha_1\beta_{(9t+3)/3}$ cannot be divisible by $\alpha_1$ in homotopy, since the other factor would lie in stem $144t+34$, where the Hurewicz image is zero.

To obtain representatives for the other four families in the image, multiply the classes in the first two rows by $\alpha_1$ or by $\beta_1^i$ for $1\le i\le3$.

### Example. Stems $27$ and $37$

The class $b$ in stem $27$ does not come from the sphere, but its product $\beta b$ in stem $37$ is, up to a unit, the image of the class detected by $\alpha_1\beta_{3/3}$.

## Sources

- [Belmont and Shimomura · Beta families arising from a $v_2^9$ self-map on $S/(3,v_1^8)$ (2023)](https://arxiv.org/pdf/2109.01059#page=18) — Figure 6, Proposition 6.4, and Theorem 6.5 with its proof.
- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://arxiv.org/pdf/math/0311328#page=11) — §6, equation (6.1) and Figure 1, for the discriminant and the class $b$.
