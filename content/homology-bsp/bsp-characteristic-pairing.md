---
kind: Homology
objects:
  - bsp
  - ku-periodic
  - hp
aliases:
  - KU_0(BSp(n))
  - dual symplectic exterior powers
  - $\mathrm{KU}_0(BSp(n))$ · Exterior-power coordinates
related:
  - bsp-general-cohomology
  - ku-special-symplectic-finite-duals
  - ku-unitary-finite-duals
  - bsp-bu-homology
index:
  - monomial symmetric functions
  - Kronecker pairing
names:
  - Kronecker pairing on BSp
  - monomial symmetric functions on quaternionic lines
  - KU-homology of BSp(n)
  - name: Hurewicz map in symplectic bordism
    heading: Example. The integral Hurewicz image in symplectic bordism
  - Monomial symmetric function pairing in E-homology of BSp(n)
  - name: integral Hurewicz image in symplectic bordism
    heading: Example. The integral Hurewicz image in symplectic bordism
title: The characteristic class pairing for $B\mathrm{Sp}$
---

# Pairing with characteristic classes

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum. For a quaternionic line $\mathcal H$ regarded as a complex two-plane, put $q_E=-c_2^E(\mathcal H)$. On a sum of $n$ such lines the [symplectic classes](#reference/cohomology-bsp?at=bsp-general-cohomology) are $q_i=e_i(v_1,\ldots,v_n)$, where $v_j$ is the class $q_E$ of the $j$th line. Write $a_i$ for the stabilized image of the class dual to $q_E^i$.

For a homogeneous series $g$ and a partition $\lambda$ of length at most $n$, the pairing in rank $n$ is

$$
\langle g(q_1,\ldots,q_n), a_\lambda\rangle
=[v_1^{\lambda_1}\cdots v_n^{\lambda_n}]\,
g(e_1(v),\ldots,e_n(v)).
$$ {.primary}

Here we pad $\lambda$ with zeros and write $a_\lambda=\prod_{j=1}^n a_{\lambda_j}$ with $a_0=1$. The brackets pick out the coefficient of a single monomial. In particular, the class dual to $a_\lambda$ is the monomial symmetric function $m_\lambda$, in which each distinct monomial of type $\lambda$ occurs once.

For the stable pairing we can restrict to any rank at least $\ell(\lambda)$. If $g$ has degree $d$, the result lies in $E^{d-4|\lambda|}(*)$, where $|\lambda|=\sum_j\lambda_j$.

## Details

### Explanation {.explanation}

Under the Whitney sum map $(\mathbb{HP}^\infty)^n\to B\mathrm{Sp}(n)$, the external product dual to $v_1^{\lambda_1}\cdots v_n^{\lambda_n}$ maps to $a_\lambda$. Since pullback along the same map sends $q_i$ to $e_i(v)$, the coefficient formula follows by naturality of the pairing. This argument works for any quaternionic orientation $q_E$.

### Example. Polynomial generators and primitives

The classes dual to $a_2$ and $a_1^2$ in stable cohomology are $m_{(2)}=q_1^2-2q_2$ and $m_{(1,1)}=q_2$, respectively. Thus $q_1^2$ pairs to $1$ with $a_2$ and to $2$ with $a_1^2$. If instead we start with the monomials in the $q_i$, their duals in homology are

$$
(q_1^2)^\vee=a_2,\qquad q_2^\vee=a_1^2-2a_2.
$$

Since the reduced coproducts of $a_2$ and $a_1^2$ are $a_1\otimes a_1$ and $2a_1\otimes a_1$, respectively, the class $q_2^\vee$ is primitive.

### Example. The integral Hurewicz image in symplectic bordism

In ordinary cohomology $q_i(V)=(-1)^i c_{2i}(V_{\mathbb C})$. Let $M$ be a closed stably symplectic $8$-manifold with stable normal bundle $\nu$. To find the coefficients of its integral Hurewicz image we evaluate $m_{(2)}$ and $m_{(1,1)}$ on $\nu$. Thus under the Thom isomorphism $H_*(M\mathrm{Sp};\mathbb Z)\cong H_*(B\mathrm{Sp};\mathbb Z)$ the Hurewicz image of the bordism class $[M]$ is

$$
\langle q_1(\nu)^2-2q_2(\nu),[M]\rangle\, a_2
+\langle q_2(\nu),[M]\rangle\, a_1^2 ,
$$

where $[M]$ inside the pairings is the fundamental class.

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf#page=8) — §4, Proposition 4.2, p. 8 of this version, for the line generators with the opposite choice of sign on $c_2^E$.
- [Bruner, Catanzaro, and May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=41) — Chapter IV, Theorem 2.1, pp. 41–43. Coefficient extraction follows from restriction to lines.
- [Noel · Nilpotence in the Symplectic Bordism Ring (2015)](https://www.nullplug.org/publications/symplectic.pdf#page=3) — Proof of Theorem 1, pp. 3–4, for the characteristic-number pairing. The degree-eight formula specializes it to the line generators.
