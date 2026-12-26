---
title: '$K(n)$-homology of $K(\mathbb Z/2^r,q)$ below the height'
kind: Homology
objects: [kn, em-spaces]
aliases:
  - 'Morava K-homology of K(Z/2^r,q) below the height'
  - 'K(n)_* K(Z/2^r,q)'
  - 'Morava K homology of finite cyclic Eilenberg Mac Lane spaces at 2'
  - 'truncated polynomial Pontryagin algebra at the prime 2'
related: [kn-two-top-pontryagin, kn-finite-abelian-eilenberg-maclane, kn-eilenberg-maclane-prime-powers]
names:
  - Morava K-homology of K(Z/2^r,q) below height n
  - Two-primary Pontryagin ring below the height
  - name: geometric Pontryagin ring for K(3) homology of K(Z/2,2)
    heading: Example. Height three, space degree two
index:
  - Pontryagin duality
  - truncated polynomial algebra
  - Honda formal group
---

# $K(n)_*K(\mathbb Z/2^r,q)$ below the height

## Answer

For $1\le q<n$, the unreduced homology is free of rank $2^{r\binom nq}$ and is concentrated in even degrees. Over an algebraically closed two-periodic coefficient field its degree-zero Pontryagin ring is the **cup ring in complementary space degree** $n-q$. The geometric truncations below do not assign exponents to classical generator degrees.

## Scope

Let $X_r=K(\mathbb Z/2^r,q)$, with $1\le q<n$ and $r\ge1$. Classical Honda $K(n)$-homology has coefficients $K(n)_*=\mathbb F_2[v_n^{\pm1}]$ with $|v_n|=2(2^n-1)$. The Pontryagin product comes from addition on $X_r$.

## Result

The graded $K(n)_*$-module is free of rank $2^{r\binom nq}$ and concentrated in even degrees. For $q=1$ take $a_i$ dual to $z^{2^i}$ for the standard Honda Euler class $z$ on $B(\mathbb Z/2^r)$. In particular $a_0$ is dual to $z$.
$$\begin{gathered}
K(n)_*B(\mathbb Z/2^r)\cong K(n)_*[a_0,\ldots,a_{nr-1}]/(a_i^2-c_i:0\le i<nr),\\|a_i|=2^{i+1},\qquad c_i=\begin{cases}0,&i<n-1,\\ v_n^{2^{i-n+1}}a_{i-n+1},&i\ge n-1.\end{cases}
\end{gathered}$$ {.computation}

**Two-periodic coefficients.** Let $k=\overline{\mathbb F}_2$ and let $K_{\mathrm{per}}$ be the two-periodic Honda theory over $k$. For $1\le q<n$, a normalization of the top height-one formal group gives a $k$-algebra isomorphism
$$\begin{aligned}
(K_{\mathrm{per}})_0 X_r&\cong K_{\mathrm{per}}^0K(\mathbb Z/2^r,n-q)\\
&\cong\bigotimes_g k[z_g]/(z_g^{\,2^{h_r(g)}}).
\end{aligned}$$ {.primary}
Here $g$ runs over the ordered compositions of $n$ into $m=n-q$ positive parts and $h_r(g)=\sum_{j=0}^{r-1}g_{m-j}$, with $g_{i+m}=g_i$. All $z_g$ are in degree zero of the two-periodic theory. The first isomorphism comes from the ordinary cup-product pairing into space degree $n$, using the character pairing $(a,b)\mapsto ab/2^r\bmod\mathbb Z$ to identify the two cyclic coefficient groups as Pontryagin duals. These exponents belong to the geometric algebra in degree zero. They give no pairing with classical generator degrees in the middle range. See the [finite cup calculation](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-finite-abelian-eilenberg-maclane) for the geometric exponents.

For $q=n$ the [classical top Pontryagin ring](#reference/morava-k-eilenberg-maclane?at=kn-two-top-pontryagin) is a product of fields tensored with $K(n)_*$. For $q>n$ collapse induces $K(n)_*X_r\cong K(n)_*$.

## Details

### Example. Height three, space degree two

At $r=1$ the classical module has rank $8$. After two-periodification and extension to $k$, the degree-zero Pontryagin ring is $k[z]/(z^8)$: the complementary space is $B(\mathbb Z/2)$ at height three. The corresponding geometric **cup** ring of $K(\mathbb Z/2,2)$ has two generators, with truncation exponents $2$ and $4$.

## Sources

- [Hopkins–Lurie · Ambidexterity in $K(n)$-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 2.4.10(d),(e), pp. 53–54, for the height of the finite torsion and the trivial range; proof of Proposition 2.4.13, pp. 58–61, for the ungraded truncations; Remarks 5.3.3–4, Notation 5.3.5 and Theorem 5.3.6, pp. 126–127, for the normalized pairing and Cartier duality.
- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorems 5.5–5.7, pp. 710–711, for the cyclic Euler-dual generators and their Pontryagin powers.
- [Johnson–Wilson · The Brown–Peterson homology of elementary $p$-groups](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-epg.pdf) — Appendix, pp. 451–452, for the cyclic space computation and the even bar spectral sequence at $p=2$. The calculation on the classifying space uses its standard Honda $2$-series, not an unnormalized power operation on a higher Eilenberg–Mac Lane space.
