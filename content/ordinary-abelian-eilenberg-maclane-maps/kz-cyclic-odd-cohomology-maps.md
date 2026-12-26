---
kind: Cohomology
objects:
  - hf
  - hz
  - em-spaces
aliases:
  - $H^*(K(A,q);\mathbb F_p)$ and the pullback of a homomorphism $A\to B$
  - 'Ordinary mod-p cohomology of K(A,q) for finitely generated abelian groups: coefficient matrices and the Bockstein'
  - ordinary cohomology pullback of a coefficient matrix
  - $K(f,q)^*$ for a homomorphism $f\colon A\to B$ · Coefficient matrices
  - Inclusion, reduction, and the integral Bockstein on mod-$p$ cohomology
  - Reduction and integral Bockstein on mod p cohomology of Eilenberg–Mac Lane spaces
  - pullback K(Z,n) to K(Z/p^r,n) mod p cohomology
  - Bockstein map K(Z/p^r,n) to K(Z,n+1) on mod p cohomology
  - reduction modulo p kernel ordinary cohomology Eilenberg Mac Lane
  - reduction and inclusion on mod p cohomology of K(Z/p^r,n)
  - reduction and inclusion on mod 2 cohomology of K(Z/2^r,n)
related:
  - em-abelian-mod-p-cup
  - em-abelian-mod-p-dual
names:
  - maps of Eilenberg–Mac Lane spaces on mod p cohomology
  - pullback on H^*(K(A,q);F_p) under a group homomorphism
  - integral Bockstein map on mod p cohomology of K(Z/p^r,q)
  - reduction and inclusion between cyclic Eilenberg–Mac Lane spaces
  - kernel of mod 2 cohomology pullback along reduction from K(Z,n) to K(Z/2^r,n) for r at least 2
index:
  - term: integral Bockstein
    principal: true
  - Bockstein homomorphism
  - fundamental class
  - Steenrod operations
  - coefficient reduction
  - Steenrod squares
title: Maps of coefficient groups
---

# Maps of coefficient groups

## Result

For $q,r,s\ge1$, write $u_r$ and $v_r$ for the mod-$p$ reductions of the universal class on $K(\mathbb Z/p^r,q)$ and of its integral Bockstein, respectively. If $f\colon\mathbb Z/p^r\to\mathbb Z/p^s$ sends $1$ to the residue class of $k\in\mathbb Z$, the induced map in mod-$p$ cohomology is given by

$$
\begin{aligned}
K(f,q)\colon K(\mathbb Z/p^r,q)&\longrightarrow K(\mathbb Z/p^s,q),\\
K(f,q)^*\colon H^*(K(\mathbb Z/p^s,q))&\longrightarrow H^*(K(\mathbb Z/p^r,q)),\\
u_s&\longmapsto \bar k\,u_r,\\
v_s&\longmapsto \overline{k p^r/p^s}\,v_r.
\end{aligned}
$$ {.primary}

Since $p^s\mid kp^r$, we can divide before reducing modulo $p$, as indicated by the bar. The images of all the [algebra generators](#reference/ordinary-abelian-eilenberg-maclane-maps?at=em-abelian-mod-p-cup) now follow by naturality of Steenrod operations.

## Details

### Infinite cyclic summands {.paragraph}

Along a map from $\mathbb Z$ sending $1$ to $k$, the degree-$q$ class pulls back to $\bar k\,u$. If the target is $\mathbb Z/p^s$, the pullback of $v_s$ vanishes because the universal class pulls back to a class with an integral lift. Every map from a finite group to $\mathbb Z$ is zero.

For a map between direct sums, the pullback of $u$ or $v$ is the sum of the pullbacks along the components mapping to its summand.

### Explanation {.explanation}

Choose an integral lift $c$ of a cocycle representing the universal class on $K(\mathbb Z/p^r,q)$ and write $dc=p^r b$. Then $kc$ lifts the image of the cocycle under $f$. Since $d(kc)=p^s(kp^r/p^s)b$, the integral Bockstein of that image is represented by $(kp^r/p^s)b$. This accounts for the different multipliers on reducing modulo $p$.

### Example. Inclusion and quotient

For the inclusion $i\colon\mathbb Z/p\hookrightarrow\mathbb Z/p^2$ with $i(1)=p$ and the quotient $\pi\colon\mathbb Z/p^2\to\mathbb Z/p$ we get

$$
\begin{aligned}
i^*u_2&=0,& i^*v_2&=v_1,\\
\pi^*u_1&=u_2,& \pi^*v_1&=0.
\end{aligned}
$$

For instance, at $p=2$ and $q=1$ we have $u_2^2=0$ on $B\mathbb Z/4$, but $v_2$ restricts to the nonzero square $u_1^2$ on $B\mathbb Z/2$.

### The case $q=0$ {.paragraph}

Since $K(A,0)$ is discrete, its cohomology is the algebra of all functions $A\to\mathbb F_p$ in degree zero, with pointwise operations. A coefficient homomorphism acts by precomposition.

## Sources

- [H. Cartan · Opérations cohomologiques, III (1955)](https://www.numdam.org/item/SHC_1954-1955__7_2_A5_0.pdf) — §4, Proposition 4 and the remarks on the generalized Bockstein. The cyclic formulas above follow by naturality.
- [J.-P. Serre · Cohomologie modulo 2 des complexes d’Eilenberg–MacLane (1953)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Serre-SESM.pdf) — §2, no. 11, pp. 204–205, for the two classes at $p=2$.
