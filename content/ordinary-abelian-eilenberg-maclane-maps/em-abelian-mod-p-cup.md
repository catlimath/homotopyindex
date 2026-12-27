---
kind: Cohomology
objects:
  - hf
  - hz
  - em-spaces
  - steenrod-algebra
  - bp
aliases:
  - ordinary mod p cohomology of K(A,q) for finitely generated groups
  - mod p cohomology of K(A,q) for finitely generated abelian groups
  - $H^*(K(A,q);\mathbb F_p)$ for finitely generated $A$
  - '$H^*(K(\mathbb Z/2,n);\mathbb F_2)$: polynomial on admissible $\mathrm{Sq}^I\iota_n$ of excess $<n$'
  - 'Mod-2 cohomology of K(Z/2,n): Serre''s theorem'
  - H^*(K(Z/2,n);F_2)
  - H^*(K(Z/2,n);Z/2)
  - cohomology of K(Z/2,n)
  - mod 2 cohomology Eilenberg-MacLane
  - Serre admissible sequences
  - admissible monomials of excess less than n
  - cohomology of K(Z/2,2)
  - $H^*(K(\mathbb Z/2^r,n);\mathbb F_2)$ for $r\ge2$
  - Mod-2 cohomology of K(Z/2^r,n) and its Bockstein for r at least 2
  - H^*(K(Z/4,2);F_2)
  - H^*(K(Z/2^r,n);F_2)
  - higher Bockstein of the fundamental class in K(Z/4,n)
  - Serre mod 2 cohomology of cyclic 2-power Eilenberg-Mac Lane spaces
  - '$H^*(K(\mathbb Z,n);\mathbb F_2)$: admissible $\mathrm{Sq}^I\iota_n$ of excess $<n$ not ending in $\mathrm{Sq}^1$'
  - Mod-2 cohomology of K(Z,n)
  - H^*(K(Z,n);F_2)
  - H^*(K(Z,3);Z/2)
  - cohomology of K(Z,3)
  - mod 2 cohomology of K(Z,n)
  - integral homology of K(Z,3)
  - admissible sequences without Sq^1
  - $H^*(K(A,n);\mathbb F_p)$ for $A=\mathbb Z/p^r$ or $\mathbb Z$, $p$ odd
  - Mod p cohomology of K(Z/p^r,n) and K(Z,n) at odd primes
  - H^*(K(Z/p,n);F_p)
  - H^*(K(Z/p^r,n);F_p)
  - H^*(K(Z,n);F_p)
  - odd primary cohomology of Eilenberg Mac Lane spaces
  - Cartan Serre theorem admissible sequences excess
  - generators of mod p cohomology of K(Z,3)
  - mod p cohomology of B^2 C_p
  - Squares in the image of $\mathrm{BP}^*(X)\to H^*(X;\mathbb F_2)$ for $K(\mathbb Z,3)$ and $K(\mathbb Z/2,2)$
  - The BP Thom image in the mod-2 cohomology of K(Z,3) and K(Z/2,2)
  - BP Thom image at 2 on K(Z,3)
  - image of BP^*K(Z/2,2) in mod 2 cohomology
  - Brown Peterson lifts in the mod 2 cohomology of Eilenberg Mac Lane spaces
  - The image of $\mathrm{BP}^*(X)\to H^*(X;\mathbb F_p)$ for $K(\mathbb Z,m+2)$ and $K(\mathbb Z/p,m+1)$
  - Image of the BP Thom map in the mod p cohomology of Eilenberg–MacLane spaces
  - BP Thom homomorphism Eilenberg Mac Lane spaces
  - Brown Peterson classes in H^*(K(Z,3);F_p)
  - image of BP^*K(Z/p,2) in mod p cohomology
  - Tamanoi Milnor primitives Thom image
related:
  - kz-cyclic-odd-cohomology-maps
  - em-abelian-mod-p-dual
  - steenrod-squares-adem
  - kn-eilenberg-maclane-below-height
  - steenrod-algebra-odd
  - steenrod-algebra-milnor
