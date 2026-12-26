---
kind: Homology
objects:
  - bu-covers
  - bu
  - kn
names:
  - Morava K-homology of the connected covers of BU
  - K(n)_*(BU<2k>)
  - K(n)-homology of BU<6>
title: $K(n)$-homology at every stage
---

# $K(n)$-homology at every stage

## Result

Write $X_k=BU\langle 2k\rangle$ for the $(2k-1)$-connected cover of $BU$, so $X_1=BU$ and $X_2=BSU$. Fix a prime $p$ and a height $n\ge1$. The Pontryagin algebra of $BU$ is $K(n)_*[b_1,b_2,\ldots]$ with $|b_i|=2i$, and for $k\ge2$ we have

$$
K(n)_*(BU\langle 2k\rangle)\cong
K(n)_*[\widetilde d_2,\widetilde d_3,\ldots]
\otimes
\bigotimes_{\substack{2\le j<k\\2j-2\le n}}
K(n)_*(K(\mathbb Z,2j-1)).
$$ {.primary}

Under the projection $X_k\to BSU$, the $\widetilde d_i$ map to the [polynomial generators](#reference/homology-bu-covers?at=bu-cover-oriented-homology) $d_i\in K(n)_{2i}(BSU)$. The tensor product of the Eilenberg–MacLane factors is the image of the homology of the fiber, so the projection acts on it by augmentation. We take tensor products over $K(n)_*=\mathbb F_p[v_n^{\pm1}]$, where $|v_n|=2(p^n-1)$.

## Details

### The covering maps {.paragraph}

For $k\ge2$ the fiber sequence in the first row induces the short exact sequence of Hopf algebras in the second.

$$
\begin{gathered}
K(\mathbb Z,2k-1)\xrightarrow{i}X_{k+1}\xrightarrow{q}X_k,\\
K(n)_*(K(\mathbb Z,2k-1))
\xrightarrow{i_*}K(n)_*(X_{k+1})\xrightarrow{q_*}K(n)_*(X_k).
\end{gathered}
$$

In particular, $q_*$ is surjective with kernel generated as an ideal by the image of the reduced homology of the fiber. When $2k-2>n$ this ideal vanishes and $q_*$ is an isomorphism. The Pontryagin algebra presentation does not specify a Hopf algebra splitting.

### The fiber algebras {.paragraph}

For $m=2j-2$ with $2\le m\le n$, the following presentations of $K(n)_*(K(\mathbb Z,m+1))$ set $v_n=1$ in the Ravenel–Wilson normalization. All generators have even degree modulo $2(p^n-1)$.

For $m<n$ the algebra is a tensor product over $\mathbb F_p$ with one copy of the following factor for each $m$-element subset $I\subseteq\{0,\ldots,n-2\}$.

$$
\begin{gathered}
\mathbb F_p[z_0,z_1,\ldots]/(z_0^p,\ z_{r+1}^p-z_r\mid r\ge0),\\
|z_0|=2\sum_{i\in I}p^i,\qquad p|z_{r+1}|\equiv |z_r|.
\end{gathered}
$$

For $m=n$ there is a single factor

$$
\mathbb F_p[z_0,z_1,\ldots]/(z_r^p+z_r\mid r\ge0),
\qquad |z_r|\equiv 2(1+p+\cdots+p^{n-1}).
$$

For any integer representatives of the degrees, each linear term in the graded presentation carries the unique power of $v_n$ that makes the relation homogeneous.

### Explanation {.explanation}

Let $Y$ be the fiber of $X_k\to BSU$. Its only nonzero homotopy groups are $\pi_{2j-1}Y=\mathbb Z$ for $2\le j<k$. Applying the Hopkins–Ravenel–Wilson theorem to a connected delooping of $Y_{(p)}$ gives the tensor product of Eilenberg–MacLane factors above. Both $K(n)_*(Y)$ and $H_*(BSU;\mathbb F_p)$ are even, so the Serre spectral sequence collapses. Since the leading terms of the $d_i$ in the skeletal filtration freely generate $H_*(BSU;\mathbb F_p)$, we can lift the $d_i$ in filtration $2i$ to obtain polynomial generators over $K(n)_*(Y)$ by comparison with the associated graded. The short exact sequence for consecutive covers is due to Kitchloo–Laures–Wilson.

In Ravenel–Wilson, Theorem 12.1, the generators $z_r$ for $m<n$ are obtained by taking successive $p$th roots of $z_0$. For $m=n$, the sign in $z_r^p=(-1)^{m-1}z_r$ is negative since $m$ is even.

### Example. Heights one and two

At height one every $X_k\to BSU$ with $k\ge2$ induces an isomorphism. At height two the tower stabilizes at $BU\langle6\rangle$, where $K(\mathbb Z,3)$ contributes the single additional factor

$$
K(2)_*[z_0,z_1,\ldots]/(z_r^p+v_2^{p^r}z_r\mid r\ge0),
\qquad |z_r|=2(p+1)p^r.
$$

## Sources

- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava K-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf) — Proposition 2.0.1 and §2.6.
- [Hopkins, Ravenel, and Wilson · Morava Hopf algebras and spaces K(n)-equivalent to finite Postnikov systems (1998)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hrw.pdf) — Theorem 1.1, Corollary 1.3, and Remark 4.4 for the prime 2.
- [Kitchloo, Laures, and Wilson · The Morava K-theory of spaces related to BO (2004)](https://math.jhu.edu/~wsw/papers2/math/42-kn-bo-K1L1W-2004.pdf) — Theorem 1.2 and p. 194.
- [Ravenel and Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture (1980)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 12.1 and the definition of the generators on pp. 741–742.
- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf) — Theorem 1.1 for the polynomial generators.
