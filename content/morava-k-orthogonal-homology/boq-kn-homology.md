---
kind: Homology
objects:
  - bo
  - kn
  - moq
aliases:
  - K(n)_*(BO(q))
  - Morava K homology of BO(m)
  - finite rank orthogonal group classifying space Morava K homology
  - A basis for $K(n)_*(BO(q))$ at $p=2$
  - K(n)_*(BO)
  - Morava K homology of stable BO
  - BO Pontryagin ring in Morava K theory
  - The Pontryagin ring $K(n)_*(BO)$ at $p=2$
  - Reduced Morava $K$-homology of the Thom space $MO(q)$ at $2$
  - K(n)_*(MO(q))
  - Morava K homology of the universal real Thom space
  - reduced Morava K homology of MO(m)
  - Reduced $K(n)$-homology of the Thom space $MO(q)$ at $p=2$
  - basis for K(2) homology of BO(2) at two
related:
  - boq-kn-cohomology
  - morava-k-coefficients
  - moq-kn-cohomology
family:
  space: bo
  theory: kn
  variance: Homology
  primes:
    - 2
  heights: positive-finite
  degrees: all
names:
  - K(n)_*(BO(q))
  - Morava K-homology of BO(q)
  - rank filtration of K(n)_*BO
  - K(n)_*(BO)
  - Morava K-homology of BO
  - Whitney sum in K(n)-homology of BO
  - K(1) homology Pontryagin generators of BO at the prime two
  - Morava K-homology of MO(q)
  - reduced K(n)-homology of the universal real Thom space
  - reduced K(n)_*(MO(q))
  - name: reduced K(1)-homology of the universal real 2-plane Thom space at 2
    heading: Example. Rank two at height one and $p=2$
  - name: Kitchloo Wilson generators for BO
    heading: Line and plane generators
index:
  - Whitney sum
  - real line bundle
  - term: Whitney sum
    principal: true
  - Atiyah–Hirzebruch spectral sequence
  - AHSS
  - term: zero section
    principal: true
  - universal real vector bundle
title: The Whitney sum algebra and its rank filtration
---

# The Whitney sum algebra and its rank filtration

## Result

At $p=2$, put $N=2^n$ for $n\ge1$, so that $K(n)_*=\mathbb F_2[v_n^{\pm1}]$ with $|v_n|=2N-2$. In the polynomial algebra for Whitney sum, each line generator $b_{2i}$ has weight one and each plane generator $d_{4j}$ has weight two. The subscripts give the homological degrees. With $m$ ranging over monomials, we have

$$
\begin{aligned}
K(n)_*(BO)&\cong
 K(n)_*[b_{2i},d_{4j}\mid 1\le i<N,\ j\ge N],\\
K(n)_*(BO(q))&\cong K(n)_*\{m\mid \mathrm{wt}(m)\le q\},\\
\widetilde{K(n)}_*(MO(q))&\cong K(n)_*\{m\mid \mathrm{wt}(m)=q\}
 \qquad(q\ge1).
\end{aligned}
$$ {.primary}

The last two formulas give module bases. To realize a monomial in rank $q$, take the block sum of its lines and planes and add enough trivial lines to reach rank $q$. Stabilization identifies $K(n)_*(BO(q))$ with the span of these monomials in $K(n)_*(BO)$. In reduced homology we omit the unit, of weight zero.

Under the zero section $BO(q)\to MO(q)$ of the universal real $q$-plane bundle, monomials of weight less than $q$ map to zero in reduced Thom homology. Those of weight $q$ map to the indicated basis.

## Details

### Line and plane generators {.paragraph}

In the standard $2$-typical coordinate, $\iota(x)=[-1]_F(x)$ denotes inversion.

For the universal real line $\xi_1$, put $z=c_1(\xi_1\otimes\mathbb C)$. Since $K(n)^*(BO(1))=K(n)^*[z]/(z^N)$, we can take $b_{2i}$ to be the class in $K(n)_*(BO(1))$ dual to $z^i$.

