---
title: THH(ℓ) · Coefficients in F_p
kind: Homotopy groups
browse: trace
objects:
  - thh-ell
  - ell
  - hf
  - v-one
related:
  - thh-ell-mod-p-homology
  - thh-ell-hz-coefficients
  - thh-zp-p-complete
  - tc-ell-v1
  - thh-ell-p-local-homotopy
aliases:
  - THH(ell;HF_p)
  - THH(ell; F_p)
  - THH_*(ell;HF_p)
  - THH(ku;HF_2)
  - THH of ell with mod p coefficients
  - HF_p smash over ell THH(ell)
  - lambda_1 lambda_2 mu THH(ell)
  - $\pi_*\mathrm{THH}(\ell;\mathbb F_p)\cong E(\lambda_1,\lambda_2)\otimes\mathbb F_p[\mu]$
  - $V(1)_*\mathrm{THH}(\ell)\cong\Lambda(\lambda_1,\lambda_2)\otimes\mathbb F_p[\mu]$ at $p\ge5$
  - The algebra generators and degrees of $V(1)_*\mathrm{THH}(\ell)$ for the connective Adams summand at $p\geq 5$
names:
  - THH(ℓ;F_p)
  - THH of the Adams summand with coefficients in F_p
  - THH(ℓ;HF_p)
  - low-degree vanishing range in homotopy of THH of the connective Adams summand for p at least 5
  - name: V(1)-homotopy of THH of the Adams summand
    heading: $V(1)$-homotopy
  - name: V(1)_*THH(ℓ) for p≥5
    heading: $V(1)$-homotopy
index:
  - conjugate Milnor generators
  - Bockstein spectral sequence
  - Smith–Toda complex
  - higher Bocksteins
  - Hurewicz homomorphism
alsoIn:
  - homology
crossReferenceTitle: THH(ℓ) · Coefficients in F_p
---

# Residue field coefficients and cyclotomic Frobenius

## Result

Let $\ell$ be the $p$-local connective Adams summand, so that $\ell_*=\mathbb Z_{(p)}[v_1]$ with $|v_1|=2p-2$. At $p=2$ we have $\ell=ku_{(2)}$. For every prime $p$ the homotopy algebra of $\mathrm{THH}(\ell)$ with coefficients in the residue field $\mathbb F_p\simeq\ell/(p,v_1)$ is

$$
\begin{gathered}
\pi_*\mathrm{THH}(\ell;\mathbb F_p)
 \cong \Lambda_{\mathbb F_p}(\lambda_1,\lambda_2)[\mu],\\
|\lambda_i|=2p^i-1,\qquad |\mu|=2p^2.
\end{gathered}
$$ {.primary}

Here $\Lambda$ denotes an exterior algebra, and $\mu$ is also written $\mu_2$. We take coefficients by forming $\mathrm{THH}(\ell;\mathbb F_p)=\mathrm{THH}(\ell)\otimes_\ell\mathbb F_p$. This differs both from taking [ordinary mod-$p$ homology](#reference/thh-adams-summand?at=thh-ell-mod-p-homology) and from reducing the [integral homotopy groups](#reference/thh-adams-summand?at=thh-ell-p-local-homotopy) modulo $(p,v_1)$.

## Details

### $V(1)$-homotopy {.paragraph}

At odd primes we can also compute these groups as $V(1)_*\mathrm{THH}(\ell)$. Indeed, if $V(1)$ is the cofiber of the Adams $v_1$-map on $\mathbb S/p$, then $V(1)\otimes\ell\simeq\mathbb F_p$. At $p=3$ we use the multiplication obtained by base change over $\ell$. At $p=2$ there is no such Smith–Toda complex.

### Cyclotomic Frobenius {.paragraph}

For $X=\mathrm{THH}(\ell)$ we regard $X^{tC_p}$ as an $\ell$-algebra via $\ell\to X\xrightarrow{\varphi}X^{tC_p}$. With this convention the cyclotomic Frobenius on residue field coefficients inverts $\mu$. Explicitly, writing $\Lambda=\Lambda_{\mathbb F_p}(\lambda_1,\lambda_2)$, we have

$$
\begin{aligned}
\pi_*(X\otimes_\ell\mathbb F_p)
 &\xrightarrow{\varphi_*}\pi_*(X^{tC_p}\otimes_\ell\mathbb F_p)\\
\Lambda[\mu]&\longrightarrow\Lambda[\mu^{\pm1}]\\
\lambda_i&\longmapsto\lambda_i\\
\mu&\longmapsto\mu .
\end{aligned}
$$ {.computation}

The highest-degree class with a negative power of $\mu$ is $\lambda_1\lambda_2\mu^{-1}$ in degree $2p-2$, so $\varphi_*$ is an isomorphism above this degree.

### Detection in circle homotopy fixed points {.paragraph}

For $p\ge5$ the homotopy fixed point spectral sequence for $V(1)_*(X^{hS^1})$ has $E_2=\Lambda[t,\mu]$, where $t$ in bidegree $(-2,0)$ comes from $H^2(BS^1;\mathbb F_p)$. Under the unit, the images of $\alpha_1$ and $\beta'_1$ in $\pi_*V(1)$ and the class $v_2$ itself are detected, respectively, by

$$
t\lambda_1,\qquad t^p\lambda_2,\qquad t\mu .
$$

Here $\beta'_1\in\pi_*(\mathbb S/p)$ is the boundary of $v_2$ in the $v_1$-cofiber sequence. Thus $t\mu$ has degree $2p^2-2$, the degree of the polynomial generator $v_2$ acting on [$V(1)_*\mathrm{TC}(\ell)$](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1).

### Example. The finite Tate spectral sequence

In the $C_p$-Tate spectral sequence at $p\ge5$, the same class $t\mu$ is hit by a differential. Up to a unit,

$$
d_{2p^2+1}(u_1t^{-p^2})=t\mu ,
$$

where $u_1$ is the exterior generator from $H^1(C_p;\mathbb F_p)$ in total degree $-1$. The Frobenius image of $\mu$ is detected here by a unit multiple of $t^{-p^2}$.

## Sources

- [Hahn, Raksit, and Wilson · A motivic filtration on the topological cyclic homology of commutative ring spectra (preprint, 2025)](https://arxiv.org/pdf/2206.11208#page=44) — Theorems 6.1.1 and 6.1.4 and Remarks 6.1.2–3.
- [Rognes, Sagave, and Schlichtkrull · Logarithmic topological Hochschild homology of topological $K$-theory spectra (2018)](https://arxiv.org/pdf/1410.2170#page=20) — Notation 7.1 and Proposition 7.2.
- [Ausoni and Rognes · Algebraic $K$-theory of topological $K$-theory (2002)](https://www.math.univ-paris13.fr/~ausoni/papers/tcl.pdf#page=17) — Propositions 2.6 and 4.8, Definition 4.7, and Theorem 5.5 with its proof.
