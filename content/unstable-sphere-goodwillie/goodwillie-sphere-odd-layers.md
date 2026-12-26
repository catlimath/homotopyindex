---
title: 'Mod-p homology of the Goodwillie layers on odd spheres'
display: '$H_*(L_j(S^{2m+1});\mathbb F_p)$'
kind: Homology
objects: [sphere, en, kn]
aliases:
  - 'Arone Mahowald Goodwillie tower of the identity'
  - 'Goodwillie layers of odd spheres'
  - 'Arone Mahowald theorem'
  - 'completely unadmissible basis for Goodwillie layers'
  - 'Arone Dwyer Steinberg summand of the Goodwillie layer'
related: [goodwillie-odd-stages, goodwillie-odd-periodic, v1-odd-spheres-odd, qsn-mod2-homology]
names:
  - basis for the Goodwillie layers of an odd sphere
  - mod p homology of the layers of the identity tower on odd spheres
  - name: mod p Poincaré series of Goodwillie layers of odd spheres
    heading: Poincaré series and bottom degree
  - name: p-complete building model for Goodwillie layers of odd spheres
    heading: A spectrum model after $p$-completion
index:
  - term: completely unadmissible sequences
    principal: true
  - Poincaré series
  - Tits building
  - symmetric power filtration
---

# Mod-$p$ homology of the layers

## Result

Let $X=S^d_{(p)}$ with $d=2m+1$, and write $L_{p^k}$ for the [layer spectrum](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-stages). The first layer $L_1=\Sigma^\infty X$ has one mod-$p$ homology generator $u$ in degree $d$. For $k\ge1$, a basis for $H_*(L_{p^k};\mathbb F_p)$ is indexed by completely unadmissible Dyer–Lashof words of length $k$, with degrees shifted down by $k$.

## Details

### At $p=2$ {.paragraph}

The basis elements and their degrees are
$$Q^{i_1}\cdots Q^{i_k}u,\qquad |Q^{i_1}\cdots Q^{i_k}u|=d+\sum_r i_r-k,$$ {.primary}
where $i_k\ge d$ and $i_r>2i_{r+1}$ for $1\le r<k$.

### Example. $S^3$ at $p=2$

The bottom classes of $L_2$ and $L_4$ are $Q^3u$ in degree $5$ and $Q^7Q^3u$ in degree $11$, respectively. The former is the mod-$2$ Hurewicz image of $\partial\nu$ in the [second stage calculation](#reference/unstable-sphere-goodwillie?at=goodwillie-odd-stages&heading=Example.+%24S%5E3%24+at+%24p%3D2%24).

### At odd primes {.paragraph}

With $\epsilon_r\in\{0,1\}$, the basis elements are
$$\begin{gathered}
\beta^{\epsilon_1}Q^{i_1}\cdots\beta^{\epsilon_k}Q^{i_k}u,\\
i_k\ge m+1,\qquad i_r>p\,i_{r+1}-\epsilon_{r+1}\quad(1\le r<k).
\end{gathered}$$ {.computation}
The degree is $d+2(p-1)\sum_r i_r-\sum_r\epsilon_r-k$. Here $Q$ has upper indices and $\beta$ denotes the homology Bockstein. The bound $i_k\ge m+1$ applies also when $\epsilon_k=1$.

### Poincaré series and bottom degree

For $S^d$ with $d$ odd, the lowest nonzero group is one-dimensional in degree $b=p^k(d+1)-2k-1$. The Poincaré series of $H_*(L_{p^k};\mathbb F_p)$ is
$$\begin{cases}
t^b\displaystyle\prod_{r=1}^k\frac{1}{1-t^{2^r-1}}&p=2,\\[6pt]
t^b\displaystyle\prod_{r=1}^k\frac{1+t^{2p^{r-1}-1}}{1-t^{2(p^r-1)}}&p>2.
\end{cases}$$

### Counting the words {.explanation}

Write each index as its minimum allowed by the next index plus a nonnegative integer. Increasing this integer by one at position $r$ adds $1+p+\cdots+p^{r-1}$ to the sum of the indices. At odd primes the bottom word has all $\epsilon_r=1$. Changing $\epsilon_r$ to $0$ increases the degree by $2p^{r-1}-1$.

### A spectrum model after $p$-completion

For $k\ge1$ put $j=p^k$. Let $T_k$ be the nerve of the poset of proper nonzero subspaces of $\mathbb F_p^k$, $T_k^\diamond$ its unreduced suspension based at a cone point, and $G=\mathbb F_p^k\rtimes\mathrm{GL}_k(\mathbb F_p)$. The group $G$ acts on the sphere factors by permuting the $j$ points of $\mathbb F_p^k$, and on the building through the linear group. After $p$-completion there is an equivalence
$$\Sigma^{2k-1}L_j\simeq \bigl(\Sigma^\infty((S^d)^{\wedge j}\wedge T_k^\diamond)\bigr)_{hG}.$$
For the circle, Arone–Dwyer also identify the completed $\Sigma^{2k-1}L_j$ with the completed quotient $\operatorname{SP}^{j}(\mathbb S)/\operatorname{SP}^{j-1}(\mathbb S)$ of the stable symmetric-power filtration of the sphere spectrum $\mathbb S$.

## Sources

- [Arone–Mahowald · The Goodwillie tower of the identity functor and the unstable periodic homotopy of spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/arone-mahowald.pdf) — Theorems 3.13 and 3.16 and Definition 3.15: vanishing and the basis with its shift; §4.1 and Theorem 4.1: periodic truncation. The printed odd-prime lower bound in Definition 3.15 is off by one; see the next citation.
- [Konovalov · Algebraic Goodwillie spectral sequence](https://arxiv.org/html/2303.06240v2) — The sphere identification before (1.6), Definition 8.2.21, and Proposition 8.2.22(2): the odd-prime bound in the desuspended convention is $2i_k>l$, with $l=d-1$.
- [Arone–Dwyer · Partition complexes, Tits buildings and symmetric products](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/arone-dwyer.pdf) — Theorems 1.8, 1.17 and 1.18: the building comparison and the symmetric-power quotient for the circle after $p$-completion.
- [Kupers · Arone–Dwyer, Thursday Seminar lecture 14](https://www.math.ias.edu/~lurie/ThursdayFall2017/Lecture14-aronedwyer.pdf) — Theorems 1.3 and 3.1 and Convention 0.3: the spectrum comparison at odd primes.
