---
kind: Cohomology
objects:
  - cp
  - bspin
  - bso
  - hz
aliases:
  - spin circle pullback on Pontryagin classes
  - BS1 to BSpin(3) on cohomology
  - BSpin p1 restricts to 4u^2
  - $BS^1\to B\mathrm{Spin}(3)\to B\mathrm{Spin}$ · Pullback of Pontryagin classes
related:
  - bspin-rational-homology
  - bspin-rational-cohomology
arrows:
  - from: cp
    to: bspin
    role: named
index:
  - spin characteristic classes
  - Pontryagin classes
  - maximal torus
names:
  - integral cohomology ring of BSpin
  - integral cohomology ring of BSpin(n)
  - integral spin characteristic classes
  - name: polynomial generators of integral spin cohomology
    heading: Stable polynomial generators
  - name: BSpin(3) maximal torus pullback of p1
    heading: Example. Rank three
title: Integral cohomology ring of $B\mathrm{Spin}$ and $B\mathrm{Spin}(n)$
---

# The integral ring in all degrees

## Result

For $X=B\mathrm{Spin}$ or $B\mathrm{Spin}(n)$ with $n\ge3$, an integral characteristic class is determined by its rational characteristic polynomial and its mod $2$ reduction. Indeed, reduction is injective on torsion, so we have an inclusion of rings

$$
\begin{aligned}
H^*(X;\mathbb Z)&\hookrightarrow H^*(X;\mathbb Q)\times H^*(X;\mathbb F_2),\\
a&\longmapsto(a_{\mathbb Q},\rho_2 a).
\end{aligned}
$$ {.primary}

We can therefore multiply the two components separately. To decide which pairs $(P,u)$ of degree $D$ occur in the stable case, first observe that $P$ must lie in $\mathbb Z[1/2][p_1,p_2,\ldots]$ by the calculation after inverting two. For such a $P$ and $u\in H^D(B\mathrm{Spin};\mathbb F_2)$, choose $m>D$ and form $P_T,u_T$ by substituting

$$
\begin{aligned}
p_i&\longmapsto \sigma_i(x_1^2,\ldots,x_m^2),\\
w_{2i}&\longmapsto \sigma_i(x_1,\ldots,x_m)\pmod 2,\\
w_{2i+1}&\longmapsto 0,
\end{aligned}
\qquad
x_m=2y-\sum_{i<m}x_i ,
$$

where $\sigma_i$ is the $i$-th elementary symmetric polynomial and $x_1,\ldots,x_{m-1},y$ are independent variables of degree two. Then $(P,u)$ comes from an integral class if and only if

$$
P_T\in\mathbb Z[x_1,\ldots,x_{m-1},y],\qquad
\mathrm{Sq}^1u=0,\qquad P_T\bmod 2=u_T.
$$ {.computation}

## Details

### Explanation {.explanation}

The substitutions compute restriction to a maximal torus $T$ of $\mathrm{Spin}(2m)$. The vector weights $x_i$ span a sublattice of index two in its character lattice. To obtain the full lattice we must adjoin the spin weight $y=\tfrac12\sum x_i$. Thus a polynomial whose coefficients in the $x_i$ have denominators may have integral coefficients when written in $x_1,\ldots,x_{m-1},y$.

