---
kind: Homology
objects: [kn, em-spaces]
aliases:
  - '$K(n)_*K(\mathbb Z/2^r,n)$ and the adjacent coefficient maps'
  - 'The top Pontryagin algebra K(n)_* K(Z/2^r,n) and its coefficient maps'
  - 'Morava K-homology of K(Z/2^r,n) at the height'
  - 'K(2)_* K(Z/4,2)'
  - 'Frobenius orbits of top Morava K-homology'
related: [kn-finite-abelian-eilenberg-maclane, en-eilenberg-maclane-completed-homology, kn-eilenberg-maclane-prime-powers, kn-two-top-coefficient-maps]
names:
  - Morava K-homology of K(Z/2^r,n) at height n
  - Two-primary top Pontryagin ring
index:
  - étale algebra
  - Cartier dual
  - Dieudonné module
  - Galois descent
  - Frobenius
---

# $K(n)_*K(\mathbb Z/2^r,n)$ · The top Pontryagin algebra

## Answer

All generators can be taken in degree zero over the periodic coefficients. For odd height the degree-zero ring is the ring of $\mathbb F_2$-valued functions on $\mathbb Z/2^r$. At even height there are two $\mathbb F_2$ factors and $2^{r-1}-1$ quadratic-field factors.

## Scope

Let $X_r=K(\mathbb Z/2^r,n)$ with $n,r\ge1$. Use classical Honda $K$-theory at $p=2$ with $K(n)_*=\mathbb F_2[v_n^{\pm1}]$ and $D=|v_n|=2(2^n-1)$. Addition on $X_r$ induces the Pontryagin product.

## Result

The graded Pontryagin algebra is
$$\begin{aligned}
K(n)_*X_r&\cong K(n)_*\otimes_{\mathbb F_2} A_r,\\
A_r=K(n)_0X_r&\cong\begin{cases}
\displaystyle\prod_{j=1}^{2^r}\mathbb F_2,&n\text{ odd},\\[2pt]
\displaystyle\mathbb F_2\times\mathbb F_2\times\prod_{j=1}^{2^{r-1}-1}\mathbb F_4,&n\text{ even}.
\end{cases}
\end{aligned}$$ {.primary}
Omit the last product when it has no factors. The ring $A_r$ is concentrated in degree zero. In each degree divisible by $D$ the homology group has dimension $2^r$ over $\mathbb F_2$; it is zero in every other degree. For instance $K(2)_0K(\mathbb Z/4,2)=\mathbb F_2\times\mathbb F_2\times\mathbb F_4$.

Put $\epsilon=(-1)^{n-1}$, acting on $C_r=\mathbb Z/2^r$ by multiplication in the cyclic group. Choose compatible labels on the geometric points. The degree-zero ring is the function algebra
$$A_r\cong\{h\colon C_r\to\mathbb F_4:\ h(\epsilon a)=h(a)^2\},$$ {.computation}
with pointwise product. Thus $h$ is $\mathbb F_2$-valued for odd $n$, while $h(-a)=h(a)^2$ for even $n$. Its augmentation is evaluation at $0$. The [adjacent coefficient maps](#reference/morava-k-eilenberg-maclane?at=kn-two-top-coefficient-maps) use compatible cyclic labels.

## Details

### Why a quadratic field occurs {.explanation}

After two-periodification, the homology scheme at the top is Cartier dual to the $2^r$-torsion of the height-one formal group $H_n=\operatorname{Spf}K^0K(\mathbb Z,n+1)$. Here $K$ is the two-periodic Honda theory over $\mathbb F_2$. Geometrically the dual is the constant group $C_r$. To descend it, use the Dieudonné module of the height-$n$ Honda group over $\mathbb F_2$. The Honda formula $[2](x)=x^{2^n}$ identifies $[2]$ with the $n$th iterate of relative Frobenius. On the rank-$n$ covariant Dieudonné module this says $V^n=2$. Since $T^n-2$ is Eisenstein, it is the characteristic polynomial of $V$ over $\mathbb Q_2$, giving $\det V=2\epsilon$. The module of $H_n$ is the top exterior power, where $V$ acts by this determinant and $F$ by $\epsilon$. Thus the rank-one lattice agrees with that of the multiplicative formal group when $n$ is odd. When $n$ is even it is not isomorphic over $\mathbb F_2$, since Witt Frobenius there is the identity, but becomes isomorphic over $\mathbb F_4$ by rescaling with a unit on which Witt Frobenius acts by $-1$ (take $[a]-[a^2]$ for $a\in\mathbb F_4\setminus\mathbb F_2$). Consequently the character on the étale dual sends arithmetic Frobenius to $\epsilon$: in the nonsplit case it is the unique element of order two in $\mathbb Z_2^\times$. This sign occurs before reduction to level $2^r$, not as a scalar in $\mathbb F_2$.

When $\epsilon=-1$ the fixed labels are $0,2^{r-1}$; each remaining pair $\{a,-a\}$ contributes one $\mathbb F_4$. The reduction and doubling of labels are Cartier dual to the inclusion and doubling on the cohomological torsion subgroups. Finally the classical [top cup ring](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-bockstein-cohomology) is finite free over $K(n)^*$ on classes whose degrees are multiples of $D$. Duality gives the same support in homology. Adjoining $u$ with $u^{2^n-1}=v_n$, $|u|=2$, therefore does not change the degree-zero homology ring, and $v_n$ supplies every nonzero degree from degree zero.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 2.4.10(c)–(e), pp. 53–54; Corollary 3.3.3, p. 76; Definition 5.3.1 and Remarks 5.3.2–4, p. 126, for the top torsion, its Cartier dual and compatible identifications after splitting. Theorem 5.3.6 and its preceding evaluation pairing, p. 127, give the dual maps on the cyclic labels.
- [Chatham–Hahn–Yuan · Wilson Spaces, Snaith Constructions, and Elliptic Orientations (2024)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CHY2.pdf) — Recollection 5.2, p. 183, for the level-one top class; proof of Proposition 5.7, p. 184, for the classical-to-two-periodic extension; Example 6.7, Constructions 6.8–9 and Theorem 6.10, pp. 190–191, for the top exterior power and rank-one Dieudonné modules; Example 6.14, p. 192, for the nonsplit height-two Honda group.
- [Cheng · Poincaré Duality in Morava K-Theory for Classifying Spaces of Orbifolds](https://arxiv.org/pdf/1305.2731) — §6.2, opening paragraphs: the standard $p$-series.
- [Oort · Finite Group Schemes and p-Divisible Groups (2020)](https://research-portal.uu.nl/ws/portalfiles/portal/235017435/ICCM-2020-0008-0001-a005.pdf) — Theorem 4.3, p. 65: in the covariant convention relative Frobenius corresponds to $V$ and module rank is the height. The determinant is taken on the integral lattice, not its mod-$2$ reduction.
