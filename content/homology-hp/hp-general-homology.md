---
title: E_*(HP∞) · Dual basis and diagonal
kind: Homology
browse: homology
objects:
  - hp
  - e-hp
  - ko-periodic
aliases:
  - E_*(HP∞)
  - E_*HP^infty
  - homology of HP infinity
  - homology of HP^n
  - homology of BSp(1)
  - quaternionic projective homology
  - $E_*(\mathbb{HP}^\infty)$ · Dual basis and diagonal
  - KO homology of quaternionic projective space
  - KO_*(HP^m)
  - KO homology of BSp(1)
  - $\mathrm{KO}_*(\mathbb{HP}^m)$ · The quaternionic cells
related:
  - hp-general-cohomology
  - cp-hp-quaternionification
  - bsp-general-homology
  - bsu-finite-rank-homology
  - ku-ko-coefficients
family:
  space: hp
  theory: general
  variance: Homology
  degrees: all
  primes: all
names:
  - E_*(HP^∞)
  - Quaternionic projective space homology diagonal
  - name: KO-homology of quaternionic projective space
    heading: $\mathrm{KO}$-modules
  - name: KO_*(HP^m)
    heading: $\mathrm{KO}$-modules
  - name: MSp homology generators from HP infinity
    heading: Example. Generators of $E_*(\mathrm{MSp})$
index:
  - term: coproduct
    principal: true
  - divided power coalgebra
  - Kronecker pairing
  - quaternionic line bundle
  - cell attachment
  - module splitting
  - Bott periodicity
---

# The dual basis

## Result

Let $E$ be a homotopy commutative ring spectrum with $E_*=\pi_*E$ and $E_*(X)=\pi_*(E\otimes\Sigma^\infty_+X)$. A quaternionic orientation of $E$ is a class $q_E\in\widetilde E^4(\mathbb{HP}^\infty)$ whose restriction to $\mathbb{HP}^1\simeq S^4$ is the suspended unit. We choose the sign so that in integral cohomology the suspended unit is $q=-c_2(\mathcal H)$, where we regard the tautological quaternionic line $\mathcal H$ as a complex two-plane. If $E$ is complex-oriented we can take $q_E=-c_2^E(\mathcal H)$.

For any quaternionic orientation $q_E$ and $m\geq 0$ we have
$$
\begin{aligned}
E_*(\mathbb{HP}^m)&=E_*\{\gamma_0,\ldots,\gamma_m\},\\
E_*(\mathbb{HP}^\infty)&=E_*\{\gamma_0,\gamma_1,\ldots\},\\
\langle q_E^r,\gamma_i\rangle&=\delta_{ri},\qquad |\gamma_i|=4i.
\end{aligned}
$$ {.primary}

