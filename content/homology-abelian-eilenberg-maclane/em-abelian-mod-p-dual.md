---
kind: Homology
objects:
  - em-spaces
  - hf
aliases:
  - H_*(K(A,q);F_p)
  - admissible basis in mod p homology of K(A,q)
  - ordinary Pontryagin algebra Eilenberg Mac Lane
  - $H_*(K(A,q);\mathbb F_p)$ · Dual admissible monomials
  - $K(f,q)\colon K(A,q)\to K(B,q)$ · The coefficient matrix on homology
  - coefficient matrix on ordinary mod p homology K(A,q)
  - K(f,q) pushforward fundamental class Bockstein
related:
  - kz-cyclic-odd-cohomology-maps
  - em-abelian-mod-p-cup
names:
  - Pontryagin product in prime field homology of Eilenberg Mac Lane spaces
  - mod p homology basis of K(A,q)
  - maps of Eilenberg Mac Lane spaces on mod p homology
  - name: H_*(K(Z,3);F_2)
    heading: Degrees of the factors
  - name: H_*(K(Z,3);F_p)
    heading: Degrees of the factors
index:
  - term: Pontryagin product
    principal: true
  - divided power algebra
  - Kronecker pairing
  - admissible monomials
  - Bockstein homomorphism
title: Pontryagin product and diagonal
---

# Pontryagin product and diagonal

## Result

Suppose $q\ge1$ and $A$ is a finitely generated abelian group. Write $\mathcal P$ and $\mathcal E$ for the [additive polynomial and exterior generators](#reference/ordinary-abelian-eilenberg-maclane-maps?at=em-abelian-mod-p-cup) of $H^*(K(A,q);\mathbb F_p)$ and $x^\vee$ for the class dual to $x$ in the ordered monomial basis. With the Pontryagin product induced by addition and the coproduct induced by the diagonal, we have an isomorphism of Hopf algebras over $\mathbb F_p$

$$
H_*(K(A,q);\mathbb F_p)
\cong
\bigotimes_{x\in\mathcal P}\Gamma(x^\vee)
\otimes
\bigotimes_{x\in\mathcal E}\Lambda(x^\vee).
$$ {.primary}

In either type of factor, $a=x^\vee$ is primitive of degree $|x|$. An exterior factor has basis $1,a$ with $a*a=0$. For a polynomial generator $x$ we write $\gamma_j(a)$ for the class dual to $x^j$, of degree $j|a|$. These classes form a basis of the divided power algebra $\Gamma(a)$, with $\gamma_0(a)=1$, $\gamma_1(a)=a$, and

$$
\begin{aligned}
\gamma_i(a)*\gamma_j(a)
 &=\binom{i+j}{i}\gamma_{i+j}(a),\\
\Delta\gamma_j(a)
 &=\sum_{h=0}^j\gamma_h(a)\otimes\gamma_{j-h}(a).
\end{aligned}
$$ {.computation}

We pair external products in order, so $\langle x\otimes y,a\otimes b\rangle=\langle x,a\rangle\langle y,b\rangle$, and use the Koszul sign when interchanging homogeneous factors.

## Details

### Indecomposables {.paragraph}

Each divided power factor decomposes as a tensor product of truncated polynomial algebras.

$$
\Gamma(a)\cong
\bigotimes_{i\ge0}
\mathbb F_p[\gamma_{p^i}(a)]/
\big(\gamma_{p^i}(a)^p\big).
$$

Thus the $\gamma_{p^i}(a)$ represent a basis of indecomposables. Since only $\gamma_1(a)$ among them is primitive, this splitting does not respect the diagonal. At $p=2$ each truncated polynomial algebra is exterior, regardless of the parity of $|a|$.

### Degrees of the factors {.paragraph}

To find the degrees of the Hopf algebra factors directly, we can use Cartan's recursion starting with $q=1$. Direct sums of coefficient groups give tensor products, and summands of order prime to $p$ contribute just $\mathbb F_p$. For the remaining cyclic summands we have, with subscripts indicating degrees,

$$
\begin{aligned}
H_*(S^1;\mathbb F_p)&=\Lambda(a_1),\\
H_*(B\mathbb Z/2;\mathbb F_2)&=\Gamma(a_1),\\
H_*(B\mathbb Z/p^r;\mathbb F_p)&=\Lambda(a_1)\otimes\Gamma(b_2)
\quad(p^r>2).
\end{aligned}
$$

In passing from $K(A,q)$ to $K(A,q+1)$, an exterior factor in degree $d$ gives a divided power factor in degree $d+1$. A divided power factor in degree $d$ gives the following factors for each $i\ge0$.

- At $p=2$, a divided power factor in degree $2^i d+1$.
- At odd primes, an exterior factor in degree $p^i d+1$ and divided powers in degree $p^{i+1}d+2$.

Equal degrees count with multiplicity.

### Explanation {.explanation}

Since $K(A,q)$ has finite type, we can dualize its cohomology degree by degree. Each chosen generator $x$ represents an additive operation, so addition pulls $x^n$ back to $(x\otimes1+1\otimes x)^n$. This accounts for the binomial coefficient in the Pontryagin product. In the coproduct each splitting of the exponent occurs just once, since the diagonal is dual to cup product.

In an iterated Pontryagin product of divided powers the coefficient is a multinomial coefficient, nonzero modulo $p$ precisely when the indices add without carries in base $p$. Thus if $j=\sum_i j_i p^i$ with $0\le j_i<p$, the product of the $\gamma_{p^i}(a)^{j_i}$ is a nonzero multiple of $\gamma_j(a)$, whereas the $p$th power of each $\gamma_{p^i}(a)$ vanishes.

### Example. The inclusion of $\mathbb Z/2$ in $\mathbb Z/4$

Under the [inclusion](#reference/ordinary-abelian-eilenberg-maclane-maps?at=kz-cyclic-odd-cohomology-maps) $i(1)=2$, the degree-one generator on $B\mathbb Z/4$ restricts to zero, while the degree-two generator restricts to the square of the degree-one generator on $B\mathbb Z/2$. Dually, for $j\ge0$,

$$
\begin{aligned}
Bi\colon B\mathbb Z/2&\longrightarrow B\mathbb Z/4,\\
(Bi)_*\colon\Gamma(a_1)&\longrightarrow\Lambda(c_1)\otimes\Gamma(b_2),\\
\gamma_{2j}(a_1)&\longmapsto\gamma_j(b_2),\\
\gamma_{2j+1}(a_1)&\longmapsto0.
\end{aligned}
$$

In particular $\gamma_2(a_1)$ maps to $b_2$ even though $a_1$ maps to zero.

### The case $q=0$ {.paragraph}

For the discrete group $K(A,0)$ the homology is the group algebra $\mathbb F_p[A]$ in degree zero, with $[a]*[b]=[a+b]$ and $\Delta[a]=[a]\otimes[a]$.

## Sources

- [H. Cartan · Détermination des algèbres, exposé 9 (1955)](https://www.numdam.org/item/SHC_1954-1955__7_1_A9_0.pdf) — §§2–5, especially the fundamental theorem, Lemma 2, Propositions 3–4, and the duality calculation on pp. 9-07–08.
- [H. Cartan · Détermination des algèbres, exposé 10 (1955)](https://www.numdam.org/item/SHC_1954-1955__7_1_A10_0.pdf) — §§2–4, especially Lemmas 1–2 and Proposition 3 at $p=2$.
- [J.-P. Serre · Cohomologie modulo 2 des complexes d’Eilenberg–MacLane (1953)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Serre-SESM.pdf) — §2, nos. 8 and 11. The inclusion example follows by dualizing the coefficient map.
