---
kind: Cohomology
alsoIn:
  - maps
objects:
  - kn
  - em-spaces
aliases:
  - Multiplication by p on Morava K-cohomology of K(Z,q) at odd primes
  - Multiplication by $p$ on $K(\mathbb Z,q)$ in Morava $K$-cohomology at odd primes
  - p series on K(n)^* K(Z,n+1)
  - Verschiebung Ravenel Wilson integral Eilenberg Mac Lane
  - multiplication by p on integral Eilenberg Mac Lane Morava K theory
  - Multiplication by $p$ on $K(\mathbb Z,q)$ in $K(n)$-cohomology at odd primes
  - Multiplication by $p$ on the $K(n)$-cohomology of $K(\mathbb Z,q)$ at odd primes
related:
  - kn-integral-eilenberg-maclane-cohomology
  - kn-integral-eilenberg-maclane-bockstein-cohomology
  - kn-integral-em-p-pushforward
names:
  - Multiplication by p on K(Z,q) in Morava K-cohomology at odd primes
  - p-series pullback on K(n)^* K(Z,q) at odd p
index:
  - term: p-series
    principal: true
  - Verschiebung
  - Frobenius
  - height of a formal group
title: Multiplication by $(-1)^{q-1}p$
---

# Multiplication by $(-1)^{q-1}p$

## Result

For $1\le q\le n$ write $[a]$ for multiplication by $a\in\mathbb Z$ on $Y=K(\mathbb Z,q+1)$. At any prime $p$ we have $K(n)^*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=-2(p^n-1)$. Recall that the [power series coordinates](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-integral-eilenberg-maclane-bockstein-cohomology) $x_S$ are indexed by $S=(s_1,\ldots,s_{q-1})$ with $0=s_0<s_1<\cdots<s_q=n$ and have degree $2\sum_{i=0}^{q-1}p^{s_i}$.

Rotating the successive gaps in $0,s_1,\ldots,s_{q-1},n$ one place to the left gives the index $T=(s_2-s_1,\ldots,s_q-s_1)$. For $q=1$ both indices are empty and $s_1=n$. With $\epsilon=(-1)^{q-1}$, we can choose the coordinates so that

$$
\begin{aligned}
[\epsilon p]\colon Y&\longrightarrow Y\\
{[\epsilon p]}^*\colon K(n)^*[[x_S]]&\longrightarrow K(n)^*[[x_S]]\\
x_S&\longmapsto v_n x_T^{p^{s_1}} .
\end{aligned}
$$ {.primary}

For odd $p$ we can also arrange that $[-1]^*x_S=-x_S$, in which case $[p]^*x_S=\epsilon v_n x_T^{p^{s_1}}$. At $p=2$ and even $q$, composing the displayed $[-2]^*$ with the formal inverse $[-1]^*$ gives $[2]^*$. Although the linear term of inversion is the identity at $p=2$, inversion itself cannot be the identity, since then doubling would be zero.

## Details

### Explanation {.explanation}

At odd primes Ravenel and Wilson compute the Verschiebung in the cyclic grading, where $v_n=1$. Substituting in $[p]^*=FV$ gives the $p$-series above in this grading. Replacing $x_S$ by $(x_S-[-1]^*x_S)/2$ makes inversion linear and preserves the formula, since inversion commutes with $[p]$ and taking $p$th powers is additive.

For an argument that also works at $p=2$, consider the two-periodic theory of the Honda group over $\mathbb F_p$. If we adjoin $u$ of cohomological degree $-2$ with $u^{p^n-1}=v_n$, the assignment $x\mapsto u^jx$ for $|x|=2j$ identifies the cyclically graded ring with the degree-zero part of the extended ring. Since the Honda $p$-series is $t^{p^n}$, we have $V^n=p$ on its [covariant Dieudonné lattice](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-eilenberg-maclane-torsion) $M$, for which we choose a basis $\gamma,V\gamma,\ldots,V^{n-1}\gamma$.

