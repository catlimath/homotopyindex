---
title: 'The $2$-primary $v_1$-periodic homotopy groups of $SU(3)$ by degree'
group: Height one and the image of J
keywords: 'SU(3) v1 periodic unstable homotopy groups special unitary group Bousfield Davis'
objects: [su-three]
related: [v1-e8-three, v1-e8-five]
legacy: proposal
aliases:
  - 'Stabilization from SU(3) to SU at 2'
names:
  - v1 periodic SU(3)
  - name: v1 periodic SU(3) inclusion
    heading: Stabilization $SU(3)\to SU$ at $p=2$
  - name: stabilization SU(3) to SU on periodic homotopy at 2
    heading: Stabilization $SU(3)\to SU$ at $p=2$
  - name: 2-primary v1-periodic groups of SU(3) by degree
    heading: $v_1$-periodic homotopy groups at $p=2$
  - Bousfield–Kuhn spectrum of SU(3)
  - 2-primary periodic groups of SU(3)
  - v1-periodic homotopy of SU(3) at 2
---

# $SU(3)$ and the inclusion $SU(3)\to SU$

## Result

Projection onto the last column of a matrix in $SU(3)$ gives a fiber sequence $S^3\to SU(3)\to S^5$. Hence we have a fiber sequence
$$\Phi_1 S^3\longrightarrow\Phi_1 SU(3)\longrightarrow\Phi_1 S^5.$$
By the [odd-sphere calculation](#reference/unstable-unitary-periodic-homotopy?at=bk-odd-spheres), both $\Phi_1 S^3$ and $\Phi_1 S^5$ are rationally trivial, so $\pi_i\Phi_1 SU(3)\cong v_1^{-1}\pi_i SU(3)$ at every prime.

## Details

### Odd primes

At an odd prime the last-column projection admits a section after $p$-localization. Substituting the two Moore spectra gives
$$\Phi_1 SU(3)\simeq\Sigma^2 L_{K(1)}(\mathbb S/p)\oplus\Sigma^4 L_{K(1)}(\mathbb S/p^2).$$ {.computation}
With this splitting, the maps in the fiber sequence are inclusion of the first summand and projection onto the second.

### Explanation {.explanation}

The bundle is classified by an element of $\pi_4 SU(2)=\pi_4 S^3\cong\mathbb Z/2$. Its pullback along a degree-two map of $S^5$ is trivial, and this map becomes an equivalence at every odd prime.

### Example. $p=3$

By the [odd-sphere calculation](#reference/unstable-sphere-goodwillie?at=v1-odd-spheres-odd), in degrees $3,4$ and $7,8$ only the $S^5$ summand contributes. Its order drops from $9$ to $3$.
$$\begin{aligned}
\pi_3\Phi_1 SU(3)&\cong\pi_4\Phi_1 SU(3)\cong\mathbb Z/9,\\
\pi_7\Phi_1 SU(3)&\cong\pi_8\Phi_1 SU(3)\cong\mathbb Z/3.
\end{aligned}$$

### $v_1$-periodic homotopy groups at $p=2$

For every $k\in\mathbb Z$, Davis and Potocka compute
$$\begin{array}{c|cc}
 &v_1^{-1}\pi_{2k-1} SU(3)&v_1^{-1}\pi_{2k} SU(3)\\ \hline
k\text{ even}&\mathbb Z/4&\mathbb Z/4\\
k\text{ odd}&\mathbb Z/2&\mathbb Z/2
\end{array}$$ {.primary}
In particular $\Phi_1 S^3\to\Phi_1 SU(3)\to\Phi_1 S^5$ does not split at $p=2$. In degree $4$ the inclusion of the fiber induces a map
$$\pi_4\Phi_1 S^3\cong(\mathbb Z/2)^2\longrightarrow\pi_4\Phi_1 SU(3)\cong\mathbb Z/4,$$
which cannot be injective.

### Explanation {.explanation}

By the calculation for $S^3$, the source is $\pi_0 L_{K(1)}(\mathbb S/2)$. The [$K(1)$-local sphere](#reference/local-sphere-homotopy?at=k1-sphere-odd) has $\pi_0\cong\mathbb Z_2\oplus\mathbb Z/2$ and $\pi_{-1}\cong\mathbb Z_2$. The cofiber sequence for multiplication by $2$ identifies the source with $(\mathbb Z_2\oplus\mathbb Z/2)/2$.

### Stabilization $SU(3)\to SU$ at $p=2$

Let $j\colon SU(3)\hookrightarrow SU$ be the block inclusion. The target groups depend on the [convention for periodic homotopy](#reference/unstable-unitary-periodic-homotopy?at=v1-stable-su). With $e_k=2$ for even $k$ and $e_k=1$ for odd $k$, the classical map in even degrees is the injection
$$\begin{aligned}
v_1^{-1}\pi_{2k}(j)\colon\mathbb Z/2^{e_k}&\hookrightarrow\mathbb Q_2/\mathbb Z_2,\\
\operatorname{im}\big(v_1^{-1}\pi_{2k}(j)\big)&=2^{-e_k}\mathbb Z_2/\mathbb Z_2.
\end{aligned}$$
In odd degrees the target is zero.

On the homotopy groups of the Bousfield–Kuhn spectra, $\pi_i\Phi_1(j)=0$ for every $i$, since the source is finite and the target is torsion-free. The map of spectra $\Phi_1(j)$ cannot be null, since it induces a nonzero map on the fibers of rationalization.

### Why the even classical map is injective {.explanation}

Consider the cofinal sequence $SU(3)\subset SU(5)\subset SU(7)\subset\cdots$. For odd $N$, the natural $2$-primary periodic spectral sequence for $SU(N)$ vanishes above filtration $2$ and in even internal degrees. In stem $2k$, only $E_2^{1,2k+1}$ can contribute, and it survives. In the category $\mathcal A$ of stable $2$-adic Adams modules this term is
$$\operatorname{Ext}^1_{\mathcal A}(D(SU(N)),\mathbb Z_2(k)).$$
Here $D(X)=QK^1(X;\mathbb Z_2)/\operatorname{im}\psi^2$, $Q$ denotes indecomposables, and $\mathbb Z_2(k)$ is concentrated in odd degree, with $\psi^a$ acting by $a^k$ for odd $a$.

For $Q_m=SU(2m+1)/SU(2m-1)$, Davis–Potocka give the exact sequence $0\to D(Q_m)\to D(SU(2m+1))\to D(SU(2m-1))\to0$. Their matrix for $\psi^2$ on the two generators of $QK^1(Q_m;\mathbb Z_2)$ has nonzero determinant, so $D(Q_m)$ is finite. It has no nonzero map to the torsion-free coefficient module. The long exact sequence of $\operatorname{Ext}$ therefore gives an injection on the filtration-one terms under each block inclusion. The classical groups commute with this filtered colimit because their tests are finite suspended Moore spaces. Thus the map from $SU(3)$ into the Prüfer group is injective, with image its unique subgroup of the indicated order. This argument uses the classical convention throughout.

## Sources

- [Davis–Potocka · 2-primary v₁-periodic homotopy groups of SU(n) revisited](https://www.lehigh.edu/~dmd1/sun2long.pdf) — §3, author PDF pp. 7, 12, 14–16, especially Theorem 3.4 and Lemma 3.5, for the natural spectral sequence and the two-rank inclusion; Theorems 1.2(1) and 8.1 for the groups of $SU(3)$.
- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Lemmas 8.3 and 8.6 and Example 8.11. The fiber sequence, the comparison in degree four, and the stabilization calculation are deductions.
- [Bendersky–Davis · A stable approach to an unstable homotopy spectral sequence (2003)](https://doi.org/10.1016/S0040-9383%2802%2900102-7) — Theorem 1.1 and §§2 and 5 for naturality of the periodic spectral sequence.
- [Lafont–Neofytidis · Sets of degrees of maps between SU(2)-bundles over the 5-sphere (2019)](https://arxiv.org/pdf/1710.10440) — §§3–4 for the last-column projection and the even-degree pullback.
- [Heuts · Lie algebras and vₙ-periodic spaces (2018)](https://arxiv.org/pdf/1803.06325#page=9) — pp. 8–9, just before Corollary 2.16, for the odd-primary sphere calculation of Thompson and Bousfield.
- [Henn · A mini-course on Morava stabilizer groups and their cohomology](https://arxiv.org/html/1702.05033) — Theorem 6.4 for the $K(1)$-local sphere at $p=2$.
- [Davis · From representation theory to homotopy groups](https://arxiv.org/abs/math/9812057) — Theorem 4.1: Bousfield's presentation of $v_1^{-1}\pi_{2t}$ and $v_1^{-1}\pi_{2t-1}$; display (5.7) in the proof of Proposition 5.5: the groups of $S^{2m+1}$, using $PK^1(S^{2m+1};\widehat{\mathbb Z}_p)$ cyclic with $\psi^k=k^m$.
