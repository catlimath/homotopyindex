---
kind: Coefficients
objects:
  - tmf1-3-compactified
  - tmf1-3-periodic
  - tmf1-3-connective
  - tmf-periodic
  - kn
  - ku-connective
aliases:
  - The coefficient ring of $\mathrm{tmf}_1(3)$ over $\mathbb Z[1/3]$ in the Weierstrass parameters $a_1,a_3$
  - \pi_*(\mathrm{tmf}_1(3))
  - pi_* tmf1(3)
  - homotopy groups of tmf1(3)
  - The coefficient ring of tmf1(3) over Z[1/3] in the Weierstrass parameters a1 a3
  - Tmf1(3) negative homotopy
  - TMF1(3) coefficients
  - periodic Gamma1(3) coefficient ring
  - TMF_1(3) discriminant localization
  - The connective coefficients of $\mathrm{tmf}_1(3)$
  - The coefficient rings of $\mathrm{tmf}_1(3)$, $\mathrm{Tmf}_1(3)$ and $\mathrm{TMF}_1(3)$
  - Connective, compactified and periodic coefficients at level Gamma_1(3)
  - The coefficient rings of $\mathrm{Tmf}_1(3)$ and $\mathrm{TMF}_1(3)$
  - The compactified and periodic coefficient rings at level Gamma_1(3)
  - Restriction $\mathrm{MF}_*[\Delta^{-1}][1/3]\to\pi_*\mathrm{TMF}_1(3)$
  - The restrictions of $c_4,c_6$, and $\Delta$ to $\Gamma_1(3)$ in the coordinates $a_1,a_3$
  - $K(1)$-local coefficients at $p=2$ for $\Gamma_1(3)$
  - The K(1)-local coefficients at level Gamma_1(3) and prime 2
  - K(1) local tmf1(3)
  - K1-local TMF1(3) coefficients
  - tmf1(3) invert a1 Hasse invariant
  - ordinary locus Gamma1(3)
  - The ramified cusp map $\mathrm{tmf}_1(3)_{(2)}\to\mathrm{ku}_{(2)}$
  - The ramified cusp map from tmf_1(3) to ku at $p=2$
  - tmf1(3) cusp map
  - tmf1(3) to ku
  - Gamma1(3) ramified cusp
  - ku quotient by a3
  - Lawson Naumann cusp
related:
  - tmf1-5-periodic-coefficients
  - tmf0-2-coefficients
names:
  - coefficients of TMF_1(3)
  - compactified Tmf_1(3) homotopy groups
  - connective level Gamma1(3) topological modular forms
  - Degree zero of periodic TMF_1(3) away from 3
  - Negative homotopy groups of compactified Tmf_1(3) away from 3
  - Compactified to periodic level Gamma1(3) modular forms on homotopy
  - c4 c6 and Delta in terms of a1 and a3
  - restriction of modular forms to Gamma1(3)
  - K(1)-local TMF_1(3) at 2
  - height one localization of level Gamma1(3) at 2
  - Ordinary locus coordinate for K(1)-local Tmf_1(3) at the prime 2
  - quotient of tmf_1(3) by a3 at 2
  - ramified cusp from tmf_1(3) to ku
  - Cofiber of multiplication by a3 on 2-local tmf_1(3)
index:
  - weighted projective stack
  - square-zero ideal
  - Čech cohomology
  - modular discriminant
  - restriction of modular forms
  - Weierstrass invariants
  - invariant differential
  - Hasse invariant
  - ordinary locus
  - p-adic completion
  - Bott element
alsoIn:
  - maps
arrows:
  - from: tmf1-3-connective
    to: ku-connective
    role: named
crossReferenceTitle: TMF with level $\Gamma_0(3)$ or $\Gamma_1(3)$ structure · A point of order three
title: A point of order three
---

# A point of order three

## Result