names:
  - cohomology of K(A,q) for finitely generated abelian A
  - cup products of Eilenberg–Mac Lane spaces with F_p coefficients
  - Steenrod squares on the integral fundamental class
  - name: mod p cohomology of K(Z,n) at odd primes
    heading: At odd primes
  - name: mod p cohomology of K(Z/p^r,n) at odd primes
    heading: At odd primes
  - name: odd-primary cohomology generators of K(Z,3)
    heading: At odd primes
  - name: mod p cohomology generators of K(Z/p^r,2) for odd p
    heading: At odd primes
  - name: Steenrod-square generators of H^*(K(Z/2,2);F_2)
    heading: Example. $K(\mathbb F_2,2)$
  - name: Bockstein generators for higher cyclic 2-groups
    heading: Fundamental classes and Bocksteins
  - name: Serre's computation of H^*(K(Z/2,n);F_2)
    heading: At $p=2$
  - name: Steenrod generators for the mod 2 fundamental class
    heading: At $p=2$
  - name: mod 2 cohomology of K(F_2,n)
    heading: At $p=2$
  - name: H^*(K(Z/4,n);F_2)
    heading: At $p=2$
  - name: mod 2 cohomology of K(Z/2^r,n) for r>1
    heading: At $p=2$
  - name: H^*(K(Z,3);F_2)
    heading: At $p=2$
  - name: mod 2 cohomology of K(Z,n)
    heading: At $p=2$
  - name: BP Thom homomorphism for K(Z/p,2) at odd primes
    heading: Example. $K(\mathbb F_p,2)$ at odd primes
  - name: Milnor primitives in the odd-primary BP Thom image for K(Z/p,2)
    heading: Example. $K(\mathbb F_p,2)$ at odd primes
index:
  - term: admissible monomials
    principal: true
  - term: Thom homomorphism
    principal: true
  - Künneth theorem
  - Bockstein homomorphism
  - Steenrod operations
  - transgression
  - Steenrod squares
  - excess
  - Steenrod reduced powers
  - instability condition
  - Milnor primitive
  - Adem relations
alsoIn:
  - homology
title: Polynomial and exterior generators
---

# Polynomial and exterior generators

## Result

Suppose $q\ge1$ and $A$ is a finitely generated abelian group. For a decomposition of $A$ into infinite cyclic and prime-power cyclic summands, the Cartan–Serre calculation gives

$$
H^*(K(A,q);\mathbb F_p)
\cong \mathbb F_p[\mathcal P]\otimes\Lambda_{\mathbb F_p}(\mathcal E).
$$ {.primary}

Here $\mathcal P$ and $\mathcal E$ consist of the polynomial and exterior generators described below for each summand. We can omit summands of order prime to $p$.

