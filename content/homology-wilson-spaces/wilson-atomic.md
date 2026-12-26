---
kind: Homology
objects:
  - wilson-spaces
  - bp-truncated
related:
  - bp-truncated-coefficients
  - wilson-bottom
  - bu-cover-mod-p
  - wilson-mu
  - bu-six-homology
names:
  - W_{h,2k}
  - BP homology of Wilson spaces below the upper bound
  - atomic Wilson spaces
  - BP<n> Wilson space homology
  - Chatham Hahn Yuan Wilson spaces
  - name: Poincare series of a Wilson space
    heading: Ranks without a chosen multiplication
  - name: homology ranks of Wilson spaces
    heading: Ranks without a chosen multiplication
aliases:
  - The spaces $W_{h,2k}$ of $\mathrm{BP}\langle h\rangle$
  - Additive homology of a $p$-local Wilson space
title: The Wilson range for $\mathrm{BP}\langle h\rangle$
---

# The Wilson range for $\mathrm{BP}\langle h\rangle$

## Result

At a prime $p$, write $W_{h,2k}=\Omega^\infty\Sigma^{2k}\mathrm{BP}\langle h\rangle$ and $\nu(h)=1+p+\cdots+p^h$ for $h\ge0$. For a $p$-local, complex-oriented, homotopy commutative ring spectrum $E$, the Pontryagin algebra under infinite loop addition is
$$
\begin{aligned}
E_*(W_{h,2k})&\cong E_*[z_R\mid R\in\mathbb Z_{\ge0}^h]
                   &&(1\le k<\nu(h)),\\
|z_R|&=2k+2\sum_{i=1}^h r_i(p^i-1)
                   &&(R=(r_1,\ldots,r_h)).
\end{aligned}
$$ {.primary}

Thus $z_R$ has the degree of $v_1^{r_1}\cdots v_h^{r_h}$ shifted up by $2k$, with $1$ corresponding to the [bottom class](#reference/homology-wilson-spaces?at=wilson-bottom). For $\Omega^\infty\Sigma^{2k}\mathrm{BP}$ the same formula holds for every $k>0$ if we allow all monomials in $v_1,v_2,\ldots$.

## Details

### At $k=\nu(h)$ {.paragraph}

Ordinary $\mathbb Z_{(p)}$-cohomology is still polynomial on generators in the displayed degrees. Its graded dual, ordinary homology, is free and concentrated in even degrees, but the Pontryagin algebra is no longer polynomial. The monomials in the $z_R$ still give the degrees of an $E_*$-basis of $E_*(W_{h,2k})$. The [Hopf ring quotient](#reference/homology-wilson-spaces?at=wilson-hopf-ring) determines the products.

Chatham, Hahn, and Yuan write $W_h$ for $W_{h,2\nu(h)}$. In their notation $W_0$ is $\mathbb{CP}^\infty_{(p)}$, whereas in the [calculation for $\mathrm{MU}$](#reference/homology-wilson-spaces?at=wilson-mu) we used $W_0$ for $\Omega^\infty\mathrm{MU}$.

### Ranks without a chosen multiplication {.paragraph}

More generally, a Wilson space $W$ in the sense of Chatham, Hahn, and Yuan is a simply connected $p$-local space whose homotopy and ordinary $\mathbb Z_{(p)}$-homology are degreewise finite free and concentrated in even degrees. If $r_i$ is the rank of $\pi_{2i}W$ and $a_m$ the rank of $H_{2m}(W;\mathbb Z_{(p)})$, then
$$
\sum_{m\ge0}a_m t^{2m}=\prod_{i\ge1}(1-t^{2i})^{-r_i}.
$$
For any even $p$-local ring spectrum $A$, the free $A_*$-module $A_*(W)$ admits a basis with $a_m$ elements of degree $2m$ for each $m\ge0$.

### Explanation {.explanation}

Wilson constructed a section of $\Omega^\infty\Sigma^{2k}\mathrm{BP}\to W_{h,2k}$ for $1\le k\le\nu(h)$. For $k<\nu(h)$ the section can be chosen to be an $H$-map, so that the splitting also respects Pontryagin products.

To count the generators in ordinary cohomology we can work rationally, where the factors in the Eilenberg–Mac Lane decomposition correspond to the monomials in $\pi_*\mathrm{BP}\langle h\rangle=\mathbb Z_{(p)}[v_1,\ldots,v_h]$. Below the endpoint, ordinary homology is also polynomial, so we get the same degrees for its generators. We can lift these generators to $\mathrm{MU}_{(p)}$-homology and extend scalars to $E_*$. At the endpoint we can still do this with a homogeneous module basis.

A general $W$ splits as a space into factors $W_{h,2k}$ in the Wilson range. Homotopy ranks add and homology series multiply, with only finitely many factors contributing in any fixed degree. This gives the displayed series. The even cells of $W$ split off after smashing with $A$, since each attaching map of free $A$-modules lies in an odd homotopy group.

### Example. The splitting of $BU$ at $p=2$

The $2$-local spaces $W_{1,2}$, $W_{1,4}$, and $W_{1,6}$ are $BU$, $BSU$, and $BU\langle6\rangle$, respectively. To see why the splitting $BU\simeq\mathbb{CP}^\infty\times BSU$ cannot preserve addition, compare the Pontryagin products on $BU$ and $\mathbb{CP}^\infty\simeq W_{0,2}$. Under Whitney sum the homology of $BU$ is polynomial, whereas tensor product of lines gives a divided power algebra on $\mathbb{CP}^\infty$. Indeed, if $\beta_i$ is dual to the $i$th power of the first Chern class, then
$$
\beta_i*\beta_j=\binom{i+j}{i}\beta_{i+j}
\quad\text{in }H_*(\mathbb{CP}^\infty;\mathbb Z_{(2)}).
$$
In particular $\beta_1*\beta_1$ vanishes modulo $2$.

## Sources

- [Wilson · The Ω-spectrum for Brown–Peterson cohomology, Part I (1973)](https://math.jhu.edu/~wsw/papers2/math/02-spectrum-part1-1973.pdf#page=8) — Theorem 3.3 and Remark 2 following Corollary 3.4.
- [Wilson · The Ω-spectrum for Brown–Peterson cohomology, Part II (1975)](https://math.jhu.edu/~wsw/papers2/math/06-spectrum-part2-1975.pdf#page=16) — Corollary 5.1, the note on p. 117, and Theorem 5.4.
- [Ravenel, Wilson, and Yagita · Brown–Peterson cohomology from Morava K-theory (1998)](https://math.jhu.edu/~wsw/papers2/math/33-bp-from-kn-R9WYag1-1998.pdf#page=36) — §8.1, especially Theorem 8.1.1.
- [Chatham, Hahn, and Yuan · Wilson spaces, Snaith constructions, and elliptic orientations (2024)](https://arxiv.org/pdf/1910.04616v2#page=7) — Definition 2.1 through Theorem 2.5, Example 2.7, Remark 2.11, and Convention 2.12. The rank formula follows from the splitting.
- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://math.jhu.edu/~wsw/papers2/math/13-hopfring-R4W-1977.pdf#page=15) — Theorem 3.4 and Remark 3.5 for divided powers, and Corollary 4.7 for change of coefficients.
