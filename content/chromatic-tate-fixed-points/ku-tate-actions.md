---
kind: Group actions
objects: [ku-periodic, ko-periodic]
related: [ku-tate-trivial, conjugation-homotopy-fixed]
crossReferenceTitle: 'Two $C_2$-actions on $\mathrm{KU}$'
names:
  - Two $C_2$-actions on $\mathrm{KU}$
  - Tate construction of KU under complex conjugation
  - Tate vanishing for complex conjugation
  - KU Tate fixed points
index:
  - complex conjugation
  - Tate spectral sequence
---

# Example. Two $C_2$-actions on $\mathrm{KU}$

## Result

Let $C_2$ act on $\mathrm{KU}$ either trivially or by complex conjugation. Then
$$\pi_*(\mathrm{KU}^{tC_2})\cong
\begin{cases}
\mathbb Q_2[u^{\pm1}]&\text{for the trivial action},\\
0&\text{for complex conjugation},
\end{cases}$$
where $u\in\pi_2\mathrm{KU}$ is the Bott class.

For complex conjugation the norm identifies [both homotopy orbits and homotopy fixed points](#reference/homotopy-orbits-fixed-points?at=conjugation-homotopy-fixed) with $\mathrm{KO}$.

## Details

### Explanation {.explanation}

**Trivial action.** Let $L$ be the restriction of the tautological line bundle along $BC_2\simeq\mathbb{RP}^\infty\to\mathbb{CP}^\infty$ and put $w=[L]-1$. [Inverting $w$](#reference/chromatic-tate-fixed-points?at=ku-tate-trivial) in $\mathrm{KU}^0(BC_2)$ gives
$$\bigl(\mathbb Z[[w]]/(w(w+2))\bigr)[w^{-1}]
\cong\bigl(\mathbb Z[[w]]/(w+2)\bigr)[w^{-1}]\cong\mathbb Z_2[1/2].$$
The last isomorphism uses evaluation at $w=-2$, which identifies $\mathbb Z[[w]]/(w+2)$ with $\mathbb Z_2$.

**Complex conjugation.** Let $\sigma$ denote the sign representation of $C_2$. The union of the unit spheres $S(m\sigma)$ is a model of $EC_2$. In the corresponding calculation of Tate fixed points we invert the map $S^0\to S^\sigma$ given by the inclusion of the origin. After tensoring with $\mathrm{KU}$ and taking homotopy fixed points, Real Bott periodicity $\mathrm{KU}\otimes S^{1+\sigma}\simeq\mathrm{KU}$ identifies this map with
$$\mathrm{KO}\xrightarrow{\eta}\Sigma^{-1}\mathrm{KO},$$
where $\eta\in\pi_1\mathrm{KO}$ is the Hopf element. Since $\eta^3=0$, inverting $\eta$ gives zero.

Equivalently, in the Tate spectral sequence
$$\widehat H^s(C_2;\pi_t\mathrm{KU})\Longrightarrow\pi_{t-s}(\mathrm{KU}^{tC_2}),$$
the nonzero class $\eta\in\widehat H^1(C_2;\pi_2\mathrm{KU})$ is invertible on the $E_2$-page and $d_3(\eta)=0$. The differential $d_3(u^2)=\eta^3$ gives $d_3(u^2\eta^{-3})=1$. Thus the unit is a boundary and $E_4=0$.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=15) — Example I.2.3(iii) for the trivial action, specialized to $p=2$.
- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/pdf/1401.2581#page=14) — §5 and Proposition 6.1 with Figure 4, for the identification with $\eta$, conjugation, and the Tate differential.