With the point of order three at $(0,0)$ and its tangent along $Y=0$, the Weierstrass equation takes the form $Y^2+a_1XY+a_3Y=X^3$. Over $R=\mathbb Z[1/3]$ the coefficients of this equation generate the ring of modular forms for $\Gamma_1(3)$, with a form of weight $k$ in degree $2k$. We have
$$
\begin{gathered}
\begin{aligned}
\pi_*\mathrm{tmf}_1(3)&=R[a_1,a_3],\\
\pi_*\mathrm{TMF}_1(3)&=R[a_1,a_3,\Delta^{-1}],
\end{aligned}\\[3pt]
|a_1|=2,\qquad |a_3|=6,\\
\Delta=a_3^3(a_1^3-27a_3).
\end{gathered}
$$ {.primary}
On the smooth locus both factors $a_3$ and $a_1^3-27a_3$ of the discriminant are invertible, so multiplication by $a_3$ gives the $6$-periodicity of $\mathrm{TMF}_1(3)$.

## Details

### The compactification {.paragraph}

In $\pi_*\mathrm{Tmf}_1(3)$ we have the same polynomial ring $R[a_1,a_3]$ in nonnegative degrees. The negative groups form a square-zero ideal with $R$-basis
$$
\left\{\frac{1}{a_1^i a_3^j}\ \middle|\ i,j\ge 1\right\},
\qquad \text{degree }-2i-6j-1.
$$
The first of these classes, $1/(a_1a_3)$, lies in stem $-9$. To multiply by a monomial, cancel common factors and discard the term if either $a_1$ or $a_3$ disappears from the denominator.

### Explanation {.explanation}

Since a point of order three is a flex, its tangent $Y=0$ meets the curve three times at the origin. This is why the right hand side of the equation is just $X^3$.

The compactified moduli stack is the weighted projective line $\mathbb P_R(1,3)$ with Hodge bundle $\mathcal O(1)$. In the Čech calculation on the two coordinate charts, the sections defined on both charts are the polynomials in $a_1,a_3$. A Laurent monomial on the overlap contributes to $H^1$ precisely when it extends to neither chart, i.e. when both exponents are negative.

In the descent spectral sequence $H^s(\mathcal O(k))$ contributes to stem $2k-s$. There are only two filtrations, so the spectral sequence collapses and any two classes in filtration one have zero product. Passing to the connective cover leaves just the polynomials, while removing the cusps inverts $\Delta$ and kills $H^1$.

### Example. Reading any periodic stem

Since $a_3$ is invertible we can write $a_1^3=t a_3$ with $t$ of degree zero. Then $\Delta=a_3^4(t-27)$, so for $j\in\mathbb Z$ and $0\le i<3$ we have
$$
\begin{aligned}
\pi_0\mathrm{TMF}_1(3)&=R[t,(t-27)^{-1}],\\
\pi_{6j+2i}\mathrm{TMF}_1(3)&=a_3^j a_1^i\,\pi_0\mathrm{TMF}_1(3).
\end{aligned}
$$
Indeed, replacing each factor of $a_1^3$ by $t a_3$ leaves at most two factors of $a_1$. For instance, $\pi_4$ is free on $a_1^2$ over $\pi_0$.

### The orientation at $p=2$ {.paragraph}

For the $2$-typification of the formal group in the coordinate $-X/Y$, the orientation map on coefficients restricts to an isomorphism on the polynomial subring generated by the first two Hazewinkel generators.
$$
\begin{aligned}
\mathbb Z_{(2)}[v_1,v_2]&\xrightarrow{\ \cong\ }\pi_*\mathrm{tmf}_1(3)_{(2)},\\
v_1&\longmapsto a_1,\\
v_2&\longmapsto a_3.
\end{aligned}
$$
At the cusp $a_3=0$ the map to $\mathrm{ku}_{(2)}$ sends $a_1$ to the Bott class and $a_3$ to zero. Thus on coefficients it is the quotient by $a_3$, and since $a_3$ is a nonzerodivisor we have a cofiber sequence of $\mathrm{tmf}_1(3)_{(2)}$-modules
$$
\Sigma^6\mathrm{tmf}_1(3)_{(2)}
 \xrightarrow{a_3}\mathrm{tmf}_1(3)_{(2)}
 \longrightarrow \mathrm{ku}_{(2)}.
