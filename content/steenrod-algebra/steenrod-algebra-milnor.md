---
title: 'Milnor basis of the Steenrod algebra: Sq(R), Q^E P(R), product by the dual coproduct, Milnor primitives Q_k and their signs'
kind: Operations
browse: operations
objects: [hf, steenrod-algebra]
aliases:
  - 'Milnor basis'
  - 'Sq(R)'
  - 'P(R) Milnor basis'
  - 'Milnor product formula'
  - 'Milnor primitives'
  - 'Q_i Milnor primitive'
  - 'Q_1 = Sq^3 + Sq^2 Sq^1'
  - 'Q_1 = P^1 beta - beta P^1'
  - 'Q_k dual to tau_k'
  - 'E(n) = E(Q_0,...,Q_n)'
  - 'primitive elements of the Steenrod algebra'
related:
  - steenrod-algebra-two
  - steenrod-algebra-odd
  - hf-dual-steenrod-algebra
  - steenrod-finite-subalgebras
  - bp-truncated-cohomology-module
names:
  - name: Poincaré series of the Steenrod algebra
    heading: Graded dimensions
  - name: dimensions by degree of the mod 3 Steenrod algebra through degree 14
    heading: Graded dimensions
  - name: admissible basis and dimensions of the mod 2 Steenrod algebra in degrees up to 9
    heading: Graded dimensions
  - Milnor basis
  - name: Milnor primitives
    heading: Milnor primitives
  - Q_i Milnor primitives
  - name: Milnor product formula
    heading: Products in the Milnor basis
  - P(R) Milnor basis
  - Milnor primitives in the Steenrod algebra
  - name: multiplication in the Milnor basis
    heading: Products in the Milnor basis
  - name: Milnor basis multiplication
    heading: Products in the Milnor basis
  - name: admissible to Milnor basis
    heading: Changing from the admissible basis to the Milnor basis
  - name: Milnor basis change
    heading: Changing from the admissible basis to the Milnor basis
  - name: change of basis from admissible Steenrod squares to the Milnor basis in degrees 3 and 4
    heading: Examples. Admissible and Milnor bases at $p=2$ in degrees $3$ and $4$
  - name: Milnor primitive action on the mod p cohomology of an elementary abelian group of rank two at odd p
    heading: Example. Milnor primitives on $B(C_p\times C_p)$
  - name: pairing signs of exterior Milnor basis elements at odd primes
    heading: Signs for several exterior factors
index:
  - term: Milnor primitive
    principal: true
  - term: Milnor basis
    principal: true
  - coproduct
  - Koszul sign
---

# The Milnor basis

## Result

