---
title: The exterior and polynomial generators of $V(2)_*\mathrm{THH}(BP\langle 2\rangle)$ at $p\geq 7$
group: Algebraic K-theory and the cyclotomic trace
keywords: THH BP<2> V(2) redshift height three v3 topological Hochschild homology
objects:
  - thh-bp2
  - bp-truncated
  - v-two
related:
  - tc-bp2-v2
  - thh-bp-coefficients
  - thh-ell-hfp-coefficients
alsoIn:
  - homology
legacy: proposal
names:
  - V(2)_*THH(BP<2>) for p≥7
  - topological Hochschild homology of BP<2> with V(2) coefficients
  - name: V(2)-homotopy of the C_p Tate construction on THH(BP<2>) for p at least 7
    heading: Cyclotomic Frobenius
  - THH(BP<2>)
  - THH(BP⟨2⟩)
index:
  - primitive elements
  - Hurewicz homomorphism
  - Tate construction
  - Smith–Toda complex
aliases:
  - $V(2)_*\mathrm{THH}(\mathrm{BP}\langle2\rangle)\cong\Lambda(\lambda_1,\lambda_2,\lambda_3)\otimes\mathbb F_p[\mu_3]$ at $p\ge7$
kind: Homotopy groups
crossReferenceTitle: The exterior and polynomial generators of $V(2)_*\mathrm{THH}(BP\langle 2\rangle)$ at $p\geq 7$
---

# $V(2)$-homotopy of $\mathrm{THH}$

## Result

Fix a prime $p\ge7$ and let $B$ be the Hahn–Wilson $\mathbb E_3$ $\mathrm{BP}$-algebra $\mathrm{BP}\langle2\rangle$, so that $\pi_*B=\mathbb Z_{(p)}[v_1,v_2]$. Write $V(2)=\mathbb S/(p,v_1,v_2)$ and $V(2)_*X=\pi_*(V(2)\otimes X)$. Then as graded $\mathbb F_p$-algebras,

$$
\begin{aligned}
&V(2)_*\mathrm{THH}(B)\\
&\quad\cong \Lambda(\lambda_1,\lambda_2,\lambda_3)\otimes\mathbb F_p[\mu_3],\\
&|\lambda_i|=2p^i-1,\qquad |\mu_3|=2p^3.
\end{aligned}
$$ {.primary}

Here $\Lambda$ denotes the exterior algebra. We can specify the generators by their images in the mod $p$ homology of $X=\mathrm{THH}(B)$ under the generalized Hurewicz map induced by $V(2)\to\mathbb F_p$,

$$
\begin{aligned}
h_2\colon V(2)_*X&\longrightarrow H_*(X;\mathbb F_p)\\
\lambda_i&\longmapsto \sigma\bar\xi_i\\
\mu_3&\longmapsto \sigma\bar\tau_3 .
\end{aligned}
$$

We regard $H_*(B;\mathbb F_p)$ as a subalgebra of the dual Steenrod algebra, with bars denoting the conjugates of the Milnor generators. In the formulas for $h_2$ we apply the degree-one circle operator $\sigma$ to the images of these classes in $H_*(X;\mathbb F_p)$.

For $1\le i\le3$, Rognes’s classes $\lambda_i\in\pi_*\mathrm{THH}(\mathrm{BP})$ map to the $\lambda_i$ above under truncation $\mathrm{BP}\to B$ and change of coefficients $\mathbb S\to V(2)$.

## Details

### Explanation {.explanation}

With coefficients in $\mathbb F_p$, the Bökstedt spectral sequence gives

$$
\begin{aligned}
H_*X &\cong H_*B\otimes\mathbb F_p[\sigma\bar\tau_3]\\
&\qquad\otimes\Lambda(\sigma\bar\xi_1,\sigma\bar\xi_2,\sigma\bar\xi_3).
\end{aligned}
$$

Since $V(2)\otimes B\simeq\mathbb F_p$, the ordinary Hurewicz map identifies $V(2)_*X$ with the comodule primitives in $H_*V(2)\otimes H_*X$. The classes $1\otimes\sigma\bar\xi_i$ are already primitive and represent the $\lambda_i$.

The coaction on $\sigma\bar\tau_3$ has an extra term $\bar\tau_0\otimes\sigma\bar\xi_3$. Since $\bar\tau_0=-\tau_0$, the coaction on the unbarred $\tau_0$ in $H_*V(2)$ supplies the opposite term. Thus the primitive representing $\mu_3$ is

