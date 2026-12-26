---
kind: Maps
objects: [su-group, sp-group, bu, mu, ku-periodic, en]
aliases:
  - 'E_*(Omega Sp)'
  - 'MU_*(Omega Sp)'
  - 'KU_*(Omega Sp)'
  - 'complex oriented homology of Omega Sp'
  - 'symplectic loop quaternionification in Morava E homology'
related: [loop-sp-unitary-maps, bu-general-homology, bp-to-en, loop-sp-oriented-cohomology]
names:
  - Complex oriented homology of the loop symplectic group
  - Complexification and quaternionification on E-homology of loop groups
  - E_*(ΩSp)
  - name: loop quaternionification on Morava E homology modulo the maximal ideal at 2
    heading: Quaternionification modulo the maximal ideal at height $n$
index:
  - term: quaternionification
    principal: true
  - formal inverse
  - Schur P-functions
  - term: complexification
    principal: true
  - 2-series of a formal group law
---

# $E_*(\Omega Sp)$ and the maps to and from $E_*(\Omega SU)$

## Answer

$E_*(\Omega Sp)=E_*[z_1,z_3,z_5,\ldots]$, with $|z_j|=2j$. Quaternionification sends $b_1\mapsto 2z_1$ and $b_2\mapsto 2z_1^2-a_{11}z_1$, where $a_{11}$ is the coefficient of $XY$ in the formal group law. Complexification sends $z_1\mapsto b_1$.

## Scope

Let $E$ be a homotopy-commutative, complex-oriented ring spectrum with torsion-free coefficients $E_*$. We use uncompleted homology. Under $\Omega SU\simeq BU$, $b_j$ is the image of the class dual to $x^j$ in $E_{2j}(\mathbb{CP}^\infty)$ under the map classifying $L-1$, where $L$ is the tautological line and $x$ is the chosen orientation.

## Result

The stable Pontryagin ring is
$$E_*(\Omega Sp)\cong E_*[z_1,z_3,z_5,\ldots],\qquad |z_j|=|b_j|=2j.$$ {.primary}

Write $F$ for the formal group law, $\bar T=[-1]_F(T)$ for its inverse, and $[2]_F(T)=T+_F T$ for its $2$-series. Put $B(T)=1+\sum_{i\ge1} b_iT^i$ with coefficients in the [polynomial ring $E_*(BU)$](#reference/homology-bu?at=bu-general-homology). The following power series in $E_*[b_1,b_2,\ldots][[T]]$ fixes the normalization of every $z_j$.

$$P(T)=\frac{B(T)/B(\bar T)-1}{[2]_F(T)}.$$

Complexification $c\colon Sp\hookrightarrow SU$ embeds the symplectic algebra as the polynomial ring on the images of the odd-indexed $z_j$; even-indexed $z_j$ denote classes in the same ring, not extra generators.

$$\begin{aligned}
(\Omega c)_*\colon E_*[z_1,z_3,z_5,\ldots]&\hookrightarrow E_*[b_1,b_2,b_3,\ldots]\\
z_j&\longmapsto [T^{j-1}]P(T)\qquad(j\ge1).
\end{aligned}$$

Quaternionification $q\colon SU\hookrightarrow Sp$ is determined on all generators by the coefficients $\alpha_k=[T^k][2]_F(T)$.

$$\begin{aligned}
(\Omega q)_*\colon E_*[b_1,b_2,b_3,\ldots]&\longrightarrow E_*[z_1,z_3,z_5,\ldots]\\
b_j&\longmapsto \sum_{k=1}^j\alpha_k z_{j+1-k}.
\end{aligned}$$

For example, if $a_{11}=[XY]F(X,Y)$, then $z_2=z_1^2-a_{11}z_1$ and $(\Omega q)_*b_2=2z_1^2-a_{11}z_1$. In the embedded ring the image of $b_j$ is simply $[T^j]\big(B(T)/B(\bar T)\big)$.

## Details

### The formal quotient is integral {.explanation}

$B(T)-B(\bar T)$ is divisible by $T-\bar T$. Since $F(T,\bar T)=0$, $[2]_F(T)=F(T,T)-F(T,\bar T)$ is $T-\bar T$ times a power series with constant term $1$. Thus $P(T)$ does not require inverting $2$. For the additive law these are the [integral Schur $P$-function formulas](#reference/loop-space-homology?at=loop-sp-unitary-maps).

### Quaternionification modulo the maximal ideal at height $n$

At $p=2$ take $E_n$, $n\ge1$, in the graded Honda deformation coordinate. Reduce these polynomial algebras and their map modulo $\mathfrak m=(2,u_1,\ldots,u_{n-1})$. For the periodicity unit $|u|=-2$, the reduced $2$-series is $u^{1-2^n} T^{2^n}$. Hence

$$\bar b_j\longmapsto\begin{cases}0 & 1\le j<2^n,\\ u^{1-2^n}\,\bar z_{j+1-2^n} & j\ge2^n.\end{cases}$$

The first nonzero image is $\bar b_{2^n}\mapsto u^{1-2^n}\bar z_1$. The reduced map is surjective: $\bar b_{2^n+2k}$ hits a unit times the polynomial generator $\bar z_{2k+1}$ for every $k\ge0$.

## Sources

- [Nakagawa–Naruse · Generalized (co)homology of the loop spaces of classical groups and the universal factorial Schur P- and Q-functions](https://arxiv.org/abs/1310.8008v2) — §2.1 (torsion-free coefficients); Theorem 2.2(2) and Lemma 2.3 (line generators and injection); Proposition 2.4, (7), Example 2.7 and Theorem 2.8(1), pp. 8–10 (maps and polynomial generators). The exact division is also explained after (27), p. 18.
- [Goerss–Henn–Mahowald–Rezk · A resolution of the K(2)-local sphere at the prime 3 (2005)](https://annals.math.princeton.edu/wp-content/uploads/annals-v162-n2-p04.pdf) — §2, pp. 787–788: the graded $p$-typical coordinate for $E_n$ at a general prime, with $v_n=u^{1-p^n}$. The last formula specializes (7) by this $2$-series.