Let $R=(r_1,r_2,\ldots)$ be a sequence of nonnegative integers with finite support and let $\xi^R=\prod_i\xi_i^{r_i}$ in the [dual Steenrod algebra](#reference/dual-steenrod-algebra?at=hf-dual-steenrod-algebra). The following basis of $\mathcal A_p^*$ pairs with the indicated monomials in $\mathcal A_*$ up to the [pairing sign](#reference/steenrod-algebra?at=steenrod-algebra-milnor&heading=Signs+for+several+exterior+factors). At odd primes $k=0$ gives $P(R)$.
$$\begin{array}{lll}
\mathrm{Sq}(R)&\xi^R&p=2,\\
Q_{i_1}\cdots Q_{i_k}P(R)&\tau_{i_1}\cdots\tau_{i_k}\xi^R&p\text{ odd},\quad 0\le i_1<\cdots<i_k.
\end{array}$$ {.primary}
In particular, $\mathrm{Sq}(n,0,\ldots)=\mathrm{Sq}^n$ and $P(n,0,\ldots)=P^n$.

## Details

### Signs for several exterior factors

At odd primes, write $\xi^R=\prod_{j\ge1}\xi_j^{r_j}$. With the graded tensor pairing $\langle u\otimes v,a\otimes b\rangle=(-1)^{|v||a|}\langle u,a\rangle\langle v,b\rangle$, for $i_1<\cdots<i_k$,
$$\langle Q_{i_1}\cdots Q_{i_k}P(R),\tau_{i_1}\cdots\tau_{i_k}\xi^R\rangle=(-1)^{k(k-1)/2}.$$

### Milnor primitives

Let $Q_k$ be dual to $\xi_{k+1}$ at $p=2$ and to $\tau_k$ at odd primes. For $k\ge0$,
$$\begin{array}{llll}
Q_0=\mathrm{Sq}^1&Q_{k+1}=\mathrm{Sq}^{2^{k+1}}Q_k+Q_k\mathrm{Sq}^{2^{k+1}}&|Q_k|=2^{k+1}-1&p=2,\\
Q_0=\beta&Q_{k+1}=P^{p^k}Q_k-Q_kP^{p^k}&|Q_k|=2p^k-1&p\text{ odd}.
\end{array}$$ {.computation}
They generate an exterior algebra and satisfy $\Delta(Q_k)=Q_k\otimes1+1\otimes Q_k$.

### Example. Milnor primitives on $B(C_p\times C_p)$

For odd $p$, let $x_1,x_2$ be the classes in degree one corresponding to the two projections $C_p\times C_p\to\mathbb F_p$.
In $H^*(B(C_p\times C_p);\mathbb F_p)=\Lambda(x_1,x_2)\otimes\mathbb F_p[y_1,y_2]$, with $y_i=\beta x_i$,
$$Q_k x_i=y_i^{p^k},\qquad Q_k y_i=0,\qquad Q_0Q_1(x_1x_2)=y_1^py_2-y_1y_2^p.$$

### Changing from the admissible basis to the Milnor basis

For each factor of a word $\theta_1\cdots\theta_r$, take $m_i=\xi_1^a$ if $\theta_i=\mathrm{Sq}^a$ or $P^a$, and $m_i=\tau_0$ if $\theta_i=\beta$. Let $m$ be the monomial corresponding to a given operation in the [Milnor basis](#reference/steenrod-algebra?at=steenrod-algebra-milnor). The coefficient of this operation in $\theta_1\cdots\theta_r$ is
$$[m_1\otimes\cdots\otimes m_r]\,\Delta^{(r-1)}(m),$$ {.computation}
where the brackets denote coefficient extraction in the iterated [dual coproduct](#reference/dual-steenrod-algebra?at=hf-dual-steenrod-algebra). Multiplication in the tensor product uses the Koszul sign rule. In a fixed degree, take admissible words as rows and Milnor basis elements as columns. The inverse matrix expresses each Milnor basis element in the admissible basis.

### Explanation {.explanation}

In the coefficient formula the tensor pairing contributes the same sign as the ordered basis element, since a contributing word has exactly $k$ Bocksteins. With the unsigned tensor pairing both signs are $+1$.

### Examples. Admissible and Milnor bases at $p=2$ in degrees $3$ and $4$

$$\begin{aligned}
\mathrm{Sq}^3&=\mathrm{Sq}(3), & \mathrm{Sq}^2\mathrm{Sq}^1&=\mathrm{Sq}(3)+\mathrm{Sq}(0,1),\\
\mathrm{Sq}^4&=\mathrm{Sq}(4), & \mathrm{Sq}^3\mathrm{Sq}^1&=\mathrm{Sq}(1,1).
\end{aligned}$$

### Example. Reduced powers and the Bockstein

For $p$ odd, $P^1\beta=Q_0P(1)+Q_1$.

### Products in the Milnor basis

For finitely supported sequences $R=(r_i)_{i\ge1}$ and $S=(s_j)_{j\ge1}$ of nonnegative integers, Milnor’s product formula is
$$P(R)P(S)=\sum_X\left(\prod_{n\ge1}\frac{t_n!}{\prod_{i+j=n}x_{ij}!}\right)P(t_1,t_2,\ldots).$$ {.computation}
At $p=2$, the same formula holds with $\mathrm{Sq}$ in place of $P$. The sum runs over matrices $X=(x_{ij})_{i,j\ge0}$ of nonnegative integers with $x_{00}=0$ and
$$\sum_{j\ge0}p^jx_{ij}=r_i\quad(i\ge1),\qquad\sum_{i\ge0}x_{ij}=s_j\quad(j\ge1),\qquad t_n=\sum_{i+j=n}x_{ij}.$$
Each multinomial coefficient is reduced modulo $p$. For odd $p$, $k\ge0$, and the $j$th unit vector $\mathbf e_j$,
$$P(R)Q_k=Q_kP(R)+\sum_{j:r_j\ge p^k}Q_{k+j}P(R-p^k\mathbf e_j).$$ {.computation}

### Example. A product of two reduced powers

For odd $p$, $P^{p+1}P^1=2P^{p+2}+P(1,1)$.

### Graded dimensions

By the [degrees of the dual Milnor generators](#reference/dual-steenrod-algebra?at=hf-dual-steenrod-algebra),
$$\sum_{d\ge0}\dim_{\mathbb F_p}(\mathcal A_p^d)t^d=
\begin{cases}
\displaystyle\prod_{i\ge1}\frac{1}{1-t^{2^i-1}}&p=2,\\[6pt]
\displaystyle(1+t)\prod_{i\ge1}\frac{1+t^{2p^i-1}}{1-t^{2(p^i-1)}}&p\text{ odd}.
\end{cases}$$ {.computation}

## Sources

- [Milnor · The Steenrod Algebra and Its Dual](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — Ann. of Math. 67 (1958). Lemma 6, p. 159 (the coaction on the lens space defining $\xi_k,\tau_k$); Theorem 2, p. 159; Theorem 3, p. 162 (coproduct of $\xi_k,\tau_k$); §6, p. 162 (dual basis, $P^R$ dual to $\xi(R)$, $P^{(r)}=P^r$); p. 163: $Q_k$ dual to $\tau_k$, $Q_0=\delta$, Theorem 4a (basis up to sign, exterior relations, commutation with $P^R$), Corollary 2 ($Q_{k+1}=[P^{p^k},Q_k]$), Theorem 4b (product formula); Corollary 3 and the example $P^{p+1}P^1=2P^{p+2}+P^{1,1}$, p. 164; proof of Theorem 4b (product dual to coproduct), pp. 164–165; Lemma 9 and the following remark on derivations, p. 166; Appendix 1, p. 171 ($p=2$: the basis $Sq^R$ dual to monomials, same product formula; Milnor writes $\zeta_i$ for the generators called $\xi_i$ here); Appendix 2, p. 171 (unsigned conventions and the sign of $\tau_i$).
