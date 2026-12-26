---
objects:
  - morava-stabilizer
  - en
related:
  - e4-c5-periodicity
legacy: proposal
names:
  - G24 and SD16 in the Morava stabilizer group
  - finite subgroups of the height two stabilizer at 3
  - p torsion in the Morava stabilizer group
  - name: Cohomological dimension of the Morava stabilizer group
    heading: Cohomological dimension
index:
  - term: finite subgroups of the Morava stabilizer group
    principal: true
  - semidihedral group
  - quaternion group
  - Witt Frobenius
aliases:
  - $G_{24}$ and $SD_{16}$ in $\mathbb G_2$ at $p=3$
  - 'The subgroups $G_{24}$ and $SD_{16}$ of the extended height-two Morava stabilizer group at $p=3$: generators and intersection'
  - Degree-one continuous cohomology of $\mathbb G_3$ at $p>3$
  - Degree-one continuous cohomology $H_c^1(\mathbb G_3;\mathbb F_p)$ of the extended height-three stabilizer group at primes $p>3$, with trivial coefficients
kind: Group actions
title: Elements of $p$-power order
---

# Elements of $p$-power order

## Result

Write $C_m\subseteq G$ if $G$ contains a cyclic subgroup of order $m$. For the Honda stabilizers at a prime $p$ and height $n\ge1$, we have
$$
\begin{aligned}
C_{p^r}\subseteq\mathbb S_n
&\quad\Longleftrightarrow\quad (p-1)p^{r-1}\mid n\qquad(r\ge1),\\
C_p\subseteq\mathbb G_n
&\quad\Longleftrightarrow\quad p-1\mid n\ \text{or}\ p\mid n .
\end{aligned}
$$ {.primary}

Every finite $p$-subgroup of $\mathbb S_n$ lies in the [strict subgroup](#reference/morava-stabilizer-groups?at=honda-stabilizer-filtration) $S_n$.

## Details

### Explanation {.explanation}

An element of order $p^r$ in the [division algebra](#reference/morava-stabilizer-groups?at=honda-stabilizer-units) $D_n$ generates a copy of $\mathbb Q_p(\zeta_{p^r})$. Conversely, if this field embeds in $D_n$, then the image of $\zeta_{p^r}$ belongs to $\mathcal O_n^\times$ since every root of unity has valuation zero. The criterion for $\mathbb S_n$ follows because a finite extension of $\mathbb Q_p$ embeds in $D_n$ exactly when its degree divides $n$, and the cyclotomic extension has degree $(p-1)p^{r-1}$.

Every finite $p$-subgroup of $\mathbb S_n$ maps trivially to $\mathbb F_{p^n}^\times$ since $p\nmid p^n-1$. In $\mathbb G_n$, a subgroup of order $p$ either lies in $\mathbb S_n$ or maps injectively to the Galois quotient $C_n$. The latter possibility occurs exactly when $p\mid n$, since the Galois extension splits.

### Cohomological dimension {.paragraph}

The groups $\mathbb S_n$ and $\mathbb G_n$ are compact $p$-adic analytic groups of dimension $n^2$, so both have virtual $p$-cohomological dimension $n^2$. For either group, the $p$-cohomological dimension itself is $n^2$ in the absence of elements of order $p$ and infinite otherwise.

For [Morava $E$-theory coefficients](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle), Galois descent gives
$$
H^s_{\mathrm{cts}}(\mathbb G_n,E_t)\cong H^s_{\mathrm{cts}}(\mathbb S_n,E_t)^{\operatorname{Gal}(\mathbb F_{p^n}/\mathbb F_p)}.
$$
Thus if $p-1\nmid n$, the cohomology of $\mathbb S_n$ with these coefficients vanishes for $s>n^2$, and so does that of $\mathbb G_n$, even when $p\mid n$.

### Example. Order three at heights two and three

At $p=3$ let $\omega$ be a primitive eighth root of unity in $W(\mathbb F_9)$. Then
$$
a=-\frac{1+\omega S}{2}\in S_2
$$
has order three, since $(\omega S)^2=3\omega^4=-3$ gives $a^2+a+1=0$. At height three, still at $p=3$, $\mathbb S_3$ has no element of order three, while Frobenius in $\mathbb G_3$ has order three.

### Example. The height-two resolution at $p=3$

With $a$ as above (also denoted $s$), put $t=\omega^2$ and $\psi=\omega\sigma$, where $\sigma$ is Frobenius in $\operatorname{Gal}(\mathbb F_9/\mathbb F_3)$. The two subgroups of [$\mathbb G_2^1$](#reference/morava-stabilizer-groups?at=stabilizer-determinant) in the duality resolution are
$$
\begin{aligned}
G_{24}&=\langle a,t,\psi\rangle\cong C_3\rtimes Q_8,\\
SD_{16}&=\langle\omega,\sigma\rangle\cong C_8\rtimes C_2,\\
G_{24}\cap SD_{16}&=\langle t,\psi\rangle\cong Q_8 .
\end{aligned}
$$
Here $t$ conjugates $a$ to $a^{-1}$ and $\psi$ commutes with $a$. In the semidihedral group $SD_{16}$, $\sigma$ conjugates $\omega$ to $\omega^3$. The common quaternion subgroup has order eight, the greatest common divisor of the two group orders.

## Sources

- [Bujard · Finite subgroups of extended Morava stabilizer groups (2012)](https://arxiv.org/pdf/1206.1951) — Propositions 1.1–1.3, Theorem C.6, and Proposition C.8
- [Henn · A mini-course on Morava stabilizer groups and their cohomology (2017)](https://arxiv.org/pdf/1702.05033) — §4.3, especially (4.4)
- [Henn–Karamanov–Mahowald · The homotopy of the $K(2)$-local Moore spectrum at the prime 3 revisited (2008)](https://arxiv.org/pdf/0811.0235) — (1) and §2.2, p. 9, for the two subgroups. The intersection follows from their orders
- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004) — §3.2.3, pp. 25–26 and Theorem 3.26, for $\mathbb S_n$. The order-$p$ criterion for $\mathbb G_n$ follows from the split Galois extension
- [Pstrągowski · $p$-adic analytic groups (2023)](https://www.kurims.kyoto-u.ac.jp/~piotr/291y_notes.pdf) — Proposition 21.17 and Theorem 23.1, for cohomological dimension
- [Goerss–Hopkins · Comparing dualities in the $K(n)$-local category (2020)](https://arxiv.org/pdf/2011.02011) — the Galois descent argument in the proof of Proposition 1.13 and Lemma 1.14