Evaluating an operation on the universal class identifies it with a class in this algebra. Thus a basis for all operations is given by the ordered monomials in the generators, with each exterior generator occurring at most once. The dual basis describes the [product in homology](#reference/homology-abelian-eilenberg-maclane?at=em-abelian-mod-p-dual).

## Details

### Fundamental classes and Bocksteins {.paragraph}

For each summand $B=\mathbb Z$ or $\mathbb Z/p^r$, write $\iota\in H^q(K(A,q);B)$ for the class corresponding to the projection $A\to B$. We obtain the generators by applying Steenrod operations to the following classes, using $v$ only for finite $B$.

$$
\begin{aligned}
u&=\rho_p\iota &&(|u|=q),\\
v&=\rho_p\partial_{p^r}\iota &&(|v|=q+1,\ B=\mathbb Z/p^r).
\end{aligned}
$$

Here $\rho_p$ denotes reduction modulo $p$ and $\partial_{p^r}$ the integral Bockstein for multiplication by $p^r$. The ordinary mod-$p$ Bockstein $\beta$ (that is, $\mathrm{Sq}^1$ at $p=2$) satisfies

$$
\beta u=
\begin{cases}
v & B=\mathbb Z/p,\\
0 & B=\mathbb Z\text{ or }B=\mathbb Z/p^r,\ r>1,
\end{cases}
\qquad \beta v=0.
$$

In particular, when $r>1$ we must take the Bockstein of the original class to obtain $v$. Indeed, under the [inclusion of the subgroup of order $p$](#reference/ordinary-abelian-eilenberg-maclane-maps?at=kz-cyclic-odd-cohomology-maps), $u$ restricts to zero while $v$ restricts nontrivially.

### At $p=2$ {.paragraph}

For $x=u$ or $v$ of degree $m$, take $x$ itself and all the classes

$$
\begin{gathered}
\mathrm{Sq}^{i_1}\cdots\mathrm{Sq}^{i_\ell}x,\qquad
i_j\ge 2i_{j+1},\quad i_\ell>1,\\
i_1-i_2-\cdots-i_\ell<m.
\end{gathered}
$$ {.computation}

We apply the rightmost square first. Each such class has degree $m+\sum_j i_j$. All these generators are polynomial for $q>1$. When $q=1$ we have $u^2=\mathrm{Sq}^1u$, so the list changes as follows.

- For $B=\mathbb Z$ or $B=\mathbb Z/2^r$ with $r>1$, $u$ is exterior. For $B=\mathbb Z/2^r$ with $r>1$, $v$ is polynomial.
- For $B=\mathbb Z/2$, $u$ is polynomial and we omit $v=u^2$.

For $B=\mathbb Z/2$ and any $q\ge1$, we can equivalently use just $u$ and allow $i_\ell=1$, since $\mathrm{Sq}^1u=v$. This gives the usual polynomial generators $\mathrm{Sq}^Iu$ for $I$ admissible of excess $<q$, including the empty sequence.

### At odd primes {.paragraph}

For $x=u$ or $v$ of degree $m$, take $x$ itself and all the classes

$$
\begin{gathered}
\beta^{\epsilon_0}P^{s_1}W x,\qquad
W=\beta^{\epsilon_1}P^{s_2}\cdots\beta^{\epsilon_{\ell-1}}P^{s_\ell},\\
s_j\ge p s_{j+1}+\epsilon_j,\qquad
2s_1<m+|W|.
\end{gathered}
$$ {.computation}

Here $s_j>0$, $\epsilon_j\in\{0,1\}$, and $W=1$ if $\ell=1$. Reading from right to left, each $P^s$ raises the degree by $2(p-1)s$ and each $\beta$ by $1$. Thus $P^{s_1}$ acts on a class of degree $m+|W|$, and the resulting generator has degree $m+|W|+2(p-1)s_1+\epsilon_0$. The even-degree generators are polynomial and the odd-degree generators exterior.

### Steenrod action {.paragraph}

The Cartan formula and the Adem relations reduce the action on monomials to admissible composites on $u$ and $v$. A rightmost Bockstein acts on these classes as above. The strict inequalities in the two lists exclude the top operations, since these already give cup powers

$$
\mathrm{Sq}^{|z|}z=z^2,\qquad
P^{|z|/2}z=z^p\quad (|z|\text{ even}).
$$

A subsequent $\beta$ kills $z^p$, and operations above the top degree vanish by instability.

### Additive operations {.paragraph}

An operation is additive precisely when its class is primitive under addition on $K(A,q)$. A basis consists of all the generators in $\mathcal P$ and $\mathcal E$ together with the powers $x^{p^j}$ of polynomial generators $x$ for $j\ge1$.

### Explanation {.explanation}

Since a direct sum of coefficient groups gives a product of spaces, it suffices to consider one summand at a time. Cartan indexes the two families of operations by homomorphisms $A/pA\to\mathbb F_p$ and $A[p]\to\mathbb F_p$. For a cyclic $p$-group they begin with $u$ and $v$, respectively. By incorporating the connecting map into $v$ we can use the same list of Steenrod operations for both families, with the degree shifted by one for $v$ and no Bockstein at the right end of a word.

Each generator $x$ is additive, so addition pulls it back to $x\otimes1+1\otimes x$. By the binomial formula, a positive power of a polynomial generator is primitive precisely when its exponent is a power of $p$. The coproduct of a monomial involving at least two distinct generators always has a mixed term. Such terms cannot cancel between different monomials, since the two tensor factors together determine the original monomial.

### Example. $K(\mathbb F_2,2)$

Starting with the fundamental class $u_2$, put $u_3=\mathrm{Sq}^1u_2$, $u_5=\mathrm{Sq}^2u_3$, and in general $u_{2^{j+1}+1}=\mathrm{Sq}^{2^j}u_{2^j+1}$ for $j\ge0$. Then

$$
H^*(K(\mathbb F_2,2);\mathbb F_2)
=\mathbb F_2[u_2,u_3,u_5,u_9,\ldots].
$$

By the Adem relations $\mathrm{Sq}^1u_5=\mathrm{Sq}^3u_3=u_3^2$. Since $\mathrm{Sq}^1(u_2u_3)=u_3^2$ as well, Davis and Wilson use $u_5+u_2u_3$ in their Adams calculation to get a generator annihilated by $\mathrm{Sq}^1$.

### Example. $K(\mathbb F_p,2)$ at odd primes

For the fundamental class $u$ we have $P^1u=u^p$, whereas $P^1\beta u$ and $\beta P^1\beta u$ are new generators. Putting $y_0=\beta u$ and $y_{i+1}=P^{p^i}y_i$ for $i\ge0$, we have $|y_i|=2p^i+1$ and

$$
H^*(K(\mathbb F_p,2);\mathbb F_p)
=\mathbb F_p[u,\beta y_i\mid i\ge1]
\otimes\Lambda_{\mathbb F_p}(y_i\mid i\ge0).
$$

In terms of the Milnor primitives $Q_0=\beta$ and $Q_{i+1}=P^{p^i}Q_i-Q_iP^{p^i}$, we have $y_i=Q_i u$. Since the Milnor primitives anticommute, $Q_iQ_0u=-\beta y_i$.

For $X=K(\mathbb F_p,2)$, Tamanoi's theorem gives the image of the Thom map

$$
\operatorname{im}\big(\mathrm{BP}^*(X)\to H^*(X;\mathbb F_p)\big)
=\mathbb F_p[\beta y_i\mid i\ge1].
$$

Every Milnor primitive annihilates this image and, as a derivation, also kills $u^p$. Yet $\beta y_1$ lifts to $\mathrm{BP}$-cohomology and $u^p$ does not.

## Sources

- [J.-P. Serre · Cohomologie modulo 2 des complexes d’Eilenberg–MacLane (1953)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Serre-SESM.pdf) — §2, nos. 8–13, Theorems 2–5.
- [H. Cartan · Détermination des algèbres, exposé 9 (1955)](https://www.numdam.org/item/SHC_1954-1955__7_1_A9_0.pdf) — §§3, 5–6, especially Theorems 2–3 for odd primes.
- [H. Cartan · Opérations cohomologiques, III (1955)](https://www.numdam.org/item/SHC_1954-1955__7_2_A5_0.pdf) — §§2 and 4, Theorem 1 and Proposition 4 on additive operations.
- [M. M. Postnikov · On Cartan’s theorem (1966)](https://www.mathnet.ru/eng/rm5894) — §1, pp. 25–29. His bound includes a shift by one in the definition of excess.
- [D. M. Davis and W. S. Wilson · The connective K-theory of the Eilenberg–MacLane space K(Z/p,2) (2023)](https://arxiv.org/pdf/2210.04727) — §2, pp. 13–14, for the change of generator at $p=2$.
- [D. M. Davis, D. C. Ravenel, and W. S. Wilson · The connective Morava K-theory of the second mod p Eilenberg–MacLane space (2025)](https://arxiv.org/pdf/2206.14035) — (2.1), p. 4, and the opening definitions of §4, p. 10, for the generators $Q_i u$ and $Q_iQ_0u$.
- [H. Tamanoi · The image of the BP Thom map for Eilenberg–Mac Lane spaces (1997)](https://scispace.com/pdf/the-image-of-the-thom-map-for-eilenberg-maclane-spaces-3eb88c610l.pdf#page=2) — Theorem A(II), (1-3), p. 1210, with $n=j=1$.
