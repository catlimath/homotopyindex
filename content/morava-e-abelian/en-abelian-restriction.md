---
title: 'Pullback along a homomorphism of finite abelian $p$-groups'
kind: Cohomology
objects: [en, ba-finite, finite-abelian]
related: [en-abelian-ring, en-finite-abelian-eilenberg-maclane-maps]
names:
  - character matrix in E_n cohomology of BA
  - restriction in E_n^0(BA)
---
# Pullback along a homomorphism

## Result

Let $E=E_n$ and let $f\colon A=\prod_{i=1}^r C_{p^{k_i}}\to A'=\prod_{j=1}^d C_{p^{s_j}}$. Choose generating characters $\chi_i$ and $\psi_j$ of the respective factors. Write $z_i=(B\chi_i)^*t$ and $w_j=(B\psi_j)^*t$ for a coordinate $t$ on the formal group $\mathbb G$ of $E$.

If $\psi_j\circ f=\prod_i\chi_i^{m_{ij}}$, then
$$\begin{aligned}
(Bf)^*\colon E^0(BA')&\longrightarrow E^0(BA)\\
\frac{E_0[[w_1,\ldots,w_d]]}{([p^{s_j}]_{\mathbb G}(w_j))_j}
&\longrightarrow\frac{E_0[[z_1,\ldots,z_r]]}{([p^{k_i}]_{\mathbb G}(z_i))_i}\\
w_j&\longmapsto [m_{1j}]_{\mathbb G}(z_1)+_{\mathbb G}\cdots+_{\mathbb G}[m_{rj}]_{\mathbb G}(z_r).
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

The character $\psi_j\circ f$ classifies a tensor product of line bundles. Its Euler class is therefore the indicated sum in $\mathbb G$.

### From group generators to characters

Suppose each $C_{p^k}=\mathbb Z/p^k$ has the character $a\mapsto\exp(2\pi i a/p^k)$. If $(a_{ji})$ is the matrix of $f$ on the standard generators, then
$$m_{ij}\equiv\frac{p^{k_i}a_{ji}}{p^{s_j}}\pmod{p^{k_i}}.$$

### Explanation {.explanation}

The image of the $i$th generator in the $j$th factor is killed by $p^{k_i}$, so the quotient is integral. Evaluating $\psi_j\circ f$ on this generator gives $\exp(2\pi i a_{ji}/p^{s_j})$.

### Example. Reduction and inclusion

Let $z$ and $w$ be the Euler classes of the standard characters of $C_{p^2}$ and $C_p$, respectively. For reduction modulo $p$ and inclusion by multiplication by $p$, we have
$$\begin{aligned}
q\colon C_{p^2}&\twoheadrightarrow C_p,& (Bq)^*w&=[p]_{\mathbb G}(z),\\
i\colon C_p&\hookrightarrow C_{p^2},& (Bi)^*z&=w.
\end{aligned}$$

## Sources

- [Ando–Hopkins–Strickland · The sigma orientation is an $H_\infty$ map](https://arxiv.org/pdf/math/0204053) — §7, (7.1)–(7.2) and Proposition 7.3. The matrix formula follows by evaluating the dual homomorphism on the chosen generators.
