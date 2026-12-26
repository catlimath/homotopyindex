---
kind: Homology
objects:
  - bo
  - bso
  - hz
aliases:
  - H_*(BO; Z)
  - H_*(BSO; Z)
  - H_*(BO(n); Z)
  - H_*(BSO(n); Z)
  - integral homology of orthogonal classifying spaces
  - 2-torsion in homology of BSO
  - Integral homology of $BO(n)$ and $BSO(n)$
related:
  - bo-bso-integral-cohomology
  - bo-mod-two-homology
  - bo-away-two-homology
names:
  - integral homology groups of stable BO and BSO
  - integral homology of BO(n)
  - integral homology of BSO(n)
  - name: torsion ranks for integral homology of BO and BSO
    heading: Counting torsion summands
index:
  - 2-torsion
  - universal coefficient theorem
  - Pontryagin class
title: Integral homology and reduction mod $2$
---

# Integral homology and reduction mod $2$

## Result

For $X=BO$, $BSO$, $BO(n)$, or $BSO(n)$ with $n\geq1$, write $T_k$ for the torsion subgroup of $H_k(X;\mathbb Z)$ and $\rho$ for reduction to $V_k=H_k(X;\mathbb F_2)$. Then

$$
\begin{aligned}
H_k(X;\mathbb Z)&\cong \mathbb Z^{\dim_{\mathbb Q} H_k(X;\mathbb Q)}\oplus T_k,\\
\rho\colon T_k&\xrightarrow{\ \cong\ }
 \operatorname{im}\big(\mathrm{Sq}^1_*\colon V_{k+1}\to V_k\big),\\
\rho H_k(X;\mathbb Z)&=\ker\big(\mathrm{Sq}^1_*\colon V_k\to V_{k-1}\big).
\end{aligned}
$$ {.primary}

