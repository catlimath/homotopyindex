---
title: 'H^*(BQ_8;F_2) and the mod-2 cohomology of generalized quaternion groups'
display: '$H^*(BQ_8;\mathbb F_2)$ and $H^*(BQ_{4n};\mathbb F_2)$'
kind: Cohomology
objects: [quaternion-group, hf]
related: [generalized-quaternion-integral-cohomology, elementary-abelian-gl-action, finite-abelian-mod-p-cohomology, morava-k-dihedral-quaternion-eight]
aliases:
  - 'mod 2 cohomology of the quaternion group'
  - 'H^*(Q_8;F_2)'
  - 'H^*(BQ8;F2)'
  - 'mod 2 cohomology of generalized quaternion group'
  - 'H^*(Q_{2^n};F_2)'
  - 'H^*(Q_16;F_2)'
  - 'binary dihedral group mod 2 cohomology'
family: {space: quaternion-group, theory: hf, variance: Cohomology, primes: [2], degrees: all}
names:
  - quaternion cohomology
  - name: restriction to the center of the quaternion group
    heading: Restriction to the center
  - H^*(BQ8; F2)
  - mod 2 cohomology of the quaternion group
  - name: mod 2 cohomology of the quotient SU(2)/Q8
    heading: The quaternion group as a subgroup of $SU(2)$
index:
  - term: periodic cohomology
    principal: true
  - second Chern class
---

# Mod-$2$ cohomology of $BQ_{4n}$

## Result

Let $Q_{4n}=\langle X,Y\mid X^n=Y^2,\ XYX=Y\rangle$ have order $4n$ for $n\ge1$. Write $a,b$ for Tomoda–Zvengrowski’s degree-one classes $\beta_1,\beta'_1$ when $n$ is even, and $b,c$ for $\beta'_1,\gamma'_2$ when $n$ is odd. Let $e$ be the mod-$2$ periodicity class. Then

$$H^*(BQ_{4n};\mathbb F_2)\cong\begin{cases}\mathbb F_2[a,b,e]/(a^2+ab+b^2,\ a^2b+ab^2),&n\equiv2\pmod4,\\\mathbb F_2[a,b,e]/(a^2+ab,\ b^3),&n\equiv0\pmod4,\\\Lambda(b)\otimes\mathbb F_2[c],&n\text{ odd},\end{cases}$$ {.primary}

with $|a|=|b|=1$, $|c|=2$, and $|e|=4$; for odd $n$, $c^2=e$. For example $Q_8$ has $n=2$, and $Q_{2^k}$ with $k\geq4$ has $n\equiv0\pmod4$.

For even $n$ a basis over $\mathbb F_2[e]$ is $1,a,b,ab,b^2,ab^2$.

## Details

### Explanation {.explanation}

For even $n$, Theorem 3.8 gives $\gamma_2=b^2$, $\gamma'_2=ab$, $\delta_3=ab^2$, and $b^3=0$. For $n\equiv2\pmod4$ the cubic relation is equivalent to $b^3=0$ since
$$b(a^2+ab+b^2)+(a^2b+ab^2)=b^3.$$

Tomoda–Zvengrowski’s Proposition 3.7 misplaces the two-dimensional groups for even $n$. Theorem 3.8 and universal coefficients applied to Proposition 3.5 give dimensions $1,2,2,1$ in degrees $0,1,2,3$ modulo $4$.

### Restriction to the center

For $n\ge2$ let $Z=\langle X^n\rangle\cong C_2$ and let $t$ generate $H^1(BZ;\mathbb F_2)$. For even $n$ let $I$ be the ideal of the two displayed relations in $a,b$. Restriction is given by
$$\begin{aligned}
H^*(BQ_{4n};\mathbb F_2)&\longrightarrow H^*(BZ;\mathbb F_2)\\
\mathbb F_2[a,b,e]/I&\longrightarrow\mathbb F_2[t] &&(n\text{ even})\\
a,b&\longmapsto0,\qquad e\longmapsto t^4\\
\Lambda(b)\otimes\mathbb F_2[c]&\longrightarrow\mathbb F_2[t] &&(n\text{ odd})\\
b&\longmapsto0,\qquad c\longmapsto t^2.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The central element is $Y^2$. The standard inclusion $Q_{4n}\subset SU(2)$ restricts on $Z$ to two copies of the complex sign line. Its second Chern class therefore restricts to $t^4$ modulo $2$. Since $H^4(BQ_{4n};\mathbb F_2)$ is one-dimensional, this class is $e$. For odd $n$ the image of $c$ follows from $c^2=e$.

### The quaternion group as a subgroup of $SU(2)$

Let $f\colon SU(2)/Q_8\to BQ_8$ classify the principal $Q_8$-bundle $SU(2)\to SU(2)/Q_8$. For any basis $a,b$ of $H^1(BQ_8;\mathbb F_2)$, the relations are the [Dickson invariants](#reference/finite-abelian-mod-p?at=elementary-abelian-gl-action) of $Q_8/Z(Q_8)\cong C_2^2$. The induced map is
$$\begin{aligned}
f^*\colon H^*(BQ_8;\mathbb F_2)&\longrightarrow H^*(SU(2)/Q_8;\mathbb F_2)\\
\mathbb F_2[a,b,e]/(a^2+ab+b^2,a^2b+ab^2)&\longrightarrow\mathbb F_2[a,b]/(a^2+ab+b^2,a^2b+ab^2)\\
a&\longmapsto a,\qquad b\longmapsto b,\qquad e\longmapsto0.
\end{aligned}$$ {.computation}

The products $a^3$ and $b^3$ vanish, while $a^2b=ab^2\ne0$. For comparison, in [$H^*(BD_8;\mathbb F_2)$](#reference/cohomology-finite-groups?at=dihedral-mod-two-cohomology) the product of the two reflection classes vanishes and both cubes are nonzero.

### Explanation {.explanation}

Since $e$ is a nonzerodivisor, the Gysin sequence for the sphere bundle $SU(2)/Q_8\to BQ_8$ gives $H^*(SU(2)/Q_8;\mathbb F_2)\cong H^*(BQ_8;\mathbb F_2)/(e)$.

## Sources

- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, Example 2.10, p. 6: $H^*(BQ_8;\mathbb F_2)$ free over $\mathbb F_2[u_4]$ on $\mathbb F_2[x_1,y_1]/(x_1^2+x_1y_1+y_1^2,\ x_1^2y_1+x_1y_1^2)$.
- [Tomoda–Zvengrowski · Remarks on the cohomology of finite fundamental groups of 3-manifolds](https://arxiv.org/abs/0904.1876) — Geom. Topol. Monogr. 14 (2008); §3, the presentation of $Q_{4n}$ and Theorem 3.8 (p. 529): $H^*(Q_{4n};\mathbb Z_2)$ for $n\equiv0,2\pmod4$ and $n$ odd.
