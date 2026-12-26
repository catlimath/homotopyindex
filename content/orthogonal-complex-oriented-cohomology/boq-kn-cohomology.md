---
kind: Cohomology
objects:
  - bo
  - kn
  - bp
aliases:
  - K(n)^*(BO(q))
  - Morava K cohomology of BO(m)
  - Morava K cohomology of the classifying space of O(q)
  - The cup-product ring $K(n)^*(BO(q))$ at $p=2$
  - BP^*(BO(q))
  - Brown Peterson cohomology of BO(n)
  - complex conjugate Conner Floyd Chern classes of real bundles
  - $\mathrm{BP}$-cohomology of $BO(q)$ at $p=2$
  - symmetric function basis for K(n)-cohomology of BO(q) at 2
  - K(1)-cohomology of BO(2) at prime 2 in the multiplicative coordinate
related:
  - moq-kn-cohomology
  - boq-kn-homology
  - bcp-kn-cohomology
  - bp-hazewinkel
family:
  space: bo
  theory: kn
  variance: Cohomology
  primes:
    - 2
  heights: positive-finite
  degrees: all
names:
  - K(n)^*(BO(q))
  - Morava K-cohomology of BO(q)
  - BP-cohomology of BO(q)
  - Brown–Peterson cohomology of finite rank orthogonal classifying spaces
  - name: Araki generators and the BP relations for BO(q)
    heading: First terms of the $\mathrm{BP}$ relations at $p=2$
index:
  - monomial symmetric functions
  - formal inverse
  - complexification
  - Chern roots
  - term: Conner–Floyd Chern classes
    principal: true
title: The Chern class ring of $BO(q)$
---

# The Chern class ring of $BO(q)$

## Result

Let $E=\mathrm{BP}$ or $K(n)$, $n\ge1$, at a prime $p$. Its formal group law $F$ comes from the standard $p$-typical orientation. Let $x_1,\ldots,x_q$ be the formal Chern roots of the universal complex bundle over $BU(q)$. Write $c_i$ and $c_i^*$ for the $i$th Chern classes of this bundle and its conjugate, respectively.

Then $E^*(BO(q))$ is concentrated in even degrees, and complexification $BO(q)\to BU(q)$ induces the presentation

$$
\begin{aligned}
E^*(BO(q))&\cong
  \frac{E^*[[c_1,\ldots,c_q]]}{(c_i-c_i^*\mid 1\le i\le q)},\\
c_i&=e_i(x_1,\ldots,x_q),\\
c_i^*&=e_i([-1]_F(x_1),\ldots,[-1]_F(x_q)).
\end{aligned}
$$ {.primary}

Here $e_i$ is the elementary symmetric function. Before passing to the quotient, we express the symmetric series $c_i^*$ in the $c_j$. On $BO(q)$, $c_i$ becomes $c_i(\xi_q\otimes\mathbb C)$ for the universal real $q$-plane bundle $\xi_q$. Power series are taken degree by degree, with $|c_i|=2i$ and $E^*=\pi_{-*}E$.

## Details

### First terms of the $\mathrm{BP}$ relations at $p=2$ {.paragraph}

Let $J=(2,v_1,v_2,\ldots)\subset\mathrm{BP}^*$, with $v_s$ the Araki generators. Reducing coefficients modulo $J^2$, we have

$$
\begin{aligned}
{[-1]_F(t)}&\equiv -t+\sum_{s\ge1} v_s t^{2^s},\\
c_r-c_r^*&\equiv (1-(-1)^r)c_r+
  \sum_{s\ge1} v_s m_{(2^s,1^{r-1})}.
\end{aligned}
$$

The second congruence holds in $\mathrm{BP}^*(BU(q))$ for $1\le r\le q$. Here $m_{(2^s,1^{r-1})}$ sums the distinct monomials with one exponent $2^s$ and $r-1$ exponents equal to one. For odd $r$ the term $2c_r$ remains. These congruences give no information after inverting $v_n$.

### Change of coefficients at $p=2$ {.paragraph}

The $\mathrm{BP}^*$-module $\mathrm{BP}^*(BO(q))$ is Landweber flat, i.e., multiplication by $v_i$ is injective modulo $(v_0,\ldots,v_{i-1})$ for every $i\ge0$, where $v_0=2$. To obtain $K(n)$-cohomology we extend scalars and complete in the skeletal filtration, giving

$$
K(n)^*(BO(q))\cong
K(n)^*\widehat{\otimes}_{\mathrm{BP}^*}\mathrm{BP}^*(BO(q)).
$$

Here the map $\mathrm{BP}^*\to K(n)^*=\mathbb F_2[v_n^{\pm1}]$ kills $2$ and the $v_i$ for $i\ne n$, and $|v_n|=-2(2^n-1)$.

### Odd primes {.paragraph}

Since $[-1]_F(x)=-x$ in the $p$-typical coordinate, the relations reduce to $c_i=0$ for odd $i$. Thus $E^*(BO(q))\cong E^*[[c_{2i}\mid 1\le 2i\le q]]$.

