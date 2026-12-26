---
kind: Coefficients
objects: [kn, en, johnson-wilson, ku-periodic]
related: [kn-two-periodic, morava-k-coefficients, adams-summand-bott]
names:
  - Residue fields of Johnson–Wilson and Morava E-theory
  - name: E_1
    heading: Example. Height one
  - name: Height one Morava E theory
    heading: Example. Height one
  - name: K(1) and KU
    heading: Example. Height one
  - name: E(1) versus E_1
    heading: Example. Height one
---

# Reduction to Morava $K$-theory

## Result

Let $n\ge1$. Under the map $E(n)_*\to(E_n)_*$ with $v_i\mapsto u_i u^{1-p^i}$ for $1\le i<n$ and $v_n\mapsto u^{1-p^n}$, the ideal $I_n=(p,v_1,\ldots,v_{n-1})$ extends to $\mathfrak m=(p,u_1,\ldots,u_{n-1})$. The induced map on graded residue fields is
$$\begin{aligned}
K(n)_*=E(n)_*/I_n&\longrightarrow (K_n)_*=(E_n)_*/\mathfrak m\\
\mathbb F_p[v_n^{\pm1}]&\longrightarrow\mathbb F_{p^n}[u^{\pm1}]\\
v_n&\longmapsto u^{1-p^n}.
\end{aligned}$$ {.primary}
Classical Morava $K$-theory $K(n)$ has period $|v_n|=2(p^n-1)$, and $K_n$ has period $|u^{-1}|=2$.

## Details

### Example. Height one

At every prime $E_1\simeq\mathrm{KU}_p^\wedge$. At odd primes $E(1)$ is the [periodic Adams summand](#reference/periodic-topological-k-theory?at=adams-summand-bott) of $\mathrm{KU}_{(p)}$. At $p=2$, it is $\mathrm{KU}_{(2)}$. With Bott class $\beta=u^{-1}$,
$$\begin{aligned}
E(1)_*&\longrightarrow \pi_*L_{K(1)}E(1)\longrightarrow (E_1)_*\\
\mathbb Z_{(p)}[v_1^{\pm1}]&\longrightarrow\mathbb Z_p[v_1^{\pm1}]\longrightarrow\mathbb Z_p[\beta^{\pm1}]\\
v_1&\longmapsto v_1\longmapsto\beta^{p-1}.
\end{aligned}$$
Modulo $p$ this gives $K(1)_*=\mathbb F_p[\beta^{\pm(p-1)}]\subseteq\mathbb F_p[\beta^{\pm1}]=(K_1)_*$. As spectra,
$$K_1\simeq\mathrm{KU}/p\simeq\bigoplus_{i=0}^{p-2}\Sigma^{2i}K(1).$$

## Sources

- [Jeanneret–Wüthrich · Quadratic forms classify products on quotient ring spectra](https://arxiv.org/pdf/1004.0964) — §§8.4–8.5 for the quotients and the coefficient map.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for $E_1$ and the splitting of $\mathrm{KU}/p$.
- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — §1.5 and proof of Theorem 7.6, pp. 29–30, for the height-one identification before inversion.
- [Sagave · Logarithmic structures on topological K-theory spectra](https://arxiv.org/html/1204.0699) — §4.12 for the Bott normalization.
