---
title: '$K(n)$-homology of $K(\mathbb Z,n+1)$ at $p=2$ and the Bockstein pushforward'
kind: Homology
alsoIn: [maps]
objects: [kn, em-spaces]
aliases:
  - 'Morava K-homology of K(Z,n+1) at 2 and the Bockstein pushforward'
  - 'K(n)_* K(Z,n+1) at p=2'
  - 'Morava K homology of K(Z,3) at height 2 at the prime 2'
  - '2-primary Bockstein on integral Morava K-homology'
  - 'locally constant functions on the 2-adic integers'
related: [kn-two-top-pontryagin, kn-integral-eilenberg-maclane-middle-homology, kn-integral-eilenberg-maclane-top-homology]
names:
  - 2-primary integral Bockstein pushforward in top Eilenberg Mac Lane homology
  - Morava K-homology of K(Z,n+1) at 2
  - name: finite Bockstein images in K(2)_0 K(Z,3) at 2
    heading: Example. $K(2)_0 K(\mathbb Z,3)$
index:
  - locally constant functions
  - Galois descent
  - term: integral Bockstein
    principal: true
  - coefficient reduction
---

# $K(n)_*K(\mathbb Z,n+1)$ and the Bockstein at $p=2$

## Answer

At odd height the degree-zero Pontryagin ring consists of locally constant $\mathbb F_2$-valued functions on $\mathbb Z_2$. At even height the functions take values in $\mathbb F_4$ and satisfy $h(-a)=h(a)^2$. The Bockstein includes the functions that depend only on $a$ modulo $2^r$.

## Scope

Take $p=2$ and $n\ge1$. Use the classical Honda theory in homology grading, $K(n)_*=\mathbb F_2[v_n^{\pm1}]$ and $|v_n|=D=2(2^n-1)$. The homology is unreduced; the Pontryagin product is induced by addition of integral cohomology classes. Here $\mathbb Z_2$ denotes the $2$-adic integers.

## Result

Put $Y=K(\mathbb Z,n+1)$ and $\epsilon=(-1)^{n-1}$. Choose compatible labels on the geometric points in the [finite Pontryagin rings](#reference/morava-k-eilenberg-maclane?at=kn-two-top-pontryagin). The Pontryagin algebra is
$$\begin{aligned}
K(n)_*Y&\cong K(n)_*\otimes_{\mathbb F_2} C_n,\\
C_n=K(n)_0Y&\cong\{h\colon\mathbb Z_2\to\mathbb F_4\text{ locally constant}:\ h(\epsilon a)=h(a)^2\}.
\end{aligned}$$ {.primary}
For odd $n$ the functions take values in $\mathbb F_2$. For even $n$ they satisfy $h(-a)=h(a)^2$. Multiplication is pointwise and augmentation evaluates at zero. Locally constant means that $h$ factors through some $\mathbb Z/2^r$; no completion of the function algebra is taken. The graded group in a multiple of $D$ has countably infinite dimension over $\mathbb F_2$, and it vanishes in every other degree. For $q>n+1$ the reduced homology of $K(\mathbb Z,q)$ vanishes.

For $X_r=K(\mathbb Z/2^r,n)$ let $\delta_r\colon X_r\to Y$ be the integral Bockstein. With $A_r=K(n)_0X_r$ written in its finite function coordinates, the pushforwards of $\delta_r$ and of multiplication by any integer $m$ on $Y$ are
$$\begin{aligned}
\delta_{r*}\colon A_r&\longrightarrow C_n, &(\delta_{r*}f)(a)&=f(a\bmod 2^r),\\
[m]_*\colon C_n&\longrightarrow C_n, &([m]_*h)(a)&=h(ma).
\end{aligned}$$ {.computation}
Both extend $K(n)_*$-linearly. Thus $\delta_{r*}$ is injective, with image exactly the functions of residue modulo $2^r$.

## Details

### Example. $K(2)_0 K(\mathbb Z,3)$

Fix $\omega\in\mathbb F_4$ with $\omega^2+\omega+1=0$. The function $h$ given by $h(1)=\omega$, $h(3)=\omega^2$, $h(0)=h(2)=0$ on residues modulo $4$ is in the Bockstein image from $K(\mathbb Z/4,2)$, but not from $K(\mathbb Z/2,2)$. Multiplication by $2$ sends $h$ to zero because $h$ vanishes on the even residues. On the indicator of the class $0\bmod 4$, its pushforward instead gives the indicator of $0\bmod 2$.

### Why the direct limit is a ring of functions {.explanation}

The inclusions $a\mapsto2a$ realize $\mathbb Z[1/2]/\mathbb Z$ as the union of the cyclic groups via $a\mapsto a/2^r$. The Bockstein from its Eilenberg–MacLane space to $Y$ restricts to $\delta_r$ at each finite level. Its fiber $K(\mathbb Z[1/2],n)$ has no positive mod-$2$ homology: multiplication by $2$ is an equivalence, but would kill any class in the first positive homology group, since such classes are primitive. The base $Y$ is simply connected, so the Bockstein is a mod-$2$ equivalence. Its suspension cofiber $W$ is bounded below. The mod-$2$ Moore spectrum smashed with $W$ has zero integral homology and is bounded below, hence is zero. Thus $2$ is invertible on $W$, and $K(n)_*W=0$. Generalized homology commutes with the filtered homotopy colimit. The same comparison in dimensions above the top uses the vanishing of reduced homology at each finite level.

On functions the finite-level homology map induced by inclusion pulls back along reduction of cyclic labels. The algebraic direct limit is exactly the displayed ring: a continuous function from compact $\mathbb Z_2$ to discrete $\mathbb F_4$ factors through a single finite quotient. The labels are characters, so multiplication by $m$ on the space precomposes a function with multiplication by $m$ on labels. Each finite ring has dimension $2^r$ and all its elements have cyclic weight zero. This gives both the dimension statement and the grading.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Construction 2.4.6, p. 52, and Theorem 2.4.10(d),(e), pp. 53–54 (Prüfer group and finite torsion); Example 3.5.6, p. 87 (the integral Bockstein comparison); Remarks 5.3.3–4 and Theorem 5.3.6, pp. 126–127 (compatible geometric labels). For descent over $\mathbb F_2$ and the classical grading see the [finite top Pontryagin calculation](#reference/morava-k-eilenberg-maclane?at=kn-two-top-pontryagin).
- [Carmeli–Schlank–Yanovski · Chromatic cyclotomic extensions (2024)](https://msp.org/gt/2024/28-8/gt-v28-n8-p01-p.pdf) — proof of Proposition 4.11, p. 3544: the Bockstein from $B^n C_{p^\infty}$ becomes an equivalence with $B^{n+1}\mathbb Z_p$ after $p$-completion. The direct-limit description here is in homology with the indicated finite-level maps.
