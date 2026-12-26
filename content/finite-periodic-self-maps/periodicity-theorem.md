---
kind: Homotopy groups
objects:
  - kn
index:
  - periodicity theorem
names:
  - Hopkins Smith periodicity theorem
  - Existence of vn self maps
title: The Hopkins–Smith periodicity theorem
---

# The Hopkins–Smith periodicity theorem

## Result

Let $F$ be a finite $p$-local spectrum of type $n>0$, so that $n$ is the least $m$ for which $K(m)_*(F)\ne 0$. Here $K(0)=H\mathbb Q$, and for $m>0$ we have $K(m)_*=\mathbb F_p[v_m^{\pm1}]$ with $|v_m|=2(p^m-1)$.

By the Hopkins–Smith periodicity theorem, $F$ admits a $v_n$-self-map, i.e. a map $v$ satisfying
$$
\begin{aligned}
v&\colon \Sigma^d F\longrightarrow F,\qquad d>0,\\
K(m)_*(v)&\colon K(m)_*(F)\longrightarrow K(m)_{*+d}(F),
\qquad
\begin{cases}
\text{an isomorphism} & m=n,\\
\text{nilpotent} & m\ne n.
\end{cases}
\end{aligned}
$$ {.primary}

Every iterate of $v$ is essential, and $\operatorname{cofib}(v)$ has type $n+1$.

## Details

### Powers of $v_n$ {.paragraph}

When $v$ acts on $K(n)_*(F)$ by multiplication by $v_n^k$, we call it a $v_n^k$-self-map. Such a map has degree $2k(p^n-1)$ and can exist even when no self-map of $F$ realizes $v_n$ itself.

Every $v_n$-self-map has an iterate of this form which also acts by zero on $K(m)_*(F)$ for all $m\ne n$. Moreover, for every sufficiently large $N$, $F$ admits a $v_n^{p^N}$-self-map acting by zero at all other heights.

### Explanation {.explanation}

No power of $v$ can be null since each induces an isomorphism on $K(n)_*(F)\ne 0$. By the long exact sequence, $K(m)_*(\operatorname{cofib}(v))$ vanishes for $m\le n$. At height $n+1$, however, $K(n+1)_*(F)$ is still nonzero, so the nilpotent action of $v$ cannot be invertible and the cofiber has nonzero $K(n+1)$-homology.

To see why an iterate acts by a scalar, set $v_n=1$ in $K(n)_*(F)$. The resulting $\mathbb F_p$-vector space is finite, so some power of $v$ acts on it as the identity. In a homogeneous basis of $K(n)_*(F)$, this means that the same iterate takes each basis element to itself times a power of $v_n$. The exponent is the same for all basis elements since the iterate shifts their degrees by the same amount.

We can arrange that this iterate acts by zero at all other heights by taking a further power. Indeed, choose the power so that its degree $D$ exceeds the difference $c$ between the top and bottom cell dimensions of $F$. For all sufficiently large $m$ we have $2(p^m-1)>D+c$, so no two degrees supporting $K(m)_*(F)$ differ by $D$. Only finitely many heights $m\ne n$ remain, and by nilpotence a single further power acts by zero at all of them.

### Height zero {.paragraph}

For $F$ of type zero we can take $v_0=p\colon F\to F$, which has degree zero and acts invertibly on rational homology and by zero on $K(m)_*(F)$ for every $m>0$. Its cofiber is $F\otimes\mathbb S/p$.

## Sources

- [Hopkins and Smith · Nilpotence and stable homotopy theory II (1998)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HS.pdf) — Definition 8, Theorem 9, and §3 through Corollary 3.3.
- [Lurie · The Periodicity Theorem (2010)](https://www.math.ias.edu/~lurie/252xnotes/Lecture27.pdf) — pp. 1–2, Definition 1, Theorem 4, and Lemma 6.
