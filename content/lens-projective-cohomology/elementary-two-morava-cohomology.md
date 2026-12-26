---
kind: Cohomology
objects:
  - real-projective
  - finite-abelian
  - en
  - kn
names:
  - Morava E-cohomology of elementary abelian 2-groups
  - Morava K-cohomology of products of infinite real projective spaces
title: $E_h$- and $K(h)$-cohomology of $(\mathbb{RP}^\infty)^r$
---

# $E_h$- and $K(h)$-cohomology of $(\mathbb{RP}^\infty)^r$

## Result

Let $V=(C_2)^r$ and let $\gamma_i$ be the real tautological line from the $i$th factor of $BV=(\mathbb{RP}^\infty)^r$. For $E=E_h$ or $K(h)$ at $p=2$ and height $h\ge1$, put $z_i=c_1^E(\gamma_i\otimes\mathbb C)$. Then

$$
E^*(BV)\cong
\frac{E^*[[z_1,\ldots,z_r]]}{([2]_F(z_1),\ldots,[2]_F(z_r))},
\qquad |z_i|=2.
$$ {.primary}

In both theories $E^*(BV)$ is free of rank $2^{hr}$ over $E^*$ with basis the monomials $\prod_i z_i^{a_i}$ for $0\le a_i<2^h$. In $K(h)$-cohomology the relations reduce to $z_i^{2^h}=0$.

For $E=E_h$ let $\mathbb G[2]$ be the finite flat group scheme of $2$-torsion in the formal group of $E$. A periodicity unit $u\in E^{-2}$ gives degree-zero coordinates $x_i=u z_i$ on the $r$ copies of $\mathbb G[2]$. For the character group $V^*=\operatorname{Hom}(V,S^1)$ we have

$$
\operatorname{Spec} E^0(BV)
\cong\underline{\operatorname{Hom}}(V^*,\mathbb G[2])
\cong\mathbb G[2]^r.
$$

## Details

### Restriction along a matrix {.paragraph}

Suppose $A\colon (C_2)^s\to (C_2)^r$ has matrix $(a_{ij})$ over $\mathbb F_2$. Write $R_r(z)$ for the ring above and $y_j$ for the corresponding first Chern classes on $B(C_2)^s$. Then

$$
\begin{aligned}
BA&\colon B(C_2)^s\longrightarrow B(C_2)^r,\\
(BA)^*&\colon R_r(z)\longrightarrow R_s(y),\\
z_i&\longmapsto [a_{i1}]_F(y_1)+_F\cdots+_F[a_{is}]_F(y_s).
\end{aligned}
$$

For example, the sum of the first two coordinate characters has first Chern class $y_1+_F y_2$.

### Truncated Brown–Peterson theory {.paragraph}

For $E=\mathrm{BP}\langle n\rangle$ with its standard orientation, Strickland proves the same presentation by power series for $r\le n+1$. The restriction formula holds when both ranks are in this range. In general there is no such finite free basis, and a complex orientation alone does not suffice for the presentation.

### Explanation {.explanation}

For one factor, the Gysin sequence of the circle bundle $BC_2\to\mathbb{CP}^\infty$ involves multiplication by $[2]_F(t)$ on $E^*[[t]]$. In $K(h)$ this series is a unit times $t^{2^h}$. In $E_h$ the degree-zero series $u[2]_F(u^{-1}x)$ has order $2^h$ modulo the maximal ideal, so we can apply Weierstrass preparation. In either case multiplication is injective and the quotient is free on the first $2^h$ powers of $t$.

Taking the product of this circle bundle with the preceding factors repeats the calculation over a finite free $E^*$-module. The formula for restriction follows because pulling back a coordinate line gives the tensor product of the lines specified by the corresponding row of $A$.

## Sources

- [Stapleton · An introduction to HKR character theory (2013)](https://arxiv.org/pdf/1308.1414) — preprint, §§3.1–3.2, pp. 4–6, especially Lemma 3.2.2, for Morava $E$-theory.
- [Strickland · The BP⟨n⟩ cohomology of elementary abelian groups (2000)](https://arxiv.org/pdf/math/0011120) — preprint, Definition 2.2, Proposition 2.3, and Definition 2.4, with $m=0$.
