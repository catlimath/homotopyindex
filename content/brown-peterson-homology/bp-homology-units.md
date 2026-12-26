---
kind: Homology
objects:
  - bp
names:
  - Left and right units in E-homology of BP
  - Hazewinkel and Araki generators in E homology of BP
title: The two units
---

# The two units

## Result

Let $V=\pi_*\mathrm{BP}=\mathbb Z_{(p)}[v_1,v_2,\ldots]$ and $\Gamma=\mathrm{BP}_*(\mathrm{BP})=V[t_1,t_2,\ldots]$. On Hazewinkel generators $v_n$ and logarithm coefficients $\ell_n$ ($n\ge1$), the two inclusions of $\mathrm{BP}$ into $\mathrm{BP}\otimes\mathrm{BP}$ induce the maps

$$
\begin{aligned}
\eta_L,\eta_R &: V\longrightarrow\Gamma,\\
\eta_L(v_n)&=v_n,\\
\eta_R(\ell_n)&=\sum_{i+j=n}\ell_i t_j^{p^i},\\
\eta_R(v_n)&=p\,\eta_R(\ell_n)
-\sum_{i=1}^{n-1}\eta_R(\ell_i)\,\eta_R(v_{n-i})^{p^i}.
\end{aligned}
$$ {.primary}

Here $t_0=\ell_0=1$, and for the universal $p$-typical formal group law $F$ the Hazewinkel generators are defined recursively by

$$
\log_F(x)=\sum_{i\ge0}\ell_i x^{p^i},
\qquad p\ell_n=\sum_{i=0}^{n-1}\ell_i v_{n-i}^{p^i}.
$$

Although the $\ell_i$ lie in $V\otimes\mathbb Q$, the denominators cancel in $\eta_R(v_n)\in\Gamma$. In particular, to compute $\eta_R(v_n)$ modulo $p$ we reduce only after this cancellation.

## Details

### Explanation {.explanation}

Since the [strict isomorphism](#reference/brown-peterson-homology?at=bp-oriented-homology) $\phi:F_R\to F_L$ is a sum with respect to $F_L$, we have

$$
\log_{F_R}(x)=\log_{F_L}(\phi(x))=\sum_{j\ge0}\log_{F_L}(t_jx^{p^j}).
$$

The coefficient of $x^{p^n}$ on the left is $\eta_R(\ell_n)$. Substituting the resulting expression into the Hazewinkel recursion for $F_R$ gives the formula for $\eta_R(v_n)$.

### Invariant ideals {.paragraph}

An ideal $I\subset V$ is invariant if $\eta_R(I)\subseteq I\Gamma$, where $I\Gamma$ is formed using $\eta_L$. For $n\ge1$, the ideal $I_n=(p,v_1,\ldots,v_{n-1})$ is invariant, and

$$
\eta_R(v_n)\equiv v_n\pmod{I_n\Gamma}.
$$

In other words, $v_n$ is a cocycle in degree zero of the cobar complex with coefficients in $V/I_n$.

### Example. The first two generators

$$
\begin{aligned}
\eta_R(v_1)&=v_1+p t_1,\\
\eta_R(v_2)&\equiv v_2+v_1t_1^p-v_1^p t_1\pmod p.
\end{aligned}
$$

Since $d^0(v_1)=(\eta_R-\eta_L)(v_1)=p t_1$, the connecting homomorphism for $0\to V\xrightarrow{p}V\to V/p\to0$ sends $v_1\bmod p$ to $\alpha_1=[t_1]$.

### Araki generators {.paragraph}

In Araki’s convention the sum defining $p\ell_n$ extends to $i=n$, with $v_0=p$. Thus $v_1^{\mathrm{Ar}}=(p-p^p)\ell_1$, so $\eta_R(v_1^{\mathrm{Ar}})=v_1^{\mathrm{Ar}}+(p-p^p)t_1$.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Rog20.pdf#page=10) — §3, (3.1)–(3.3).
- [Ravenel · A novice’s guide to the Adams–Novikov spectral sequence (1978)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/Novice.pdf#page=18) — Theorems 3.12–3.14 and the examples following them, (3.15), Theorem 5.3, and Corollary 5.4.