$$

### Example. The complex $DA(1)$

By a theorem of Hopkins and Mahowald, $\mathrm{tmf}_{(2)}\otimes DA(1)\simeq\mathrm{tmf}_1(3)_{(2)}$ as $\mathrm{tmf}_{(2)}$-modules. In degree $6$, for instance, the two monomials of weight three, $a_1^3$ and $a_3$, give a $\mathbb Z_{(2)}$-basis of $\pi_6(\mathrm{tmf}_{(2)}\otimes DA(1))$.

### The ordinary locus at $p=2$ {.paragraph}

After inverting $a_1$, put $b=a_3/a_1^3$. Then $\Delta=a_1^{12}b^3(1-27b)$. The two cusps $b=0$ and $b=1/27$ remain on this chart until we invert $\Delta$. Thus
$$
\begin{aligned}
\pi_0L_{K(1)}\mathrm{tmf}_1(3)
 &\cong \pi_0L_{K(1)}\mathrm{Tmf}_1(3)\\
 &\cong \mathbb Z_2[b]^\wedge_2,\\
\pi_0L_{K(1)}\mathrm{TMF}_1(3)
 &\cong \mathbb Z_2[b,b^{-1},(1-27b)^{-1}]^\wedge_2.
\end{aligned}
$$
Each graded coefficient ring is obtained by adjoining $a_1^{\pm1}$ in degrees $\pm2$. Completion is $2$-adic, so a series $\sum_{i\ge0}c_i b^i$ belongs to $\mathbb Z_2[b]^\wedge_2$ precisely when $c_i\in\mathbb Z_2$ and $c_i\to0$.

### Explanation {.explanation}

Here $K(1)$-localization inverts $v_1=a_1$ and then takes the $2$-adic completion. Every class in the negative ideal of $\pi_*\mathrm{Tmf}_1(3)$ is killed by a power of $a_1$, so the first two theories agree after this inversion. The resulting rings are $2$-torsion-free, and ordinary completion in each degree computes the homotopy groups.

## Sources

- [Mahowald and Rezk · Topological modular forms of level 3 (2009)](https://archive.intlpress.com/site/pub/files/_fulltext/journals/pamq/2009/0005/0002/PAMQ-2009-0005-0002-a009.pdf#page=6) — Propositions 3.1–3.2 and Corollary 3.3. The stem formula follows by reducing powers of $a_1$.
- [Hill and Meier · The $C_2$-spectrum $\mathrm{Tmf}_1(3)$ and its invertible modules (2017)](https://arxiv.org/pdf/1507.08115#page=24) — Proposition 4.5 and the calculation following it, Corollary 4.17 and its proof, and Lemmas 4.21–4.22 for localization.
- [Lawson and Naumann · Strictly commutative realizations of diagrams over the Steenrod algebra and topological modular forms at the prime 2 (2014)](https://arxiv.org/pdf/1203.1696#page=28) — Theorem 1.2 and the end of §5, with $A=a_1$ and $B=a_3$. See Propositions 2.1–2.2 and (3.3), (3.11) for the ordinary chart and its $2$-adic completion.
- [Mathew · The homology of $\mathrm{tmf}$ (2016)](https://arxiv.org/pdf/1305.6100#page=16) — Corollary 4.8 and Theorem 4.10 in the linked version.
- [Barthel and Stapleton · Centralizers in good groups are good (2016)](https://msp.org/agt/2016/16-3/agt-v16-n3-p09-s.pdf#page=7) — Proposition 3.7 for the localization formula. The smooth case follows by inverting the displayed discriminant before completion.