For $q<n$ write $d_S$ for the element dual to the wedge of the basis vectors with indices $I(S)=\{n-1-s_i:0\le i<q\}$, taken in increasing order. Since $F$ on the dual is the transpose of $\bigwedge^q V$, we have

$$
F^{s_1}d_T=\epsilon p\,d_S.
$$

Indeed, adding $s_1$ to the indices in $I(S)$ modulo $n$ gives $I(T)$. Only $n-1$ wraps around, contributing a factor of $p$ from $V^n$ and a sign $\epsilon$ from moving the last vector to the front.

The $I(S)$ are exactly the $q$-element subsets containing $n-1$. Thus the $d_S$ give a basis of the dual lattice modulo the image of $F$. Under Hopkins and Lurie's map $\iota$ from this lattice to the coordinate ring, the images $x_S=\iota(d_S)$ give a basis of the cotangent space and hence a system of coordinates.

Although $\iota$ need not be additive, it sends $Fd$ to $\iota(d)^p$ and $md$ to $[m]^*\iota(d)$ for integers $m$. In particular, $\iota(-d)=[-1]^*\iota(d)$. Applying $\iota$ to the relation between $d_T$ and $d_S$ therefore gives $x_T^{p^{s_1}}=[\epsilon p]^*x_S$. When $q=n$ we have $\bigwedge^n V=\epsilon p$, so $[\epsilon p]$ itself is Frobenius.

It remains to choose these coordinates homogeneously. Over $\mathbb F_{p^n}$ the cyclic grading gives an action of $\mathbb F_{p^n}^\times$ by $\lambda\mapsto\lambda^j$ in degree $2j$, and the comparison via cup product is equivariant because it preserves total degree. On the lattice the characters lift by Teichmüller representatives.

The primitive dual to the Honda coordinate on the $p$-torsion subgroup has weight one and spans $\ker(V\colon M/pM\to M/pM)$. The operator $V^{n-1}$ identifies $M/VM$ semilinearly with this line. Since $V$ is inverse Frobenius semilinear, projecting $\gamma$ to weight $p^{n-1}$ preserves its class modulo $VM$. The projection descends to $\mathbb F_p$ since Galois permutes the summands of the character projector.

Thus $V^i\gamma$ has weight $p^{n-1-i}$, and the transposed action on $d_S$ has weight $\sum_{i=0}^{q-1}p^{s_i}$. This weight passes to $x_S$ since $\iota(\tau(a)d)=a\iota(d)$ for the Teichmüller lift $\tau(a)$. For $q=n$ the primitive line has the determinant weight, so the dual cotangent line has that weight under pullback and we can lift a homogeneous parameter. Returning to the original grading introduces precisely the factor $v_n$, since $p^{s_1}|x_T|-|x_S|=2(p^n-1)$.

### Example. Multiplication by two on $K(\mathbb Z,3)$ at height two

At $p=2$, $|x|=6$ and $[-2]^*x=v_2x^2$. Since inversion is an automorphism, the image of $[2]^*$ is $K(2)^*[[x^2]]$.

## Sources

- [Ravenel and Wilson · The Morava K-Theories of Eilenberg-MacLane Spaces and the Conner-Floyd Conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Definition 4.2, Theorem 5.5, Lemma 7.1, and Theorem 12.4 for odd primes.
- [Hopkins and Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory (2013)](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Notation 1.3.2, Construction 1.3.9, Remark 1.3.10, Construction 1.3.12, Notation 1.3.14, Remark 1.3.19, Proposition 1.3.20, Example 1.4.18, and pp. 59–60 of the proof of Proposition 2.4.13. The signed formula in graded coordinates is deduced above.
- [Chatham, Hahn, and Yuan · Wilson Spaces, Snaith Constructions, and Elliptic Orientations (2019)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CHY.pdf) — Construction 6.8, Theorem 6.9, and Example 6.14 for the sign in the top exterior power.
- [Ravenel · Cyclotomic Extensions in Stable Homotopy Theory (2026)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/gjm-cyc-ext.pdf) — Remark 4.27 for the two grading conventions.
