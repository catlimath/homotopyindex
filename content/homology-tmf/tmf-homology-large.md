---
kind: Homology
objects: [tmf-connective, hf, bp-truncated]
related: [bp-truncated-homology-ring, tmf-homology-three]
names:
  - H_*(tmf;F_5)
  - tmf large primes
  - mod p homology of tmf at primes at least 5
  - H_*(tmf;F_p) for p greater than 3
index:
  - conjugate Milnor generators
---

# Primes $p\ge5$

## Result

For $p\ge5$, choose a $p$-typical orientation $\mathrm{BP}\to\mathrm{tmf}_{(p)}$. Write $v_1,v_2$ for the images of the first two Hazewinkel generators under
$$\mathrm{BP}_*\longrightarrow\pi_*\mathrm{tmf}_{(p)}=\mathbb Z_{(p)}[c_4,c_6]
\xrightarrow{\bmod\,p}\mathbb F_p[c_4,c_6],\qquad |c_4|=8,\quad |c_6|=12.$$
With $\zeta_i=\chi(\xi_i)$ and $\bar\tau_i=\chi(\tau_i)$ the conjugate Milnor generators, the graded algebra is

$$H_*(\mathrm{tmf};\mathbb F_p)\cong
\frac{\mathbb F_p[c_4,c_6]}{(v_1,v_2)}
\otimes\mathbb F_p[\zeta_1,\zeta_2,\ldots]\otimes\Lambda(\bar\tau_3,\bar\tau_4,\ldots).$$ {.primary}
The last two factors give [the mod-$p$ homology of $\mathrm{BP}\langle2\rangle$](#reference/bp-truncated-homology?at=bp-truncated-homology-ring), with $|\zeta_i|=2(p^i-1)$ and $|\bar\tau_i|=2p^i-1$.

## Sources

- [Mathew · The homology of tmf (preprint, 2015)](https://arxiv.org/pdf/1305.6100v5) — §4.6, opening paragraph, for the coefficients and complex orientability away from $2$ and $3$.
- [Devalapurkar · Higher chromatic Thom spectra via unstable homotopy theory (preprint, 2023)](https://arxiv.org/pdf/2004.08951v2) — Table 3, row for $\mathrm{tmf}$ at $p\ge5$. The notation for conjugate generators is specified in the conventions.
- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195v2) — Proposition 5.3 with $m=3$ for the comparison.
