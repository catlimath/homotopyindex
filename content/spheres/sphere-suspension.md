---
kind: Homotopy groups
objects:
  - sphere
names:
  - Suspension on generators of homotopy groups of spheres
  - Freudenthal suspension
crossReferenceTitle: Homotopy groups of $S^n$ · Suspension and the first unstable group
title: Suspension and the first unstable group
---

# Suspension and the first unstable group

## Result

Suspension $E\colon\pi_m(S^n)\to\pi_{m+1}(S^{n+1})$ preserves the stem $k=m-n$ for $m,n\ge1$. If $k\le n-2$, the group is already stable. In the next stem, $k=n-1$ with $n\ge2$, we obtain the stable group by dividing out by the Whitehead square $w_n=[\iota_n,\iota_n]$ of the identity of $S^n$.

$$
\pi_{2n-1}(S^n)/\langle w_n\rangle
\xrightarrow[\cong]{\bar E}
\pi_{2n}(S^{n+1})=\pi_{n-1}^S.
$$ {.primary}

The kernel of suspension on $\pi_{2n-1}(S^n)$ is infinite cyclic for even $n$, and we choose signs so that the integral Hopf invariant is $H(w_n)=2$. For odd $n\ge3$ the kernel has order two except when $n=3,7$, in which case it vanishes.

## Details

### Explanation {.explanation}

Under adjunction, suspension is induced by the inclusion of the bottom sphere $S^n\to\Omega S^{n+1}$. In the James construction the next cell has dimension $2n$ and attaches by $w_n$, so its effect on $\pi_{2n-1}$ is precisely to kill $w_n$.

To compute the Hopf invariant of $w_n$, recall that its mapping cone is obtained from $S^n\times S^n$ by folding the two axes together. The degree-$n$ generator of the cone pulls back to the sum of the generators $a,b$ from the two factors, and

$$
(a+b)^2=(1+(-1)^n)ab.
$$

Thus for even $n$ the Hopf invariant is two, so $w_n$ has infinite order. For odd $n$, interchanging the factors gives $2w_n=0$. Now $w_n$ vanishes precisely when the fold map $S^n\vee S^n\to S^n$ extends over the product, i.e. when $S^n$ admits a multiplication with unit. By the Hopf invariant one theorem the only such spheres with $n\ge2$ are $S^3$ and $S^7$.

### Infinite homotopy groups of spheres {.paragraph}

For $m,n\ge1$ we have $\pi_m(S^n)=0$ if $m<n$ and $\pi_n(S^n)=\mathbb Z\{\iota_n\}$. For $m>n$, all the groups are finite except for $\pi_{2n-1}(S^n)$ with $n$ even. Each of these is the direct sum of $\mathbb Z$ and a finite group, though the Whitehead square need not generate the quotient by torsion.

### Example. A first unstable group with two summands

In $\pi_7(S^4)$ the quaternionic Hopf map $\nu_4$ has Hopf invariant one. We can choose a generator $\xi$ of $\pi_6(S^3)=\mathbb Z/12$ so that $w_4=2\nu_4-E\xi$. Since suspension kills $w_4$, we obtain the following map, where $\nu_5=E\nu_4$.

$$
\begin{aligned}
\mathbb Z\oplus\mathbb Z/12&\longrightarrow \mathbb Z/24\\
\nu_4&\longmapsto \nu_5\\
E\xi&\longmapsto 2\nu_5 .
\end{aligned}
$$

Thus $a\nu_4+bE\xi$ becomes null after suspension exactly when $a+2b\equiv0\pmod{24}$. In particular, the attaching maps $2\nu_4$ and $E\xi$ have the same suspension even though their Hopf invariants are two and zero, respectively.

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf) — §1.1 through Theorem 1.1.8 for stability and finiteness.
- [Koschorke · Minimum numbers and Wecken theorems in topological coincidence theory I (2011)](https://arxiv.org/pdf/1305.1664) — §6, (6.1)–(6.2), with $n$ there equal to $n+1$ here.
- [Hopkins, notes by Mathew · Spectra and stable homotopy theory (2012)](https://ncatlab.org/nlab/files/HopkinsMathewStableHomotopyTheory.pdf) — Lecture 1, Theorem 1.1 and §3, and Lecture 2, §§4–5 for the attaching map and the calculation of $(a+b)^2$.
- [Gray · Periodicity, compositions and EHP sequences (2014)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/gray4.pdf) — Proposition 1.3 for the Hopf invariant of the Whitehead square.
- [Andrade Claudio and Spreafico · Homotopy type of gauge groups of quaternionic line bundles over spheres (2009)](https://www.dmf.unisalento.it/~spreafico/TopApp.pdf) — Table 1 and the proof of Proposition 1, p. 645, for the integral formula for $w_4$.