### Explanation {.explanation}

The relations $c_i=c_i^*$ hold because $\xi_q\otimes\mathbb C$ is isomorphic to its conjugate. To see that these are all the relations at $p=2$, Wilson first proves surjectivity of $\mathrm{BP}^*(BU(q))\to\mathrm{BP}^*(BO(q))$ using an Adams spectral sequence, then compares the filtered quotient with the abutment. The presentation for $K(n)$ follows by the completed change of coefficients above. One can also deduce Landweber flatness from the [homology calculation](#reference/morava-k-orthogonal-homology?at=boq-kn-homology), since $K(n)_*(BO(q))$ is even at every height. The theorem of Ravenel, Wilson, and Yagita applies here to $\mathrm{BP}$ itself because the skeletal $\varprojlim^1$ in $\mathrm{BP}$-cohomology vanishes for classifying spaces of compact Lie groups.

In the expansion of $c_r^*$ modulo $J^2$, each product in $e_r$ contributes $(-1)^r$ times itself and terms in which just one factor contributes $v_s x_j^{2^s}$. Signs on the latter terms drop out since $2v_s\in J^2$.

For odd $p$, ordinary $p$-local cohomology is polynomial on the Pontryagin classes, which agree up to sign with the even-indexed Chern classes of the complexification. The Atiyah–Hirzebruch spectral sequence collapses by parity, and lifting these generators to $c_{2i}$ gives the power series ring above.

### Example. The $v_1$ term in rank three

In $\mathrm{BP}^*(BU(3))$ at $p=2$, the product $c_1c_2$ contains each monomial of $m_{(2,1)}$ once and $x_1x_2x_3$ three times. Thus the $v_1$ term in $c_2-c_2^*$ is $v_1(c_1c_2-3c_3)\equiv v_1(c_1c_2+c_3)$ modulo $J^2$.

### Example. A real line at $p=2$

For the universal real line $\lambda$ over $BO(1)=\mathbb{RP}^\infty$, the only relation on $z=c_1(\lambda\otimes\mathbb C)$ is $z=[-1]_F(z)$. Equivalently, $[2]_F(z)=0$, since $t-[-1]_F(t)$ and $[2]_F(t)$ differ by a unit. In $K(n)$ we have $[2]_F(t)=v_n t^{2^n}$, so the two rings are

$$
\begin{aligned}
\mathrm{BP}^*(BO(1))&\cong\mathrm{BP}^*[[z]]/([2]_F(z)),\\
K(n)^*(BO(1))&\cong K(n)^*[z]/(z^{2^n}).
\end{aligned}
$$

### Example. What two real lines miss at $p=2$

For $K(n)$, consider the restrictions from $BO(2)$ to a sum of two real lines and to the real plane underlying the tautological complex line $L$ on $\mathbb{CP}^\infty$. Writing $N=2^n$, $z_i$ for the first Chern class of the $i$th complexified real line, and $x=c_1(L)$, we get

$$
\begin{alignedat}{2}
BO(1)\times BO(1)&\xrightarrow{\ \oplus\ } BO(2)
  &&\xleftarrow{\ r\ }\mathbb{CP}^\infty\\
K(n)^*[z_1,z_2]/(z_1^N,z_2^N)&\xleftarrow{\oplus^*}K(n)^*(BO(2))
  &&\xrightarrow{r^*}K(n)^*[[x]]\\
z_1+z_2&\longleftarrow c_1
  &&\longmapsto x+[-1]_F(x)\\
z_1z_2&\longleftarrow c_2
  &&\longmapsto x[-1]_F(x).
\end{alignedat}
$$

In particular, $c_2^N$ vanishes on the sum of two real lines, even though its restriction to $\mathbb{CP}^\infty$ has leading term $x^{2N}$.

## Sources

- [Wilson · The complex cobordism of $BO_n$ (1984)](https://math.jhu.edu/~wsw/papers2/math/22-BO-1984.pdf) — Theorem 1 and the $\mathrm{BP}$ reduction on pp. 352–353, (1.24)–(1.28), (1.29) and Theorem 1.30 on p. 358 for the congruences, and Remark 1.31.
- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf) — Theorem 1-1, (1-3)–(1-5), and §3 at $p=2$.
- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava $K$-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf) — Definition 1.5 and Theorems 1.8–1.9 for flatness, p. 151 for completed change of coefficients, and §2.2, p. 158, immediately before Remark 2.2.3, for skeletal $\varprojlim^1$.
- [Kitchloo, Laures, and Wilson · The Morava $K$-theory of spaces related to $BO$ (2004)](https://math.jhu.edu/~wsw/papers2/math/42-kn-bo-K1L1W-2004.pdf#page=16) — proof of Theorem 3.6, p. 207, for $[2]_F(t)=v_n t^{2^n}$ in $K(n)$ at $p=2$.
- [May · A concise course in algebraic topology (1999)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/maybook.pdf#page=208) — Chapter 23, §7, pp. 199–200, ordinary cohomology with $2$ invertible, from which the odd-prime calculation follows.
