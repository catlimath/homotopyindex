---
kind: Operations
browse: operations
objects: [tmf0-5-periodic]
arrows:
  - {from: tmf0-5-periodic, to: tmf0-5-periodic, role: named}
aliases: ['stable Fricke involution w5', 'Atkin Lehner W5 on TMF0(5)', 'Q(5) dual-isogeny operation']
related: [tmf0-5-isogenies, tmf0-5-invert-two]
names:
  - Atkin–Lehner operator W5 on periodic topological modular forms away from 2
  - stable Fricke involution on TMF_0(5) with 2 inverted
index:
  - term: Atkin–Lehner operator
    principal: true
  - modular discriminant
---
# The stable Fricke involution on $\pi_*\mathrm{TMF}_0(5)[1/2]$

## Scope

Over $\mathbb Z[1/10]$. The self-map $t$ takes $(E,H)$ to $(E/H,E[5]/H)$ with the differential on the quotient normalized to pull back to the original differential. No weight-dependent normalization is applied to the operation.

## Result

The stable Fricke involution is determined on the [periodic coefficient ring](#reference/tmf-level-five?at=tmf0-5-invert-two) by
$$\begin{aligned}
t^*\colon\pi_*\mathrm{TMF}_0(5)[1/2]&\longrightarrow\pi_*\mathrm{TMF}_0(5)[1/2]\\
b_2&\longmapsto-5b_2\\
b_4-11\delta&\longmapsto25(b_4-11\delta)\\
\delta&\longmapsto (b_4-11\delta)^2/(5\delta).
\end{aligned}$$
Here $b_2,b_4,\delta$ have homotopy degrees $4,8,8$. Both $\delta$ and $b_4-11\delta$ are units after inverting the discriminant $\delta^2(b_4-11\delta)$. The square $(t^*)^2$ is multiplication by $5^k$ in weight $k$ (homotopy degree $2k$), so $t^*$ is not an involution on the entire graded ring in this normalization.

## Sources

- [Behrens–Ormsby · On the homotopy of Q(3) and Q(5) at the prime 2](https://arxiv.org/abs/1211.0076) — §1.4 (dual isogeny), Lemma 2.1.5 and §3.4, last display. The values on $b_4-11\delta$ and $\delta$ use $b_2^2=b_4^2/\delta+4\delta$.
- [Davies · Hecke operators on topological modular forms](https://arxiv.org/abs/2212.06208) — Definition 2.5 and Proposition 2.18 (stable Fricke involution and its square).
