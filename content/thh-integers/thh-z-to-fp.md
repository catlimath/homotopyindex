---
title: THH of Z to THH of Fp · Map induced by reduction mod p
kind: Homotopy groups
browse: trace
objects:
  - thh-z
  - thh-fp
  - hz
  - hf
aliases:
  - THH(Z) to THH(Fp)
  - THH(Z)->THH(F_p)
  - reduction map THH integers prime field
  - Bockstein THH(Z) THH(Fp)
  - $\mathrm{THH}(\mathbb Z)\to\mathrm{THH}(\mathbb F_p)$ · Zero in positive degrees, Bocksteins on spectra
related:
  - thh-bokstedt-integers
  - thh-bokstedt-perfect-fields
  - thh-fp-relative-z
arrows:
  - from: thh-z
    to: thh-fp
    role: named
names:
  - reduction from THH(Z) to THH(F_p)
  - THH of Z to THH of Fp
  - mod p homotopy of THH of the integers
  - topological Hochschild homology of the integers with F_p coefficients
  - name: nonzero map of spectra THH(Z) to THH(F_p) on the positive summands
    heading: Reduction on Eilenberg–MacLane summands
  - name: Bockstein in the mod p reduction map of THH(Z)
    heading: Bocksteins
index:
  - term: Bockstein homomorphism
    principal: true
  - coefficient reduction
crossReferenceTitle: THH of Z to THH of Fp · Map induced by reduction mod p
---

# Mod $p$ homotopy and reduction to $\mathbb F_p$

## Result

Let $X=\mathrm{THH}(A)$ for $A=\mathbb Z$ or $\mathbb Z_{(p)}$. The cofiber $X/p$ of multiplication by $p$ inherits a ring structure from the identification $X/p\simeq X\otimes_A\mathbb F_p$, even at $p=2$. In bimodule coefficient notation this is $\mathrm{THH}(A;\mathbb F_p)$. Reduction $A\to\mathbb F_p$ induces the following map on spectra and on their homotopy rings.

$$
\begin{aligned}
X/p &\longrightarrow \mathrm{THH}(\mathbb F_p)\\
\mathbb F_p[\mu_1]\otimes\Lambda(\lambda_1)
&\longrightarrow \mathbb F_p[\mu_0]\\
\mu_1 &\longmapsto \mu_0^p\\
\lambda_1 &\longmapsto 0
\end{aligned}
$$ {.primary}

For a choice of Bökstedt generator $\mu_0$ in degree two, $\mu_1$ is the unique lift of $\mu_0^p$ in degree $2p$. Its mod $p$ Bockstein $\lambda_1=\beta(\mu_1)$ is the exterior generator in degree $2p-1$.

The ring on the left is $V(0)_*X=\pi_*(X/p)$. To obtain ordinary mod $p$ homology $H_*(X;\mathbb F_p)$ as a graded algebra, one tensors this ring over $\mathbb F_p$ with $H_*(A;\mathbb F_p)$.

## Details

### Explanation {.explanation}

For $k\ge 1$, let $C_k=\pi_{2pk-1}X\cong A/(pk)A$. The two mod $p$ classes $\lambda_1\mu_1^{k-1}$ and $\mu_1^k$ come from the same cyclic group $C_k$, since the coefficient sequence gives

$$
\pi_{2pk-1}(X/p)\cong C_k/pC_k,\qquad
\pi_{2pk}(X/p)\cong C_k[p],
$$

where $C_k[p]$ is the subgroup killed by $p$. Under these identifications the primary Bockstein is the composite $C_k[p]\hookrightarrow C_k\twoheadrightarrow C_k/pC_k$. It vanishes when $p\mid k$, since then $C_k[p]\subseteq pC_k$.