The three conditions are necessary by restriction and the [Bockstein calculation](#reference/cohomology-bspin?at=bspin-integral-cohomology). For sufficiency, let $R$ be the integral cohomology of $B\mathrm{Spin}$ modulo torsion. The key point is that we can test divisibility by two in $R^D$ on the torus. In other words, restriction induces an injection from $(R/2R)^D$ to $H^D(BT;\mathbb F_2)$.

To see how this gives the criterion, choose $s\ge0$ minimal such that $2^sP$ has an integral lift. Such an $s$ exists since we can clear the denominators of $P$. If $s>0$, the lift reduces to zero on the torus because $P_T$ is integral. It would therefore be divisible by two modulo torsion, giving an integral lift of $2^{s-1}P$. Thus $s=0$.

It remains to choose an integral lift of $P$ with reduction $u$. Write $A=H^*(B\mathrm{Spin};\mathbb F_2)$ and $d=\mathrm{Sq}^1$. Since integral classes reduce onto $\ker d$ and torsion classes onto $\operatorname{im}d$, we have $R/2R=H(A,d)=\ker d/\operatorname{im}d$. The reduction of any lift of $P$ and the prescribed class $u$ are both cycles and agree on the torus. By the same injection their difference is a boundary, so adding the corresponding torsion class gives the desired lift.

To prove the injection, we compute a basis of $H(A,d)$ by imposing the [stable relations](#reference/cohomology-bspin?at=bspin-mod-two-cohomology) one at a time. After setting $w_2=w_3=0$, put $B_2=\mathbb F_2[w_4,w_5,\ldots]$ and $B_{j+1}=B_j/(v_j)$ for $j\ge2$. Since $d w_{2i}=w_{2i+1}$, the homology of $B_2$ is polynomial on the squares $w_{2i}^2$ for $i\ge2$.

Suppose inductively that the homology of $B_j$ is concentrated in even degrees. By the power-sum formula, $d v_j=v_{j-1}^2=0$ in $B_j$. As $v_j$ has odd degree, we can write $v_j=d U_j$. Since $v_j$ has leading term $w_{2^j+1}$, comparison on indecomposables shows that $U_j$ is $w_{2^j}$ plus terms in lower classes. For instance, in $B_4$ we can take

$$
\begin{aligned}
U_4&=w_{16}+w_4w_{12}+w_6w_{10},\\
dU_4&=w_{17}+w_4w_{13}+w_7w_{10}+w_6w_{11}=v_4 .
\end{aligned}
$$

Multiplication by $v_j$ is injective on $B_j$, but it induces zero on homology because $v_j=dU_j$. In the quotient by $v_j$ the element $U_j$ becomes a cycle, and the connecting map in the long exact sequence takes its class to $1$. Thus as a module over $H(B_j,d)$ we have

$$
H(B_{j+1},d)=H(B_j,d)\{1,U_j\},
$$

and both generators are in even degrees, as required for the induction.

We obtain a basis of $H(A,d)$ consisting of monomials in the $w_{2i}^2$ times squarefree products of the $U_j$. To compare their restrictions in degree $D$ we need only $\sigma_2,\ldots,\sigma_m$, by our choice of $m$. These are algebraically independent mod $2$ despite the relation $\sigma_1=0$. Indeed, the $x_i$ are integral over $\mathbb F_2[\sigma_2,\ldots,\sigma_m]$, so this ring has transcendence degree $m-1$.

On the torus $w_{2i}^2$ restricts to $\sigma_i^2$, whereas $U_j$ restricts to $\sigma_{2^{j-1}}$ plus terms in lower elementary symmetric functions. Ordering the variables from the highest index down, we can read off which $U_j$ occur in a basis element from the odd exponents of its leading monomial. The remaining powers come from the squares. Thus the leading monomials are distinct, proving the required injection.

### Example. Halving the first Pontryagin class

For $P=p_1/2$ the substitution gives

$$
\frac12\sum_i x_i^2=2y^2-2y\sum_{i<m}x_i
 +\sum_{i<m}x_i^2+\sum_{i<j<m}x_ix_j .
$$

The right hand side is integral and reduces to $\sigma_2(x_1,\ldots,x_m)$. Since $\mathrm{Sq}^1w_4=0$, the pair $(p_1/2,w_4)$ comes from an integral class.

### Stable polynomial generators {.paragraph}

There are integral spin classes $q_j$ of degree $4j$, starting with $q_1=\lambda$ and $q_2=(p_2-\lambda^2)/2$, for which

$$
H^*(B\mathrm{Spin};\mathbb Z)=\mathbb Z[q_1,q_2,q_3,\ldots]\oplus\tau
$$

as abelian groups, where $\tau$ is the torsion ideal. The first summand is a polynomial subring. We can take $q_j=p_j$ whenever $j$ is not a power of two. The choice of higher generators is not unique.

### Explanation {.explanation}

With $R$ as in the torus calculation, $R/2R=H(A,d)$ is polynomial on

$$
U_j\quad(j\ge2),\qquad w_{2i}^2\quad(i\ge2,\ i\text{ not a power of two}).
$$

Indeed, these classes are algebraically independent since their leading monomials on a sufficiently large torus are distinct variables $\sigma_{2^{j-1}}$ and squares $\sigma_i^2$ of the remaining variables. As there is one class in each degree $4k$ for $k\ge1$, the number of monomials in each degree equals the rational rank of $R$ in that degree. Thus they generate $R/2R$.

At odd primes the Pontryagin classes give polynomial generators in the same degrees. Since taking indecomposables $R^+/(R^+)^2$ commutes with reduction modulo any prime, in each degree the indecomposables form a finitely generated abelian group whose dimension modulo every prime equals its rational rank. This group is therefore free of rank one in each positive multiple of four and zero otherwise.

When $j$ is not a power of two, $p_j$ generates the indecomposables in degree $4j$ even at the prime two, since $\rho_2 p_j=w_{2j}^2$. In degrees four and eight we can choose $\lambda$ and $q_2$ by the [low-degree calculation](#reference/cohomology-bspin?at=bspin-integral-cohomology). Having chosen a generator of the indecomposables in each degree $4j$, we can lift them to $R$ and then to integral cohomology. By induction on degree their images generate $R$, and rational independence rules out any relation among the lifts.

### Example. A torsion term in Whitney sum

After inverting two, the coproduct of $p_k$ for Whitney sum is $\sum_{i+j=k}p_i\otimes p_j$. Integrally, with $p_0=1$, we have

$$
\mu^*p_7-\sum_{i+j=7}p_i\otimes p_j
 =(\beta w_6)^2\otimes(\beta w_6)^2\ne0 .
$$

Indeed, the complexification of a real bundle is self-conjugate, so twice each odd Chern class vanishes. Each $c_j$ reduces to $w_j^2$, since the underlying real bundle is two copies of the original. Thus on $B\mathrm{Spin}$ we have $c_1=c_3=c_5=0$ and $c_7=(\beta w_6)^2$, since reduction detects torsion and $\rho_2\beta w_6=w_7$. In the product formula for $c_{14}$ the only surviving odd-index term is $c_7\otimes c_7$. Its reduction $w_7^2\otimes w_7^2$ is nonzero.

### Finite-rank image {.paragraph}

For $X=B\mathrm{Spin}(n)$ with $n\ge3$, the image of integral cohomology is generated as a ring by the following pairs.

- The restrictions of all integral stable pairs. The torus test above applies before restricting the vector classes to rank $n$.
- $(e,w_n)$ for even $n$, with $e$ the vector Euler class.
- $(e(\Delta)_{\mathbb Q},z)$ for the chosen [spin representation](#reference/cohomology-bspin?at=bspin-finite-mod-two-cohomology).
- $(0,\mathrm{Sq}^1u)$ for $u\in H^*(X;\mathbb F_2)$.

Now put $m=\lfloor n/2\rfloor$. On a maximal torus of $\mathrm{Spin}(n)$, let $x_1,\ldots,x_m$ be the Euler classes of the oriented two-planes in the vector representation. Then $p_i$ restricts to $\sigma_i(x_1^2,\ldots,x_m^2)$, and in even rank $e$ restricts to $x_1\cdots x_m$. To compute $e(\Delta)_{\mathbb Q}$, consider the weights

$$
\frac{\pm x_1\pm\cdots\pm x_m}{2}.
$$

For odd $n$ all sign choices occur. For even $n$ the weights of $\Delta^+$ have an even number of minus signs, and those of $\Delta^-$ have an odd number. In real type ($n\equiv0,1,7\bmod 8$) we orient $\Delta$ so that its Euler polynomial is the product of the weights with first sign positive, one from each opposite pair. In the other types we use the complex orientation and multiply all the weights of the chosen representation.

### Explanation {.explanation}

The formulas for the Euler classes follow by splitting the representations into oriented planes on the torus. For odd rank we may restrict a half-spin module from rank $2m+2$. Setting the last weight coordinate to zero leaves every choice of signs on the first $m$ coordinates.

To see why these pairs generate the image, repeat the calculation of $\mathrm{Sq}^1$-homology starting with $\mathbb F_2[w_4,\ldots,w_n]$ and imposing the relations through $v_{h-1}$. In even rank the last generator $w_n$ has no partner $w_{n+1}$, so it contributes the reduction of the vector Euler class. At each subsequent step we may use the restriction of the stable $U_j$, since it still satisfies $dU_j=v_j$ in the preceding quotient. Finally, adjoining the polynomial generator $z$ contributes the reduction of the Euler class of $\Delta$.

Thus the stable classes and the indicated Euler classes generate the free quotient modulo two, while the boundary pairs account for all torsion. After inverting two, the Pontryagin classes and the vector Euler class in even rank already generate. In each degree the cokernel of the inclusion of the proposed subring is therefore a finitely generated $2$-primary group equal to twice itself, hence zero.

### Example. Rank three

The spin representation of $\mathrm{Spin}(3)=\mathrm{SU}(2)$ is the defining complex two-plane $W$, with weights $\pm x_1/2$. Their product is $-p_1/4$, so $c_2(W)$ corresponds to $(-p_1/4,z_4)$.

The map $B\mathrm{SU}(2)\to B\mathrm{Spin}$ classifying the real three-plane of the vector representation therefore pulls $\lambda$ back to $-2c_2(W)$. For the [underlying real four-plane](#reference/cohomology-bspin?at=bspin-oriented-away-two-cohomology) of $W$, we have $p_1(W_{\mathbb R})=-2c_2(W)$, so the pullback of $\lambda$ is $-c_2(W)$.

## Sources

- [F. P. Peterson · Lectures on Cobordism Theory (1968)](https://math.jhu.edu/~wsw/peterson-67.pdf#page=12) — §2, p. 9, the stable mod $2$ quotient.
- [M. Mimura and T. Nishimoto · On the Stiefel–Whitney classes of the representations associated with Spin(15) (2007)](https://msp.org/gtm/2007/11/gtm-2007-11-007s.pdf#page=7) — pp. 147–149, types of spin representations and Theorem 2.4.
- [P. Woit · The Spinor Representation (2012)](https://www.math.columbia.edu/~woit/LieGroups-2012/spinors.pdf#page=5) — p. 5, spin weights and parity for the half-spin representations.
- [B. Totaro · The torsion index of the spin groups (2005)](https://www.math.ucla.edu/~totaro/papers/public_html/spin.pdf#page=6) — end of §1, Kono’s torsion result and the qualification on restriction to a maximal torus in finite rank. The description by pairs and the polynomial splitting are deduced here.
- [H. Miller · Lectures on Algebraic Topology (2021)](https://math.mit.edu/~hrm/papers/lectures-905-906.pdf#page=274) — Lemma 74.2 and Definition 74.3 for conjugation and Pontryagin classes. The torsion term follows by reduction.
