---
kind: Homology
objects:
  - finite-abelian
  - real-projective
  - hz
aliases:
  - H_*(B(C2)^r; Z)
  - integral homology rank elementary abelian 2-group
  - $H_*(B(C_2)^r;\mathbb Z)$ · Number of order-two summands
related:
  - elementary-abelian-two-integral
  - lens-integral-homology
names:
  - Homology of products of RP infinity
  - Integral homology of elementary abelian 2-groups
index:
  - Bockstein homomorphism
  - Künneth theorem
  - 2-torsion
title: Divided powers and Steenrod operations on $(\mathbb{RP}^\infty)^r$
---

# Divided powers and Steenrod operations on $(\mathbb{RP}^\infty)^r$

## Result

For $V=(C_2)^r$ identify $BV$ with $(\mathbb{RP}^\infty)^r$. With the Pontryagin product induced by addition in $V$, its mod-two homology is the divided power algebra

$$
H_*(BV;\mathbb F_2)=\Gamma_{\mathbb F_2}(a_1,\ldots,a_r),
\qquad |a_i|=1.
$$ {.primary}

If $x_i\in H^1(BV;\mathbb F_2)$ are the coordinate linear forms, the external product $\prod_i a_i^{(j_i)}$ is dual to $\prod_i x_i^{j_i}$. On a single factor write $b_j=a^{(j)}$, with $b_0=1$. The diagonal, Pontryagin product, and right Steenrod action are then given by

$$
\begin{aligned}
\Delta b_j&=\sum_{k=0}^j b_k\otimes b_{j-k},\\
b_i*b_j&=\binom{i+j}i b_{i+j},\\
b_j\mathrm{Sq}^i&=\binom{j-i}i b_{j-i}\qquad (0\le i\le j).
\end{aligned}
$$

For $i>j$ we have $b_j\mathrm{Sq}^i=0$. On external products we sum over all ways of distributing $i$ among the factors, by the Cartan formula.

The inclusion $\mathbb{RP}^n\hookrightarrow\mathbb{RP}^\infty$ identifies its mod-two homology with the span of $b_0,\ldots,b_n$, with the same diagonal and Steenrod action. The Pontryagin product uses addition on $\mathbb{RP}^\infty$.

## Details

### Integral groups {.paragraph}

In degree zero we have $\mathbb Z$. For $k>0$ reduction modulo two gives

$$
H_k(BV;\mathbb Z)\cong
\operatorname{im}\!\left(\mathrm{Sq}^1_*\colon H_{k+1}(BV;\mathbb F_2)\to H_k(BV;\mathbb F_2)\right),
$$

where $\mathrm{Sq}^1_*(b)=b\mathrm{Sq}^1$.

### Explanation {.explanation}

Any linear map of the underlying groups acts on homology by transposing [substitution on polynomials](#reference/lens-projective-cohomology?at=elementary-abelian-two-integral). In particular, the diagonal is dual to multiplication of powers, while group addition pulls $x$ back to $x\otimes1+1\otimes x$. Expanding the powers of this sum gives the binomial coefficient in the product. The right action is dual to $\mathrm{Sq}^i x^k=\binom ki x^{k+i}$.

Since the integral Künneth sequence splits additively, induction on the number of factors shows that multiplication by two kills all positive integral homology, including the torsion terms. In these degrees reduction is therefore injective and the integral Bockstein is onto. Reducing the Bockstein modulo two gives $\mathrm{Sq}^1_*$.

### Example. Two notions of primitive

Every positive Steenrod square annihilates $b_3$, so it is primitive in the sense used for the Singer transfer. Its reduced diagonal, however, is $b_1\otimes b_2+b_2\otimes b_1$.

## Sources

- [Phúc · A note on the non-trivial elements in the cohomology groups of the Steenrod algebra (2021)](https://arxiv.org/pdf/2105.05738) — preprint, §1, pp. 2–3, for divided powers, the right Steenrod action, and the transfer. The integral description follows from Künneth and the Bockstein.