To compute the products and the reduction map, we can use the [relative calculation for $\mathbb Z_p$](#reference/thh-p-adic-integers?at=thh-zp-relative-uniformizer), since $A\to\mathbb Z_p$ induces a mod $p$ equivalence on cyclic bar constructions. In that calculation $x^p$ survives with mod $p$ coefficients and maps to $\mu_0^p$ under reduction.

### Bocksteins {.paragraph}

The primary Bockstein $\beta(\mu_1^k)=k\lambda_1\mu_1^{k-1}$ vanishes whenever $p$ divides $k$. In this case $\mu_1^k$ supports a higher differential in the $p$-Bockstein spectral sequence.

In $E_1=\pi_*(X/p)[v_0]\Rightarrow\pi_*(X^\wedge_p)$, the class $v_0$ represents $p$ in filtration one. For every $k\ge 1$ the first nonzero differential on $\mu_1^k$ is

$$
d_r(\mu_1^k)\doteq v_0^r\lambda_1\mu_1^{k-1},
\qquad r=1+v_p(k).
$$

Here $\doteq$ denotes equality up to a unit in $\mathbb F_p$, and $p^r$ is the order of the $p$-primary summand in degree $2pk-1$.

### Reduction on Eilenberg–MacLane summands {.paragraph}

Reduction $f\colon X\to\mathrm{THH}(\mathbb F_p)$ is zero on positive homotopy groups, yet it does not factor through the augmentation $X\to A$. In the Eilenberg–MacLane splittings as $A$-modules, the nonzero components in positive degrees are indexed by $k\ge 1$. Up to a unit, the $k$th component is

$$
\Sigma^{2pk-1}(A/(pk)A)
\xrightarrow{\;\partial_{pk}\;}
\Sigma^{2pk}A
\longrightarrow \Sigma^{2pk}\mathbb F_p.
$$

Here $\partial_{pk}$ is the boundary for multiplication by $pk$, and the second arrow is reduction modulo $p$. The composite is nonzero even when $\beta(\mu_1^k)=0$.

### Explanation {.explanation}

The map $X/p\to\mathrm{THH}(\mathbb F_p)$ above is adjoint to $f$ under extension of scalars. It sends $\mu_1^k$, the class in degree $2pk$ coming from $\mathrm{Tor}_1^A(A/(pk)A,\mathbb F_p)$, to $\mu_0^{pk}$. This detects a generator of $\mathrm{Ext}^1_A(A/(pk)A,\mathbb F_p)\cong\mathbb F_p$, represented by the displayed composite.

Its fiber, up to suspension, realizes the nonsplit extension of $A/(pk)A$ by $\mathbb F_p$ with middle term $A/(p^2k)A$. Thus the component is nonzero even as a map of spectra. The augmentation kills every positive summand.

### Example. The square at $p=2$

The square $\mu_1^2$ in degree eight has zero primary Bockstein. Here $r=2$, so $d_2(\mu_1^2)=v_0^2\lambda_1\mu_1$, in agreement with $\pi_7\mathrm{THH}(\mathbb Z)=\mathbb Z/4$. The image $\mu_0^4$ of $\mu_1^2$ detects the nonzero component $\Sigma^7\mathbb Z/4\to\Sigma^8\mathbb F_2$.

## Sources

- [Bökstedt · The topological Hochschild homology of $\mathbb Z$ and $\mathbb Z/p$ (preprint, 1985)](https://pi.math.cornell.edu/~dmehrle/notes/references/bokstedt2.pdf#page=3) — Theorem 1.1(b)–(c) for the reduction map from $\mathbb Z$. Localization gives the case of $\mathbb Z_{(p)}$.
- [Angelini-Knoll, Culver, and Höning · Topological Hochschild homology of truncated Brown–Peterson spectra, I (2024)](https://msp.org/agt/2024/24-5/agt-v24-n5-p03-p.pdf#page=10) — Example 2.5, Proposition 2.7, Lemma 3.4, and Corollary 3.7 with $n=0$.
- [Angeltveit and Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195#page=31) — Theorem 5.12(a) and its proof with $m=1$ and $m=0$ for ordinary homology and the power relations.
- [Krause and Nikolaus · Bökstedt periodicity and quotients of DVRs (2022)](https://arxiv.org/pdf/1907.03477#page=13) — Theorem 3.1, Remark 4.3, and Proposition 4.5, from which the reduction formula follows.
