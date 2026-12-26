---
kind: Maps
objects: [mu, hf]
related: [hf-dual-steenrod-algebra, mu-dyer-lashof, mu-dyer-odd]
names:
  - MU to dual Steenrod algebra on homology
  - orientation MU to HFp on b_i
index:
  - Thom isomorphism
---

# The orientation $\mathrm{MU}\to \mathbb F_p$ on homology

## Result

Let $L$ be the tautological line on $\mathbb{CP}^\infty$ and $b_k\in H_{2k}(\mathrm{MU};\mathbb F_p)$ the [Thom image](#reference/mu-homology-operations?at=mu-dyer-lashof) of $(L-1)_*\beta_k$, where $\beta_k\in H_{2k}(\mathbb{CP}^\infty;\mathbb F_p)$ is dual to $c_1(L)^k$. Let $u\colon\mathrm{MU}\to \mathbb F_p$ be the standard orientation of the Eilenberg–MacLane spectrum $\mathbb F_p$. In the [unconjugated Milnor generators](#reference/dual-steenrod-algebra?at=hf-dual-steenrod-algebra),
$$\begin{aligned}
u_*\colon H_*(\mathrm{MU};\mathbb F_p)&\longrightarrow H_*(\mathbb F_p;\mathbb F_p)\\
\mathbb F_p[b_1,b_2,\ldots]&\longrightarrow\begin{cases}
\mathbb F_2[\xi_1,\xi_2,\ldots]&p=2,\\
\mathbb F_p[\xi_1,\xi_2,\ldots]\otimes\Lambda(\tau_0,\tau_1,\ldots)&p\text{ odd},
\end{cases}\\
b_k&\longmapsto\begin{cases}
\xi_j^2 & p=2,\ k=2^j-1,\\
\xi_j & p\text{ odd},\ k=p^j-1,\\
0 & \text{otherwise}
\end{cases}\qquad(k\ge1).
\end{aligned}$$ {.primary}

## Details

### Example. The image of $Q^4b_1$

By naturality at $p=2$, applying $u_*$ to $Q^4b_1=b_3+b_1b_2+b_1^3$ gives
$$Q^4(\xi_1^2)=\xi_2^2+\xi_1^6.$$

## Sources

- [Lawson · Secondary power operations and the Brown–Peterson spectrum at the prime 2 (2018)](https://arxiv.org/pdf/1703.00935v2) — Proof of Proposition 2.7.6, p. 28, for the map at $p=2$.
- [Senger · The Brown–Peterson spectrum is not $E_{2(p^2+2)}$ at odd primes (2022)](https://arxiv.org/pdf/1710.09822v2) — §4.1, p. 20, for the odd-prime map.