$$
1\otimes\sigma\bar\tau_3+\tau_0\otimes\sigma\bar\xi_3 .
$$

Augmenting the $H_*V(2)$ factor kills the correction and recovers $h_2$.

### Cyclotomic Frobenius {.paragraph}

On $V(2)$-homotopy the cyclotomic Frobenius $\varphi_p\colon X\to X^{tC_p}$ is localization at $\mu_3$. Writing $L=\Lambda(\lambda_1,\lambda_2,\lambda_3)$, we have

$$
\begin{aligned}
V(2)_*X&\longrightarrow V(2)_*(X^{tC_p})\\
L[\mu_3]&\hookrightarrow L[\mu_3^{\pm1}]\\
\lambda_i&\longmapsto\lambda_i\\
\mu_3&\longmapsto\mu_3 .
\end{aligned}
$$

In the $C_p$-Tate spectral sequence, $\varphi_p(\mu_3)$ is detected by a unit multiple of $t^{-p^3}$, where $|t|=-2$.

In Theorem 8.1, Angelini-Knoll and collaborators write $\hat\Gamma_1$ for $\varphi_p$ and $\mu$ for the degree-$2p^3$ class $\mu_3$. Here we reserve $\mu$ for the degree-two generator of $\mathrm{THH}_*(\mathbb F_p)$.

### Explanation {.explanation}

In the Tate spectral sequence we start with $L\otimes\Lambda(u_1)\otimes\mathbb F_p[t^{\pm1},\mu_3]$, where $|u_1|=-1$. The differentials we need are, up to units,

$$
\begin{aligned}
d_{2p^i}(t^{p^{i-1}-p^i})&\doteq t^{p^{i-1}}\lambda_i,\\
d_{2p^3+1}(u_1t^{-p^3})&\doteq t\mu_3
\end{aligned}
$$

with $1\le i\le3$ in the first line. This leaves $L\otimes\mathbb F_p[t^{\pm p^3}]$ at $E_\infty$. The identification of $t^{-p^3}$ up to a unit as a representative of $\varphi_p(\mu_3)$ follows by comparison with the analogous calculation for the Adams summand.

### Example. Last degree missed by Frobenius

The cokernel has a basis of monomials in which $\mu_3$ occurs with negative exponent. The largest possible degree is therefore

$$
|\lambda_1\lambda_2\lambda_3\mu_3^{-1}|=2p^2+2p-3 .
$$

In every higher degree Frobenius is an isomorphism on $V(2)$-homotopy.

### Bimodule coefficients at all primes {.paragraph}

For any $\mathbb E_3$ form of $B$ as in Angelini-Knoll–Culver–Höning, take $\mathbb F_p$ as a $B$-bimodule via $B\to\mathbb F_p$. Then $\mathrm{THH}_*(B;\mathbb F_p)\cong L[\mu_3]$ at every prime, including $2$.

Under reduction to $\mathrm{THH}_*(\mathbb F_p)=\mathbb F_p[\mu]$, the $\lambda_i$ vanish and $\mu_3$ maps to $\mu^{p^3}$. Here $\mu$ is the degree-two Bökstedt generator with Hurewicz image $\sigma\bar\tau_0$ at odd primes and $\sigma\bar\xi_1$ at $p=2$. For arbitrary $\mathbb E_1$ $\mathrm{MU}$-algebra forms, Angelini-Knoll’s preprint gives the same basis together with the action of $\mathrm{THH}_*(\mathrm{BP})$.

## Sources

- [Angelini-Knoll, Ausoni, Culver, Höning, and Rognes · Algebraic K-theory of elliptic cohomology (2025)](https://msp.org/gt/2025/29-2/gt-v29-n2-p02-p.pdf) — Propositions 3.1–3.3, Definition 3.4, §4, and Theorem 8.1, including the proof on p. 654.
- [Angelini-Knoll, Culver, and Höning · Topological Hochschild homology of truncated Brown–Peterson spectra I (2024)](https://arxiv.org/pdf/2106.06785) — Definition 2.1 and Proposition 2.9.
- [Angeltveit and Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195) — Theorem 5.12 and Corollary 5.13, especially the power relations on pp. 1254–1256.
- [Angelini-Knoll · Syntomic cohomology of truncated Brown–Peterson spectra (preprint, 2026)](https://arxiv.org/pdf/2602.14380v3) — Definition 2.1 and Proposition 2.13.
