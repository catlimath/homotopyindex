---
title: THH of the Adams summand with p-local integer and k(1) coefficients
kind: Coefficients
browse: trace
objects:
  - thh-ell
  - ell
  - hz
  - ell-mod-p
  - moore
  - kn
related:
  - thh-ell-hfp-coefficients
  - thh-ell-p-local-homotopy
  - thh-bokstedt-integers
aliases:
  - THH(ell;HZ_(p))
  - THH(ell; Z_(p))
  - THH(ell)/v_1
  - THH(ku;HZ_(2))
  - THH of ell with coefficients in HZ
  - $\pi_*\mathrm{THH}(\ell;H\mathbb Z_{(p)})$ · $\mathbb Z_{(p)}\{1,\lambda_1\}$ plus cyclic torsion on $a_i$, $c_i$
  - $\pi_*\mathrm{THH}(\ell;\mathbb Z_{(p)})$ · $\mathbb Z_{(p)}\{1,\lambda_1\}$ plus cyclic torsion on $a_i$, $b_i$
  - THH(ell;k(1))
  - THH(ell;ell/p)
  - THH(ell)/p
  - mod p homotopy of THH(ell)
  - pi_*(THH(ell);Z/p)
  - THH(ku;k(1)) at p=2
  - v_1-towers THH(ell)
  - McClure Staffeldt r(n)
  - $\pi_*(\mathrm{THH}(\ell)\otimes \mathbb{S}/p)$ · $v_1$-towers of length $r(n)$
  - THH(ℓ) · Mod p homotopy as an F_p[v_1]-module
  - THH(ℓ) · Coefficients in Z_(p)
names:
  - THH(ℓ;Z_(p))
  - THH of the connective Adams summand with p-local integer coefficients
  - THH(ℓ;HZ_(p))
  - p-Bockstein differentials computing THH of the connective Adams summand with p-local integer coefficients
  - name: THH(ℓ)/p
    heading: Coefficients in $k(1)$
  - name: mod p homotopy groups of THH(ℓ)
    heading: Coefficients in $k(1)$
  - name: v1 towers in mod p THH of the Adams summand
    heading: Coefficients in $k(1)$
  - name: THH(ell;k(1))
    heading: Coefficients in $k(1)$
index:
  - Bockstein spectral sequence
  - p-primary torsion
  - connective Adams summand
  - term: v1-torsion
    principal: true
  - connective Morava K-theory
crossReferenceTitle: THH of the Adams summand with p-local integer and k(1) coefficients
---

# Coefficients in $\mathbb Z_{(p)}$ and $k(1)$

## Result

At every prime we can pass from $\ell$ to its residue field by killing either $v_1$ or $p$ first. The intermediate coefficient spectra are $\ell/v_1\simeq\mathbb Z_{(p)}$ and $\ell/p=k(1)$, respectively. With $\mathbb Z_{(p)}$ coefficients we have

$$
\begin{aligned}
&\pi_*\mathrm{THH}(\ell;\mathbb Z_{(p)})\\
&\quad\cong\mathbb Z_{(p)}\{1,\lambda_1\}\\
&\qquad\oplus\bigoplus_{i\ge1}
  \mathbb Z/p^{1+\nu_p(i)}\{a_i,b_i\}.
\end{aligned}
$$ {.primary}

Here $\nu_p$ denotes the $p$-adic valuation and $|\lambda_1|=2p-1$. On passing to [residue field coefficients](#reference/thh-adams-summand?at=thh-ell-hfp-coefficients), $a_i$ in degree $2p^2i-1$ reduces to $\lambda_2\mu^{i-1}$ and $b_i$ in degree $2p^2i+2p-2$ reduces to $\lambda_1\lambda_2\mu^{i-1}$.

## Details

### Coefficients in $k(1)$ {.paragraph}

With coefficients in $k(1)$ we obtain the mod-$p$ homotopy of $\mathrm{THH}(\ell)$. As a module over $\mathbb F_p[v_1]$, with $|v_1|=2p-2$, it is given by

$$
\begin{aligned}
&\pi_*\mathrm{THH}(\ell;k(1))\\
&\quad\cong \mathbb F_p[v_1]\{1\}\\
&\qquad\oplus\bigoplus_{n,m}
 \frac{\mathbb F_p[v_1]}{(v_1^{r_n})}\{x_{n,m},x'_{n,m}\}.
\end{aligned}
$$ {.computation}

The sum runs over $n\ge1$ and $m\ge0$ with $p\nmid(m+1)$. The lengths of the $v_1$-towers satisfy $r_1=p$, $r_2=p^2$, and $r_n=p^n+r_{n-2}$ for $n\ge3$.

To describe the generators, start with $\lambda_1,\lambda_2,\mu$ of degrees $2p-1,2p^2-1,2p^2$ in the residue field calculation and put $\lambda_n=\lambda_{n-2}\mu^{(p-1)p^{n-3}}$ for $n\ge3$. Then $x_{n,m}$ and $x'_{n,m}$ reduce as follows.

$$
\begin{aligned}
x_{n,m}&\longmapsto\lambda_n\mu^{mp^{n-1}},\\
x'_{n,m}&\longmapsto\lambda_n\lambda_{n+1}\mu^{mp^{n-1}}.
\end{aligned}
$$

### Explanation {.explanation}

Both Bockstein spectral sequences start with the residue field algebra $\Lambda(\lambda_1,\lambda_2)\otimes\mathbb F_p[\mu]$. To compute with $\mathbb Z_{(p)}$ coefficients we adjoin a filtration variable $v_0$ representing $p$, and for $k(1)$ coefficients we adjoin $v_1$. Up to units the basic differentials are

$$
\begin{aligned}
d_{j+1}(\mu^{p^j})
 &=v_0^{j+1}\lambda_2\mu^{p^j-1},\\
d_{r_n}(\mu^{p^{n-1}})
 &=v_1^{r_n}\lambda_n
\end{aligned}
$$

for $j\ge0$ and $n\ge1$. The first spectral sequence computes the $p$-completion of the answer with $\mathbb Z_{(p)}$ coefficients. In the second, applying the Leibniz rule to $(\mu^{p^{n-1}})^{m+1}$ introduces a factor of $m+1$. This differential is nonzero precisely when $p\nmid(m+1)$, accounting for the restriction on $m$.

### Example. The first two $v_1$-towers

With $k(1)$ coefficients the lifts of $\lambda_1$ and $\lambda_2$ generate $v_1$-towers of lengths $p$ and $p^2$, respectively. With $\mathbb Z_{(p)}$ coefficients $\lambda_1$ lifts to a generator of infinite order, while $\lambda_2$ detects the class $a_1$ of order $p$.

## Sources

- [Angeltveit, Hill, and Lawson · Topological Hochschild homology of $\ell$ and $ko$ (2010)](https://arxiv.org/pdf/0710.4368#page=8) — Theorem 3.1, Lemma 3.2, and Proposition 3.4, with the split unit restored.
- [McClure and Staffeldt · On the topological Hochschild homology of $bu$, I (1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/McClure-Staff.pdf) — Theorems 6.2 and 7.1 on the mod-$p$ Adams differentials.
- [Angeltveit and Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195#page=63) — Theorem 8.13 at $p=2$.
