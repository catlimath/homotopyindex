---
kind: Coefficients
objects:
  - mso
  - mo
aliases:
  - MSO coefficients
  - oriented bordism groups
  - oriented cobordism groups
  - Ω^SO_n
  - homotopy groups of MSO
  - Wall oriented cobordism torsion
  - Oriented bordism groups $\Omega^{SO}_n$ through dimension $12$
  - MSO · Oriented bordism groups through dimension 12
  - '$\pi_*\mathrm{MSO}\to\pi_*\mathrm{MO}$: forgetting the orientation'
  - MSO to MO · Forgetting the orientation
  - MSO to MO
  - oriented to unoriented bordism
  - forgetful map oriented bordism
  - which manifolds are bordant to orientable ones
related:
  - mso-modulo-torsion
  - mo-coefficients
names:
  - Ω_n^{SO}
  - Ω^{SO}_n
  - MSO coefficients through dimension 12
  - oriented bordism groups
  - table of oriented cobordism groups
  - Wall's derivation for torsion in oriented bordism
  - torsion generators of oriented bordism in dimensions 5 9 10 and 11
  - forgetful map from oriented to unoriented bordism
  - kernel of MSO to MO on coefficients
  - Wall's criterion for the image of oriented bordism in unoriented bordism
index:
  - Stiefel–Whitney numbers
  - Pontryagin numbers
  - Dold manifold
  - Wall's derivation
  - 2-torsion
arrows:
  - from: mso
    to: mo
    role: named
degreeTable:
  object: mso
  first: 0
  column: 1
title: The groups $\pi_*MSO$ and the map forgetting orientation
---

# The groups $\pi_*MSO$ and the map forgetting orientation

## Result

Let $\rho\colon MSO_*\to MO_*$ forget orientation, and let $T_*\subset MSO_*$ be the torsion ideal. Wall’s subring $W_*\subset MO_*$ consists of classes that admit a representative on which $w_1$ lifts to an integral class. In terms of the degree $-1$ derivation $d$ on $W_*$ described below, we have

$$
\begin{aligned}
\ker\rho&=2MSO_*,\\
\rho(MSO_*)&=\ker(d\colon W_*\to W_{*-1}),\\
\rho|_{T_*}\colon T_*&\xrightarrow{\ \cong\ }\operatorname{im} d.
\end{aligned}
$$ {.primary}

Equivalently, a class in $MO_*$ admits an oriented representative precisely when all its Stiefel–Whitney numbers containing $w_1$ vanish.

## Table

Oriented bordism through dimension twelve.

Data: [mso-low-groups.csv](mso-low-groups.csv)

## Details

### Wall’s generators {.paragraph}

