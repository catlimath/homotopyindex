---
title: 'H^*(BD_{2^n};F_2), dihedral 2-groups including D_8'
display: '$H^*(BD_{2^n};\mathbb F_2)$, $n\geq3$'
kind: Cohomology
objects: [dihedral-group, hf]
related: [dihedral-restriction-klein-center, finite-abelian-mod-p-cohomology, morava-k-dihedral-quaternion-eight]
aliases:
  - 'mod 2 cohomology of the dihedral group'
  - 'H^*(D_8;F_2)'
  - 'H^*(BD8;F2)'
  - 'H^*(BD_8;F_2)'
  - 'H^*(D_{2^n};Z/2)'
  - 'cohomology of the dihedral group of order 8'
  - 'F_2[x,y,w]/(xy)'
family: {space: dihedral-group, theory: hf, variance: Cohomology, primes: [2], degrees: all}
names:
  - D8 mod 2 cohomology
  - D8
  - H^*(BD8; F2)
  - cohomology ring of a dihedral 2 group mod 2
  - mod 2 cohomology of the dihedral group of order eight
index:
  - Stiefel–Whitney class
  - detection on elementary abelian subgroups
---

# Mod-$2$ cohomology of $BD_{2^n}$

## Result

For $n\ge3$, let
$$D_{2^n}=\langle r,s\mid r^{2^{n-1}}=s^2=1,\ srs=r^{-1}\rangle$$
have order $2^n$. Let $x,y\in H^1(BD_{2^n};\mathbb F_2)$ be dual to the images of the reflections $s,rs$ in the abelianization. Write $w=w_2(\sigma)$ for the second Stiefel–Whitney class of the standard real plane representation. Then
$$H^*(BD_{2^n};\mathbb F_2)\cong\mathbb F_2[x,y,w]/(xy),\qquad |x|=|y|=1,\quad |w|=2.$$ {.primary}
The dimension in degree $m$ is $m+1$. For $D_4\cong C_2^2$ see the [elementary abelian calculation](#reference/finite-abelian-mod-p?at=finite-abelian-mod-p-cohomology).

## Details

### Alternate generators

In the basis dual to $s,r$, used by Bhalerao, Joshi, and Malik, the presentation becomes
$$\mathbb F_2[x',y',w]/(y'^2+x'y')\xrightarrow{\sim}\mathbb F_2[x,y,w]/(xy),
\qquad x'\longmapsto x+y,\quad y'\longmapsto y,\quad w\longmapsto w.$$ {.computation}
In particular $x+y=w_1(\sigma)$ is the class of the quotient by the rotation subgroup.

### Restriction to a Sylow subgroup

Let $m=2^{n-1}\ell$ with $\ell$ odd and $n\ge3$. In $D_{2m}$ let $R$ be rotation through $2\pi/m$ and $S$ a reflection. Then $r=R^\ell$ and $s=S$ generate a Sylow $2$-subgroup. For $X,Y$ dual to $S,RS$ and $W$ the second Stiefel–Whitney class of the plane representation, restriction is the isomorphism
$$\begin{aligned}
H^*(BD_{2m};\mathbb F_2)&\xrightarrow{\sim}H^*(BD_{2^n};\mathbb F_2)\\
\mathbb F_2[X,Y,W]/(XY)&\xrightarrow{\sim}\mathbb F_2[x,y,w]/(xy)\\
X&\longmapsto x,\qquad Y\longmapsto y,\qquad W\longmapsto w.
\end{aligned}$$ {.computation}

## Sources

- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, Example 2.8(2), p. 6: $H^*(D_8,\mathbb F_2)\cong\mathbb F_2[x_1,e_1,y_2]/(x_1e_1)$.
- [Bhalerao–Joshi–Malik · Stiefel–Whitney classes of representations of dihedral groups](https://arxiv.org/abs/2307.14647) — v2, §1 display before Theorem 1.1 and §2.2, equation (1) and the sentence after it: $H^*(D_{2^n})=\mathbb Z/2[x,y,w]/(y^2+xy)$ for $D_{2^n}$ of order $2^{n+1}$, $n\geq2$, with $x=w_1(\chi_s)$, $y=w_1(\chi_r)$, $w=w_2(\sigma_1)$; equation (2): the Sylow isomorphism for $4\mid m$ (citing Snaith, Topological methods in Galois representation theory, Ch. 1 §4 and Thm 4.6). Their equation (5) misprints $w_1(\sigma_{1,m})=w$ for $w_2$; proof of Corollary 1.3: the presentation $\mathbb Z/2[z,y,w]/(yz)$.
