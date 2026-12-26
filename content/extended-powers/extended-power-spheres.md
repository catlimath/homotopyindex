---
kind: Power operations
objects: [sphere, bsigma, ku-periodic]
related: [bsigma-mod2-dyer-lashof]
names:
  - name: 'The square of 2 in complex K theory'
    heading: 'Example. $P_2(2)$ in $\mathrm{KU}^0(B\Sigma_2)$'
  - name: Morava E cohomology of QS^2
    heading: Example. The $E_n$-cohomology of $QS^2$
  - name: Bottom homology of extended powers of spheres
    heading: The orientation character
  - Extended powers of spheres
  - Thom spectrum of the permutation representation
  - name: Total power of 2 in KU
    heading: Example. $P_2(2)$ in $\mathrm{KU}^0(B\Sigma_2)$
index:
  - term: extended power
    principal: true
  - permutation representation
  - total power operation
---

# Extended powers of spheres

## Result

Let $\rho_m$ be the real permutation bundle of rank $m$ over $B\Sigma_m$. For $m\ge1$ and $d\in\mathbb Z$, the $m$th extended power of the $d$-sphere is the Thom spectrum
$$D_m(\Sigma^d\mathbb S)\simeq(B\Sigma_m)^{d\rho_m}.$$ {.primary}
For $d<0$ we use the virtual bundle $d\rho_m$.

## Details

### The permutation action {.explanation}

For $d\ge0$, the action of $\Sigma_m$ on $(\Sigma^d\mathbb S)^{\otimes m}$ comes from the permutation action on the one-point compactification of $(\mathbb R^d)^m$. Taking homotopy orbits gives the Thom spectrum of the associated bundle $d\rho_m$.

### Example. The $E_n$-cohomology of $QS^2$

Let $E=E_n$ be Morava $E$-theory and $u\in\pi_{-2}E$ a periodicity generator. Since $2\rho_m$ underlies the complex permutation bundle, the Thom isomorphism and periodicity give
$$E^0(D_m(\Sigma^2\mathbb S))\cong E^{-2m}(B\Sigma_m)=u^{-m}E^0(B\Sigma_m).$$
By the Snaith splitting we have an isomorphism of $E_0$-modules
$$E^0(QS^2)\cong\prod_{m\ge0}E^0(B\Sigma_m).$$
Under these isomorphisms the cup product of classes supported in factors $i$ and $j$ is given by the transfer
$$\begin{aligned}
E^0(B\Sigma_i)\otimes_{E_0}E^0(B\Sigma_j)&\longrightarrow E^0(B\Sigma_{i+j})\\
a\otimes b&\longmapsto\operatorname{tr}_{\Sigma_i\times\Sigma_j}^{\Sigma_{i+j}}(a\boxtimes b).
\end{aligned}$$
For example, the square of $1\in E^0(B\Sigma_1)$ is $\operatorname{tr}_1^{C_2}(1)\in E^0(BC_2)$. See also [$E$-cohomology of symmetric groups](#reference/cohomology-symmetric-groups).

### The orientation character {.paragraph}

Since $\det(\rho_m)=\operatorname{sgn}$, the action of $\Sigma_m$ on $H_{dm}(\Sigma^{dm}\mathbb S,\mathbb Z)$ is given by $\operatorname{sgn}^d$. For $m\ge2$ we have
$$H_{dm}(D_m(\Sigma^d\mathbb S),\mathbb Z)\cong
(\mathbb Z_{\operatorname{sgn}^d})_{\Sigma_m}\cong
\begin{cases}\mathbb Z&d\text{ even},\\
\mathbb Z/2&d\text{ odd},\end{cases}$$
where the middle term denotes coinvariants.

### Power operations {.paragraph}

Let $R$ be an $\mathbb E_\infty$ ring and $x\in\pi_dR$. The composite
$$\Sigma^{dm}\mathbb S\longrightarrow D_m(\Sigma^d\mathbb S)\xrightarrow{D_m x} D_m R\xrightarrow{\mu}R$$
represents $x^m$, where the first map includes the bottom cell and $\mu$ is induced by multiplication.

### Degree zero {.paragraph}

For $d=0$, $D_m\mathbb S\simeq\Sigma^\infty_+B\Sigma_m$. The map $\mu\circ D_m x$ represents the total power $P_m(x)\in R^0(B\Sigma_m)$, and the restriction of $P_m(x)$ along $*\to B\Sigma_m$ is $x^m$.

For $R=E_2$, see the [cohomology of $B\Sigma_m$](#reference/cohomology-symmetric-groups) and [calculations of the total power before quotienting by transfers](#reference/height-two-power-operations?at=e2-total-power).

### Example. $P_2(2)$ in $\mathrm{KU}^0(B\Sigma_2)$

Let $\sigma$ be the complex line bundle over $B\Sigma_2$ associated to the sign representation. Restriction to a point gives
$$\begin{aligned}
\mathrm{KU}^0(B\Sigma_2)&\longrightarrow\mathrm{KU}^0(*)\\
P_2(2)=3+\sigma&\longmapsto 4.
\end{aligned}$$

### The tensor square {.explanation}

The transposition acts on $\mathbb C^2\otimes\mathbb C^2$ by interchanging the factors. Its $+1$ and $-1$ eigenspaces have dimensions $3$ and $1$, respectively.

## Sources

- [Rezk · Lectures on power operations (2024)](https://rezk.web.illinois.edu/power-operation-lectures.pdf#page=2) — §2.2 and Example 2.3. Taking the bundle associated to the tensor square of $\mathbb C^2$ gives the class on $B\Sigma_2$.
- [Rezk · The congruence criterion for power operations in Morava E-theory (2009)](https://arxiv.org/pdf/0902.2499#page=12) — §3.23, Proposition 3.25 and §3.27. The convention here takes $q=-d$.
- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889#page=17) — Remark 4.19 and Examples 4.20–4.21. Restoring the trivial summand gives the full permutation bundle.
- [Strickland · Morava E-theory of symmetric groups (1998)](https://arxiv.org/pdf/math/9801125#page=9) — §§1.2 and 4 for transfers, Theorems 6.1–6.2, Lemma 7.1 and the proof of Corollary 7.2 for $QS^2$ and the Thom isomorphisms.
