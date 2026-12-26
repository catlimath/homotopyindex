---
kind: Cohomology
objects: [en, finite-gl]
alsoIn: [maps]
aliases: ['Morava E theory GL rank', 'block sum transfer product GL', 'transfer indecomposables BGL', 'Morava E cohomology of GL Poincare series']
related: [en-finite-gl-cohomology, en-sigma-transfer]
names:
  - name: transfer quotient for finite general linear groups
    heading: Quotient by block transfers
  - Ranks of Morava E-cohomology of BGL_d(F_q) for odd p dividing q-1
  - Transfer product in E-cohomology of finite general linear groups
  - name: Morava E ranks for GL over F4 at height two and prime three
    heading: Example. Height two at $p=3$ over the field of four elements
index:
  - term: transfer product
    principal: true
  - top Chern class
  - Poincaré series
---

# Block transfers and the rank of $E_n^0(BG_d)$

## Result

Let $E=E_n$ be Morava $E$-theory at an odd prime $p$ with $E_0=\mathbb Z_p[[u_1,\ldots,u_{n-1}]]$. Let $q$ be a prime power with $r=v_p(q-1)\ge1$, and let $G_d=\mathrm{GL}_d(\mathbb F_q)$, with $G_0=1$. The block inclusions define the transfer product
$$\begin{aligned}
\odot\colon E^0(BG_a)\otimes_{E_0}E^0(BG_b)&\longrightarrow E^0(BG_{a+b}),\\
x\otimes y&\longmapsto\operatorname{Tr}_{G_a\times G_b}^{G_{a+b}}(x\otimes y).
\end{aligned}$$

Let $c_d=(-1)^d x_1\cdots x_d$ be the [top Chern class](#reference/morava-e-finite-general-linear?at=en-finite-gl-cohomology) in degree zero. Write $z_{k,j}=c_{p^k}^{\,j}\in E^0(BG_{p^k})$ for its $j$th cup power, including $z_{k,0}=1\in E^0(BG_{p^k})$. Then
$$\begin{aligned}
\left(\bigoplus_{d\ge0}E^0(BG_d),\odot\right)&\cong E_0[z_{k,j}\mid k\ge0,\ 0\le j<N_k],\\
N_k&=\begin{cases}
p^{nr}&k=0,\\
p^{(n-1)k+n(r-1)}(p^n-1)&k>0.
\end{cases}
\end{aligned}$$ {.primary}

With $z_{k,j}$ of weight $p^k$, the monomials of weight $d$ form an $E_0$-basis of $E^0(BG_d)$. In particular,
$$\sum_{d\ge0}\operatorname{rank}_{E_0}E^0(BG_d)t^d
=\prod_{k\ge0}(1-t^{p^k})^{-N_k}.$$ {.computation}

## Details

### Quotient by block transfers

Let $E=E_n$ at an odd prime $p$, $r=v_p(q-1)\ge1$, and $G_d=\mathrm{GL}_d(\mathbb F_q)$. For $d>0$ let
$$I_d=\sum_{a=1}^{d-1}\operatorname{im}\left(E^0(B(G_a\times G_{d-a}))\xrightarrow{\operatorname{Tr}}E^0(BG_d)\right).$$
Write $N_0=p^{nr}$ and $N_k=p^{(n-1)k+n(r-1)}(p^n-1)$ for $k>0$. For the [top Chern class](#reference/morava-e-finite-general-linear?at=en-finite-gl-cohomology) $c_d$ in degree zero, the quotient as an $E_0$-module is
$$E^0(BG_d)/I_d\cong
\begin{cases}
E_0\{1,c_d,\ldots,c_d^{N_k-1}\}& d=p^k,\\
0&\text{otherwise}.
\end{cases}$$ {.computation}

For $d=p^k$, the cup product gives a ring isomorphism
$$E^0(BG_{p^k})/I_{p^k}\cong E_0[[c_{p^k}]]/(g_k(c_{p^k}))$$ {.computation}
for a power series $g_k$ of Weierstrass degree $N_k$. The module
$$\bigcap_{a=1}^{d-1}\ker\left(E^0(BG_d)\xrightarrow{\operatorname{res}}E^0(B(G_a\times G_{d-a}))\right)$$
is free of rank one over $E^0(BG_d)/I_d$.

### Example. Height two at $p=3$ over the field of four elements

For $n=2$, $p=3$, and $q=4$, we have $N_0=9$ and $N_1=24$. Of the $189$ basis elements of $E^0(B\mathrm{GL}_3(\mathbb F_4))$, the $165$ transfer products of three rank-one classes vanish in the quotient, leaving
$$E^0(B\mathrm{GL}_3(\mathbb F_4))/I_3\cong E_0\{1,c_3,\ldots,c_3^{23}\}.$$

## Sources

- [Hutchinson–Marsh–Strickland · Chromatic (co)homology of finite general linear groups (2022)](https://arxiv.org/abs/1907.04970v2) — Theorem 1.3(a), (c), and (d) and the definitions of $N_k$ and $X_k$ immediately preceding it; Definition 8.22 and Proposition 8.25 for the rank series. See also Proposition 10.9, Corollary 10.10, and Proposition 10.13 for the quotient and its action.