In this section Wall’s generators $X_{2k}$ replace the [real projective spaces](#reference/unoriented-oriented-bordism?at=mo-coefficients) by mapping tori except when $k$ is a power of two. In those exceptional degrees $X_{2k}=[\mathbb{RP}^{2k}]$.

For every other positive $k$, write $2k=2^r(2s+1)$ with $r,s\ge 1$ and set $m=2^r-1$, $n=2^rs$. Wall pairs the Dold manifold $P(m,n)$ with a mapping torus $Q(m,n)$ to give generators

$$
\begin{aligned}
X_{2k-1}&=[P(m,n)],\\
X_{2k}&=[Q(m,n)].
\end{aligned}
$$

Here $P(m,n)$ is the quotient of $S^m\times\mathbb{CP}^n$ by the involution acting antipodally on the sphere and by conjugation on projective space. Reflection of $S^m$ across a hyperplane induces an involution of $P(m,n)$ whose mapping torus is $Q(m,n)$.

The ring $W_*$ is polynomial on all these pairs together with the squares $X_{2k}^2$ for $k$ a power of two. The derivation $d$ vanishes on these squares and acts on each pair by

$$
\begin{aligned}
dX_{2k}&=X_{2k-1},\\
dX_{2k-1}&=0.
\end{aligned}
$$

### Products {.paragraph}

We can choose generators $h_{4k}$ of the [torsion-free quotient](#reference/unoriented-oriented-bordism?at=mso-modulo-torsion) and lifts to $MSO_*$, also denoted by $h_{4k}$, so that $\rho(h_{4k})=X_{2k}^2$. Every class in $MSO_*$ then has a unique expression as an integral polynomial in the $h_{4k}$ plus a torsion class. Since $\rho$ is injective on $T_*$, we can compute products with a torsion factor in $MO_*$ by

$$
\begin{aligned}
\rho(h_{4k}t)&=X_{2k}^2\rho(t),\\
\rho(tu)&=\rho(t)\rho(u)
\end{aligned}
\qquad(t,u\in T_*).
$$

The formula for $h_{4k}t$ uses this choice of generators and lifts. For complex projective spaces the forgetful map gives

$$
\rho([\mathbb{CP}^n])=[\mathbb{RP}^n]^2\in MO_{2n}.
$$

### Additive groups {.paragraph}

Let $f_n$ count partitions of $n$ into positive multiples of $4$, and let $b_n$ count monomials of degree $n$ in Wall’s polynomial generators of $W_*$. In degree zero we count the empty partition and the unit, respectively. Starting with $t_{-1}=0$, we obtain for $n\ge0$

$$
\begin{aligned}
t_n&=b_n-f_n-t_{n-1},\\
MSO_n&\cong\mathbb Z^{f_n}\oplus(\mathbb Z/2)^{t_n}.
\end{aligned}
$$

### Explanation {.explanation}

For $[M]\in W_n$, choose a map $M\to S^1$ representing an integral lift of $w_1$. A regular fiber represents the oriented bordism class $\partial[M]$ in Wall’s exact sequence

$$
0\to MSO_n/2
\xrightarrow{\rho} W_n
\xrightarrow{\partial} T_{n-1}\to 0.
$$

The derivation $d=\rho\partial$ thus sends each mapping torus $Q(m,n)$ to its fiber $P(m,n)$. Since $2T_*=0$, no nonzero torsion class lies in $2MSO_*$. Hence $\rho$ is injective on the image of $\partial$, which is all of $T_*$. It follows that $\ker d=\ker\partial=\operatorname{im}\rho$. Taking dimensions over $\mathbb F_2$ in the exact sequence gives $b_n=f_n+t_n+t_{n-1}$.

### Example. The Dold manifold in degree five

The first pair has $X_6=[Q(1,2)]$ and $dX_6=X_5=[P(1,2)]$. The class $[\mathbb{RP}^6]$ lies outside $W_6$ since $w_1^6[\mathbb{RP}^6]=1$.

The oriented class $z_5=[P(1,2)]$ generates $MSO_5\cong\mathbb Z/2$. Since $\rho(z_5)=X_5$ is a polynomial generator, every positive power of $z_5$ is nonzero. In degree ten there is no free summand. The two monomials in $W_{11}$ give

$$
dX_{11}=0,\qquad d(X_6 X_5)=X_5^2,
$$

so $MSO_{10}=\mathbb F_2\{z_5^2\}$.

### Example. Multiplication by $[\mathbb{CP}^6]$

Although $[\mathbb{CP}^6]$ passes the integral generator test modulo torsion, its product with $z_5$ differs from $z_5h_{12}$ in $MSO_{17}$. Indeed,

$$
\begin{aligned}
\rho(z_5[\mathbb{CP}^6])&=X_5[\mathbb{RP}^6]^2,\\
\rho(z_5h_{12})&=X_5X_6^2.
\end{aligned}
$$

Here $[\mathbb{RP}^6]\ne X_6$, and both squaring and multiplication by $X_5$ are injective in the polynomial ring $MO_*$.

## Sources

- [Wall · Determination of the Cobordism Ring (1960)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/cobord.pdf#page=1) — Lemmas 1–3, §§3–4 (especially Lemma 7 for projective spaces), Lemma 13, Theorems 2–3, Proposition 4, and Lemma 14. The degree-seventeen comparison follows from Lemmas 7 and 14. The rank recurrence follows from Theorem 3. The degree-ten group follows by applying the derivation to the generators in §4.
- [Ebert and Wiemeler · On the homotopy type of the space of metrics of positive scalar curvature (2024)](https://arxiv.org/pdf/2012.00432) — §6.2, the exact sequence before Theorem 6.7, Theorem 6.7, and Corollary 6.8.
