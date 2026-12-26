---
kind: Cohomology
objects:
  - bu-covers
  - bu
related:
  - bu-cover-mod-p
  - bu-cover-primitives
  - bu-six-ordinary
  - bu-six-cohomology-map
  - bu-general-cohomology
names:
  - Singer divisibility of Chern classes
  - indecomposables of integral cohomology of BU<2k>
  - divisibility of c4 on BU<8>
  - fractional Chern classes on connected covers
  - rational cohomology of BU<2k>
  - Chern classes on BU<8>
  - name: Bott integrality on BU<2k>
    heading: The first nonzero Chern class
aliases:
  - Divisibility of Chern classes modulo decomposables
  - The integral class $j_k^*c_k$
  - Rational cohomology and restriction of Chern classes
title: Divisibility of the ordinary Chern classes
---

# Divisibility of the ordinary Chern classes

## Result

Let $s_k:X_k=BU\langle 2k\rangle\to BU$ be the $(2k-1)$-connected cover, $k\ge1$. For $1\le j<k$ we have $s_k^*c_j=0$. For $j\ge k$ let $\lambda_{k,j}$ be the largest integer dividing $s_k^*c_j$ modulo products of positive-degree integral classes. At each prime $p$,

$$
\nu_p(\lambda_{k,j})=
\max\left(0,\left\lceil\frac{k-1-\sigma_p(j-1)}{p-1}\right\rceil\right),
$$ {.primary}

where $\sigma_p(m)$ is the sum of the base-$p$ digits of $m$.

## Details

### The first nonzero Chern class {.paragraph}

In degree $2k$ there are no decomposables, so for a suitable generator $u_k\in H^{2k}(X_k;\mathbb Z)$ we have

$$
s_k^*c_k=(k-1)!\,u_k,\qquad
\rho_k^*u_k=-x_1\cdots x_k .
$$

Here $\rho_k:(\mathbb{CP}^\infty)^k\to X_k$ classifies the product $\prod_i(1-L_i)$ in connective complex $K$-theory, with $x_i=c_1(L_i)$ for the tautological lines $L_i$.

### Rational and integral rings {.paragraph}

Rationally the surviving Chern classes freely generate the cohomology of every cover,

$$
\begin{aligned}
s_k^*:H^*(BU;\mathbb Q)&\longrightarrow H^*(X_k;\mathbb Q)
 \cong\mathbb Q[c_k,c_{k+1},\ldots],\\
c_j&\longmapsto
\begin{cases}0&1\le j<k,\\ c_j&j\ge k.\end{cases}
\end{aligned}
$$

The first three rings are polynomial even integrally, though on $BU\langle6\rangle$ we need different generators.

$$
\begin{aligned}
H^*(BU;\mathbb Z)&=\mathbb Z[c_1,c_2,\ldots],\\
H^*(BSU;\mathbb Z)&=\mathbb Z[c_2,c_3,\ldots],\\
H^*(BU\langle6\rangle;\mathbb Z)&\cong\mathbb Z[u_3,z_4,z_5,\ldots],
\qquad |z_j|=2j.
\end{aligned}
$$

### Explanation {.explanation}

At $j=k$ the valuation is Legendre's formula for $\nu_p((k-1)!)$. The degree-$2k$ term of the Chern character $\prod_i(1-e^{x_i})$ is $(-1)^k x_1\cdots x_k$. Since the lower Chern classes vanish, this term also equals $(-1)^{k-1}\rho_k^*s_k^*c_k/(k-1)!$, giving the indicated sign.

Rationally the fibration $X_{k+1}\to X_k\to K(\mathbb Z,2k)$ kills the polynomial generator $c_k$ at each stage. The integral result for $X_3$ follows by comparison with the [mod-$p$ calculation](#reference/cohomology-bu-covers?at=bu-cover-mod-p) at every prime.

### Example. Which class defines $BU\langle8\rangle$?

On $BU\langle6\rangle$, $c_3=2u_3$ and $c_4$ is three times a generator of $H^8$. To obtain $BU\langle8\rangle$ we take the fiber of $u_3:BU\langle6\rangle\to K(\mathbb Z,6)$. Using $c_3$ would give multiplication by $2$ on $\pi_6$, leaving a $\mathbb Z/2$ in $\pi_5$ of the fiber.

## Sources

- [Singer · Connective fiberings over BU and U (1968)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/singer.pdf) — §9A, (9.1), and Theorem 9.7.
- [Ando, Hopkins, and Strickland · Elliptic spectra, the Witten genus and the theorem of the cube (2001)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — (2.24), Proposition 4.3, and Corollary 4.7.