All torsion is killed by $2$. In the [line basis](#reference/homology-bo?at=bo-mod-two-homology), $\mathrm{Sq}^1_*$ is the derivation sending $b_{2i}$ to $b_{2i-1}$ for $i\geq1$ and vanishing on the $b_j$ with $j$ odd. For $BSO(n)$ or $BSO$ one takes both the image and the kernel of its restriction to the [oriented subspace](#reference/homology-bo?at=bso-mod-two-homology).

In the basis dual to Stiefel–Whitney monomials, the matrix of $\mathrm{Sq}^1_*$ is the transpose of the matrix of [$\mathrm{Sq}^1$](#reference/orthogonal-classifying-spaces?at=bo-wu-formula).

## Details

### Counting torsion summands {.paragraph}

Let $u_k$ be the number of $\mathbb Z/2$ summands in $H_k(X;\mathbb Z)$. The number in $H^k(X;\mathbb Z)$ is $u_{k-1}$. For $k\geq0$,

$$
u_{-1}=0,\qquad u_k=\dim_{\mathbb F_2} V_k-\dim_{\mathbb Q}H_k(X;\mathbb Q)-u_{k-1}.
$$

The two dimensions count degree $k$ monomials in the [mod $2$](#reference/orthogonal-classifying-spaces?at=bo-mod-two-cohomology) and [rational](#reference/orthogonal-classifying-spaces?at=bo-away-two-cohomology) cohomology rings, respectively.

### Free generators {.paragraph}

The [projective space products giving a basis away from $2$](#reference/homology-bo?at=bo-away-two-homology) also give an integral basis for a free summand complementary to torsion. Here $a_j$ is represented by $\mathbb{CP}^j$ with its integral fundamental class and its hyperplane line viewed as an oriented real plane.

Take all products of $a_{2i}$ for $i\geq1$, allowing at most $\lfloor n/2\rfloor$ factors in rank $n$ and adding trivial lines to reach rank $n$. For $BSO(2m)$ include also the products of exactly $m$ classes $a_{2i+1}$ with $i\geq0$. In both families take the indices in weakly increasing order. After forgetting orientation, the mod $2$ reductions in the line basis are

$$
\rho(a_{j_1}\cdots a_{j_r})=b_{j_1}^2\cdots b_{j_r}^2.
$$ {.computation}

### Products and maps {.paragraph}

Under Whitney sum, the stabilizations of the $a_{2i}$ for $i\geq1$ generate a polynomial ring complementary to torsion in $H_*(BO;\mathbb Z)$ and $H_*(BSO;\mathbb Z)$. Since reduction is injective on torsion, any product with a torsion factor is determined by the product of the reductions.

More generally, an integral class is determined by its rational image and its reduction mod $2$. This holds also on $X\times X$, so the rational and mod $2$ diagonals determine the integral diagonal even when the Künneth sequence has a $\operatorname{Tor}$ term.

### Explanation {.explanation}

By the universal coefficient theorem and the [integral cohomology computation](#reference/orthogonal-classifying-spaces?at=bo-bso-integral-cohomology), multiplication by $2$ kills the torsion in homology. Each $\mathbb Z/2$ summand in $H_k(X;\mathbb Z)$ contributes one to the torsion count in $H^{k+1}(X;\mathbb Z)$ via $\operatorname{Ext}$. In $V_k$, the tensor product term contributes the free rank and $u_k$, while the $\operatorname{Tor}$ term contributes $u_{k-1}$. This gives the recurrence.

The coefficient sequence then shows that $\rho$ is injective on $T_k$ and that the connecting map from $V_{k+1}$ has image $T_k$. Since the composite of this connecting map with reduction is $\mathrm{Sq}^1_*$, its image is $\rho T_k$. One degree lower, injectivity on $T_{k-1}$ gives $\ker\mathrm{Sq}^1_*=\rho H_k(X;\mathbb Z)$. The same bound on torsion holds for $X\times X$ by the splitting of the Künneth sequence.

In cohomology, the monomial symmetric polynomials in the squared Euler classes of the planes form an integral basis of the Pontryagin subring. In oriented even rank we include also their multiples by the Euler class of the sum to obtain a basis of the free summand. The pairing with the projective space products is the identity matrix, so these products give a basis modulo torsion.

To compute $\rho a_j$, complexify the tautological real line over $\mathbb{RP}^{2j}$. Since $c_1$ pulls back mod $2$ to $w_1^2$, the classifying map sends $[\mathbb{RP}^{2j}]$ to the mod $2$ generator of $H_{2j}(\mathbb{CP}^\infty)$. The underlying real plane is the sum of two copies of the same line, so after forgetting orientation we obtain $\rho a_j$ by applying Whitney sum to $\Delta b_{2j}$. In $\sum_{k=0}^{2j}b_k b_{2j-k}$ the terms cancel in pairs except for $b_j^2$.

### Example. Stabilizing a free class to torsion

The generator $a_1$ of $H_2(BSO(2);\mathbb Z)=\mathbb Z\{a_1\}$ reduces to $b_1^2$. In $BSO(3)$ this same mod $2$ class lies in the image of $\mathrm{Sq}^1_*$, since

$$
\mathrm{Sq}^1_*(b_3+b_1b_2+b_1^3)=b_1^2.
$$

Thus adding a trivial line sends $a_1$ to the nonzero class in $H_2(BSO(3);\mathbb Z)=\mathbb Z/2$. Its reduction remains nonzero in $BSO$, so the integral class persists as well.

## Sources

- [Brown · The cohomology of $BSO_n$ and $BO_n$ with integer coefficients (1982)](https://doi.org/10.1090/S0002-9939-1982-0652459-1) — Theorems 1.5–1.6 and Lemmas 2.2 and 2.4. The homology statements follow from universal coefficients, the Bockstein sequence, and the indicated pairings.
- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — Theorem 14.10 and the following remark for the hyperplane class, Problem 14-B and the discussion preceding Lemma 15.4 for complexification, and Problems 15-A–C for the free polynomial summand.
