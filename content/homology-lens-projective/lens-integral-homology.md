---
kind: Homology
objects:
  - lens-spaces
  - hz
  - real-projective
aliases:
  - H_*(L^{2d-1}(m); Z)
  - H_*(BC_m; Z)
  - finite lens space integral homology groups
  - $H_*(L^{2d-1}(m);\mathbb Z)$ and $H_*(BC_m;\mathbb Z)$
  - $H_*(\mathbb{RP}^n;\mathbb Z)$
  - H_*(RP^n;Z)
  - integral homology of RP infinity
  - $S^{2d-1}\to L^{2d-1}(m)\to BC_m$ · Cover and skeleton
  - lens space covering fundamental class
  - integral homology map RP^n to RP infinity
  - lens skeleton inclusion to BC_m
related:
  - lens-ordinary-cohomology
names:
  - H_*(L^{2d-1}(m); Z)
  - H_*(BC_m; Z)
  - Integral homology of lens spaces
  - Integral homology of the cyclic group C_m
  - Integral homology of RP infinity
  - Integral homology of RP^n
  - Lens space covering map on homology
  - Lens space skeletal inclusion in integral homology
index:
  - cellular homology
  - fundamental class
  - degree of a covering
title: Ordinary homology of finite lens spaces and $\mathbb{RP}^n$
---

# Ordinary homology of finite lens spaces and $\mathbb{RP}^n$

## Result

For the scalar quotient $L=L^{2d-1}(m)=S^{2d-1}/C_m$, $d,m\ge1$,

$$
H_k(L;\mathbb Z)\cong
\begin{cases}
\mathbb Z & k=0,\ 2d-1,\\
\mathbb Z/m & 0<k<2d-1,\ k\text{ odd},\\
0 & \text{otherwise}.
\end{cases}
$$ {.primary}

Taking $m=2$ gives the groups for $\mathbb{RP}^{2d-1}$. Passing to $\mathbb{RP}^{2d-2}$ removes only the top copy of $\mathbb Z$.

With coefficients in an abelian group $A$, the groups in degrees $0$ and $2d-1$ are $A$ for $L$. In the intervening degrees we have $A/mA$ in odd degrees and $A[m]=\ker(m\colon A\to A)$ in even degrees. The same rule for $\mathbb{RP}^{2d-2}$ again omits degree $2d-1$.

## Details

### The diagonal modulo $m$ {.paragraph}

For $m\ge2$ choose a generator $a\in H^1(L;\mathbb Z/m)$ and let $y$ be its mod-$m$ Bockstein. The classes $e_j,o_j$ dual to $y^j,ay^j$ form a $\mathbb Z/m$-basis in degrees $2j,2j+1$ for $0\le j<d$. Writing $\epsilon_m=0$ for $m$ odd and $\epsilon_m=m/2$ for $m$ even, we have

$$
\begin{aligned}
\Delta e_j&=\sum_{i+k=j}e_i\otimes e_k+
\epsilon_m\sum_{i+k=j-1}o_i\otimes o_k,\\
\Delta o_j&=\sum_{i+k=j}(e_i\otimes o_k+o_i\otimes e_k).
\end{aligned}
$$

The sums run over nonnegative indices. For $p\mid m$ we can reduce these formulas modulo $p$. The mod-$p$ homology Bockstein sends $e_j$ to $(m/p)o_{j-1}$ for $j>0$ and vanishes on $e_0$ and all $o_j$.

### Explanation {.explanation}

There is one cell in each dimension through $2d-1$. The odd boundaries vanish, and each positive even boundary is multiplication by $m$, the degree of the covering of the preceding odd-dimensional lens space. For $m=2$ this gives the cellular complex of $\mathbb{RP}^n$ by stopping at the $n$th cell.

The diagonal and Bockstein are dual to the [cup products and cohomology Bockstein](#reference/lens-projective-cohomology?at=lens-ordinary-cohomology). In particular, the odd tensors in $\Delta e_j$ come from $a^2=\epsilon_m y$. The sign from pairing two odd classes makes no difference since $-\epsilon_m=\epsilon_m$ modulo $m$.

### Example. The reduced diagonal in degree two

For $d\ge2$ the mod-two reduced diagonal of $e_1$ is $o_0\otimes o_0$ on $L^{2d-1}(2)$ and zero on $L^{2d-1}(4)$.

## Sources

- [Hanke · Bordism of elementary abelian groups via inessential Brown–Peterson homology (2016)](https://arxiv.org/pdf/1503.04563) — preprint, §2, p. 3, for the cellular differential in the infinite prime-order case.
- [Farber and Grant · Robot motion planning, weights of cohomology classes, and cohomology operations (2007)](https://arxiv.org/pdf/0706.2497) — preprint, §5, p. 7, proof of Theorem 11, (11) and the following paragraph, for the algebra dualized here.
