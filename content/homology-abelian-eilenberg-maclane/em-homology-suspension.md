---
kind: Homology
objects:
  - em-spaces
  - hf
  - steenrod-algebra
names:
  - Homology suspension of Eilenberg Mac Lane spaces
  - Steenrod operations on mod p homology of K(A,q)
title: Homology suspension and Steenrod operations
---

# Homology suspension and Steenrod operations

## Result

Suppose $q\ge1$ and $A$ is a finitely generated abelian group. In mod-$p$ homology, suspension kills Pontryagin products of positive-degree classes and takes values in the primitives. In the [basis dual to cohomology monomials](#reference/homology-abelian-eilenberg-maclane?at=em-abelian-mod-p-dual), we can compute the coefficients of $\sigma a$ by pairing with the same Steenrod operations one degree lower.

$$
\begin{aligned}
\sigma\colon\widetilde H_d(K(A,q))&\longrightarrow
\widetilde H_{d+1}(K(A,q+1)),\\
\langle\theta x_{q+1},\sigma a\rangle
&=\langle\theta x_q,a\rangle,\\
\langle yz,\sigma a\rangle&=0\qquad (|y|,|z|>0).
\end{aligned}
$$ {.primary}

Here $x_q$ is the reduction modulo $p$ of the universal class for a summand $\mathbb Z$ or $\mathbb Z/p^r$, or of its integral Bockstein in the finite case. Then $x_{q+1}$ is the corresponding class for the same summand on $K(A,q+1)$. The formula holds for any Steenrod word $\theta$, including the identity. Even if $\theta x_{q+1}$ is a generator, $\theta x_q$ may be a cup power or vanish by [instability](#reference/ordinary-abelian-eilenberg-maclane-maps?at=em-abelian-mod-p-cup).

We suspend on the right, so the structure map $K(A,q)\wedge S^1\to K(A,q+1)$ pulls the universal class back to $\iota_q\times s$, where $\iota_q$ is the universal class on $K(A,q)$ and $s$ is the positive generator of $H^1(S^1;\mathbb Z)$.

## Details

### Dual Steenrod operations {.paragraph}

For a Steenrod operation $\theta$ of degree $t$, its transpose $\theta_*$ lowers degree by $t$. The coefficient of $M^\vee$ in $\theta_*a$ is the pairing of $a$ with the Cartan expansion of $\theta M$.

$$
\langle M,\theta_* a\rangle=\langle\theta M,a\rangle.
$$

In particular, transposing a composite reverses the order, so $(\theta\phi)_*=\phi_*\theta_*$.

### Explanation {.explanation}

By stability, the pullback of $\theta x_{q+1}$ along the structure map is $\theta x_q\times s$. Cup products of positive-degree classes pull back to zero because the source is a suspension. This gives the two pairing formulas and shows that $\sigma a$ is primitive.

Since the classes $\theta x_q$ are additive, they pair trivially with Pontryagin products of positive-degree classes. Thus when $a$ is such a product, $\sigma a$ pairs to zero with every basis monomial.

### Example. From $\mathbb{CP}^\infty$ to $K(\mathbb Z,3)$ at odd primes

Write $c$ and $x_0$ for the mod-$p$ reductions of the universal integral classes on $\mathbb{CP}^\infty$ and $K(\mathbb Z,3)$, respectively. Starting with $x_0$, put $x_{k+1}=P^{p^k}x_k$ for $k\ge0$. The exterior generators of $H^*(K(\mathbb Z,3);\mathbb F_p)$ are the $x_k$, and the polynomial generators are $\beta x_{k+1}$, since $\beta x_0=0$. Writing $e_k=x_k^\vee$ and $f_k=(\beta x_{k+1})^\vee$, we get

$$
\begin{aligned}
H_*(K(\mathbb Z,3);\mathbb F_p)
&\cong\bigotimes_{k\ge0}
\big(\Lambda(e_k)\otimes\Gamma(f_k)\big),\\
|e_k|&=2p^k+1,\qquad |f_k|=2p^{k+1}+2.
\end{aligned}
$$

Cohomology suspension takes $x_0$ to $c$ and hence $x_k$ to $c^{p^k}$, since $P^{p^k}$ is the top operation on $c^{p^k}$. Pairing with the divided powers of $a=c^\vee$ and transposing the operations defining $x_{k+1}$ and $\beta x_{k+1}$ gives

$$
\sigma\gamma_{p^k}(a)=e_k,\qquad
\beta_* f_k=e_{k+1},\qquad
(P^{p^k})_*e_{k+1}=e_k.
$$

In particular $(P^1)_*\beta_* f_0=e_0$. For $p>3$ this is the composite in Ausoni's calculation of the higher Bott element.

## Sources

- [C. Ausoni · On the algebraic K-theory of the complex K-theory spectrum (2010)](https://arxiv.org/pdf/0902.2334) — §2, (2.2), Theorem 2.1, and the proof of Proposition 2.7, pp. 6–7 and 11. The formulas here take the monomial duals as the normalization of $e_k$ and $f_k$.
- [H. Cartan · Opérations cohomologiques, III (1955)](https://www.numdam.org/item/SHC_1954-1955__7_2_A5_0.pdf) — §§1–2 on stability and transposition. The suspension formula follows by pairing with the additive generators and their products.