Each inclusion sends $\gamma_i$ to the class of the same name. Since the module at infinity is a direct sum, pairing a [power series in cohomology](#reference/cohomology-hp?at=hp-general-cohomology) with any homology class gives a finite linear combination of its coefficients. In reduced homology we omit $\gamma_0$, the class of a point.

## Details

### Explanation {.explanation}

For $i\geq 1$ restriction from $\mathbb{HP}^i$ to $\mathbb{HP}^{i-1}$ in cohomology drops the last power $q_E^i$. Thus the long exact sequence of the pair breaks up into short exact sequences of free modules, which remain exact on dualizing over the coefficient ring.

The Kronecker pairing compares the homology sequence of the pair with this dual sequence. Since the pairing is perfect for a point and for each quotient $\mathbb{HP}^i/\mathbb{HP}^{i-1}\simeq S^{4i}$, it is perfect for every $\mathbb{HP}^i$ by induction. The inclusions in homology are therefore dual to the truncations in cohomology. Taking their colimit gives the direct sum for $\mathbb{HP}^\infty$.

### Ordinary homology {.paragraph}

For a commutative ring $R$ the only nonzero groups are $H_{4i}\cong R$ for $0\leq i\leq m$ on $\mathbb{HP}^m$ and for all $i\geq 0$ on $\mathbb{HP}^\infty$. If we orient $\mathbb{HP}^i$ so that $\langle q^i,[\mathbb{HP}^i]\rangle=1$ over $\mathbb Z$, then $\gamma_i$ is the image of its fundamental class.

### Diagonal and cap product {.paragraph}

For either space $X$ the diagonal $\Delta\colon X\to X\times X$ makes $E_*(X)$ a divided power coalgebra. Using the external product to identify $E_*(X\times X)$ with $E_*(X)\otimes_{E_*} E_*(X)$, we have
$$
\begin{aligned}
\Delta_*(\gamma_i)&=\sum_{a+b=i}\gamma_a\otimes\gamma_b,\\
q_E^r\frown\gamma_i&=\gamma_{i-r}\qquad(r\geq 0),
\end{aligned}
$$ {.computation}
where $\gamma_k=0$ for $k<0$. The reduced diagonal omits the terms with $a=0$ or $b=0$.

### Explanation {.explanation}

The external product is an isomorphism by the Künneth theorem since $E_*(X)$ is free. To find the coefficient of $\gamma_a\otimes\gamma_b$ in $\Delta_*(\gamma_i)$ we pair with $q_E^a\otimes q_E^b$. Pulling back along the diagonal gives $\langle q_E^{a+b},\gamma_i\rangle$, which is $1$ if $a+b=i$ and $0$ otherwise. Similarly the coefficient of $\gamma_b$ in $q_E^r\frown\gamma_i$ is $\langle q_E^{r+b},\gamma_i\rangle$.

### $\mathrm{KO}$-modules {.paragraph}

Real $K$-theory admits a quaternionic orientation $q_{\mathrm{KO}}$. For any $\mathrm{KO}$-module $M$ the corresponding dual basis gives a splitting
$$
M\otimes\Sigma^\infty_+\mathbb{HP}^m
\simeq\bigoplus_{i=0}^m\Sigma^{4i}M
$$
of $\mathrm{KO}$-modules, valid also for $m=\infty$.

### Explanation {.explanation}

To extend the suspended unit on $\mathbb{HP}^1$ to $\mathbb{HP}^\infty$ we need only extend it over one $4j$-cell at a time, starting with $j=2$. At each stage the obstruction lies in $\widetilde{\mathrm{KO}}^4(S^{4j-1})=\pi_{4j-5}\mathrm{KO}$, which vanishes by Bott periodicity since $4j-5$ is $3$ or $7$ modulo $8$.

With $q_{\mathrm{KO}}$ chosen, each $\gamma_i$ represents a $\mathrm{KO}$-linear map $\Sigma^{4i}\mathrm{KO}\to\mathrm{KO}\otimes\Sigma^\infty_+\mathbb{HP}^m$. Since the $\gamma_i$ form a basis on homotopy groups, the resulting map from the direct sum is an equivalence. Tensoring this equivalence over $\mathrm{KO}$ with $M$ gives the splitting.

### Example. Generators of $E_*(\mathrm{MSp})$

Suppose $E$ is complex-oriented and $q_E=-c_2^E(\mathcal H)$. Let $s$ be a based map homotopic to the zero section of $\mathcal H$ in its Thom space $\mathrm{MSp}(1)$. Its composite with the structure map
$$
\Sigma^\infty\mathbb{HP}^\infty\xrightarrow[\simeq]{\ s\ }\Sigma^\infty\mathrm{MSp}(1)
\xrightarrow{\ \iota\ }\Sigma^4\mathrm{MSp}
$$
sends $\gamma_{i+1}$ to the fourfold suspension of a polynomial generator $Q_i\in E_{4i}(\mathrm{MSp})$ for $i\geq 1$. The product in $E_*(\mathrm{MSp})=E_*[Q_1,Q_2,\ldots]$ comes from Whitney sum of quaternionic bundles.

### Explanation {.explanation}

Since the unit sphere bundle of $\mathcal H$ is contractible, the zero section and hence $s$ are homotopy equivalences. Pulling back the complex Thom class $U$ along $s$ gives the Euler class, so $s^*(Uq_E^r)=c_2^E(\mathcal H)q_E^r=-q_E^{r+1}$. Thus the Thom isomorphism sends $s_*\gamma_{i+1}$ to $-\gamma_i$. Stabilization sends $\gamma_i$ to the [polynomial generator](#reference/homology-bsp?at=bsp-general-homology) $a_i$ of $E_*(B\mathrm{Sp})$.

## Sources

- [Baker · Some chromatic phenomena in the homotopy of MSp (1992)](https://ncatlab.org/nlab/files/BakerMSp.pdf#page=2) — (1.3) and Theorem 1.5, p. 2 of the author’s version, for the complex-oriented basis at infinity and the Thom generators.
- [Connell · Characteristic classes (1970)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-14/issue-3/Characteristic-classes/10.1215/ijm/1256053086.pdf#page=7) — Theorems 4.1 and 4.6, pp. 502–506. The homology statements for a quaternionic orientation follow by dualizing these power bases and their products.
- [Behrens, Mahowald, and Quigley · The 2-primary Hurewicz image of tmf (2023)](https://arxiv.org/pdf/2011.08956#page=2) — §1, coefficient table on p. 2 of the preprint, for $\pi_*\mathrm{KO}$. The module splitting follows from the vanishing in degrees $3$ and $7$ modulo $8$ and the dual basis.