To specify $d_{4j}\in K(n)_*(BO(2))$, let $r\colon\mathbb{CP}^\infty\to BO(2)$ classify the real plane underlying the tautological complex line $L$. For $x=c_1(L)$ and $u=x\iota(x)$, the restriction $r^*f$ of any class $f\in K(n)^*(BO(2))$ is a series in $u$, as explained in the [pairing formula](#reference/morava-k-orthogonal-homology?at=boq-kn-pairing). We choose $d_{4j}$ so that $\langle f,d_{4j}\rangle=[u^j]r^*f$.

For $j\ge N$, this $d_{4j}$ lifts the same class in the Atiyah–Hirzebruch spectral sequence as Kitchloo and Wilson’s $c_{4j}$, namely the square of the degree $2j$ class from $\mathbb{RP}^\infty$.

### Odd primes {.paragraph}

At an odd prime the same formulas hold with only the plane generators $d_{4j}$, now for all $j\ge1$. Here $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$, and $u=-x^2$ in the $p$-typical orientation. Since each generator has weight two, $\widetilde{K(n)}_*(MO(q))=0$ for odd $q$.

### Explanation {.explanation}

At $p=2$, write $a_s\in H_s(BO;\mathbb F_2)$ for the image of the degree $s$ generator from $\mathbb{RP}^\infty$. Under Whitney sum we have $H_*(BO;\mathbb F_2)=\mathbb F_2[a_1,a_2,\ldots]$, with the monomials of length at most $q$ giving a basis in rank $q$. The first possible differential in the Atiyah–Hirzebruch spectral sequence is $v_n Q_{n*}$. It preserves length, and its only nonzero values on generators are

$$
d_{2N-1}(a_{2j})=v_n a_{2j+1-2N}\quad(j\ge N).
$$

To compute its homology, consider one pair $X=a_{2j}$, $Y=a_{2j+1-2N}$ at a time. After dividing by $v_n$, the differential satisfies $\partial(X^{2r+1}Y^s)=X^{2r}Y^{s+1}$ and $\partial(X^{2r}Y^s)=0$. Thus only the powers of $X^2$ survive from this pair. Together with the unpaired $a_{2i}$ for $0<i<N$, the squares $a_{2j}^2$ for $j\ge N$ generate a polynomial algebra concentrated in even degrees, so there are no further differentials. The obstruction to commutativity at $p=2$ factors through odd degrees and thus vanishes on these groups.

The line classes $b_{2i}$ lift the surviving $a_{2i}$. To see why $d_{4j}$ lifts $a_{2j}^2$ even when $a_{2j}$ dies, recall that $u$ begins with $x^2$. On the associated graded, extracting the coefficient of $u^j$ therefore amounts to taking the coefficient of $\bar x^{2j}$ after restriction along $r$, where $\bar x$ is the ordinary mod $2$ first Chern class of $L$. Since $r^*$ takes $w_1,w_2$ to $0,\bar x$, this picks out $w_2^{2j}$ among the monomials in $w_1,w_2$.

The class $a_{2j}^2$ pairs in just the same way. On two real lines with roots $t_1,t_2$, its value on $w_1^a w_2^b$ is the coefficient of $t_1^{2j}t_2^{2j}$ in $(t_1+t_2)^a(t_1t_2)^b$. For $a>0$ this vanishes, since the only possible contribution is a central binomial coefficient $\binom{2k}{k}$ with $k>0$, which is even. Thus the products of our lifts give the monomial basis on passing from the associated graded to homology. Taking the cofiber of $BO(q-1)\to BO(q)$ leaves precisely the monomials of weight $q$.

At odd primes we can read off the basis directly from the [Chern class ring](#reference/orthogonal-complex-oriented-cohomology?at=boq-kn-cohomology). On a sum of $\lfloor q/2\rfloor$ planes, the $c_{2i}$ are the elementary symmetric functions in $u_a=-x_a^2$. Thus the ring is the completed symmetric function ring in the $u_a$, and products of the $d_{4j}$ are dual to the monomial symmetric functions by coefficient extraction.

### Example. Rank two at height one and $p=2$

Here the only line generator is $b_2$. Passing from $BO(2)$ to reduced Thom homology removes $1$ and $b_2$ from the basis, leaving

$$
\widetilde{K(1)}_*(MO(2))\cong K(1)_*\{b_2^2,d_8,d_{12},d_{16},\ldots\}.
$$

## Sources

- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf) — Theorem 1-2, (2-2)–(2-3), and §§3–4. The coefficient normalization is chosen here.
- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava $K$-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf#page=15) — §2.5, p. 161, for the stable differential and polynomial generators, and p. 166, after Theorem 3.8, for commutativity in the even case.
- [Wilson · The complex cobordism of $BO_n$ (1984)](https://math.jhu.edu/~wsw/papers2/math/22-BO-1984.pdf#page=2) — p. 353 and Remark 1.31 for the odd-prime simplification. The odd-prime homology formula follows by duality as above.
