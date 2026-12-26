---
kind: Homotopy groups
objects:
  - tmf-periodic
  - tmf0-5-periodic
arrows:
  - from: tmf-periodic
    to: tmf0-5-periodic
    role: named
aliases:
  - TMF to TMF0(5) quotient isogeny
  - Gamma0(5) restriction of c4 c6 Delta
  - Q(5) coface maps
  - forgetful and quotient maps in level 5
  - The forgetful and quotient-isogeny maps $\mathrm{TMF}[1/30]\to\mathrm{TMF}_0(5)[1/6]$
related:
  - tmf-delta-image
  - tmf0-5-invert-two
  - tmf0-5-fricke
names:
  - forgetful and quotient maps on level five modular forms away from 30
  - pullback along the 5-isogeny on TMF after inverting 30
index:
  - Weierstrass invariants
  - modular discriminant
  - isogeny
crossReferenceTitle: TMF with level $\Gamma_1(5)$ or $\Gamma_0(5)$ structure · Restriction from a cyclic subgroup of order five
title: Restriction from a cyclic subgroup of order five
---

# Restriction from a cyclic subgroup of order five

## Result

The group $C_4=(\mathbb Z/5)^\times$ permutes the four generators of a cyclic subgroup of order five. In the [Tate normal form](#reference/tmf-level-five?at=tmf1-5-periodic-coefficients) we take the generator $\sigma$ of Behrens and Ormsby, $(x,y)\mapsto(y,-x)$. Its inverse is pullback by $P\mapsto 2P$ with the differential fixed. Restriction from $\Gamma_0(5)$ to $\Gamma_1(5)$
$$
\mathrm{TMF}_0(5)\simeq\mathrm{TMF}_1(5)^{hC_4}
 \xrightarrow{\ \mathrm{res}\ }\mathrm{TMF}_1(5)
$$
kills exactly the [torsion in homotopy](#reference/tmf-level-five?at=tmf0-5-invert-two). Its image is a proper subring of the invariant forms. For instance, the invariant $xy(x^2-y^2)$ does not lift, although its double does.

## Details

### Invariant forms {.paragraph}

Following Behrens and Ormsby, write
$$
\begin{aligned}
b_2&=x^2+y^2,& |b_2|&=4,\\
b_4&=xy(x^2-y^2),& |b_4|&=8,\\
\delta&=x^2y^2,&|\delta|&=8.
\end{aligned}
$$
Here $b_2$ and $b_4$ denote level-five forms, distinct from the usual Weierstrass invariants. After inverting $\Delta$, the three forms generate the invariant ring over $\mathbb Z[1/5]$, with
$$
b_4^2=\delta b_2^2-4\delta^2,\qquad
\Delta=\delta^2(b_4-11\delta).
$$
Since $\delta$ divides $\Delta$, it is a unit. We can therefore use $\tilde j=b_4/\delta$ as a coordinate in degree zero and write
$$
S=\mathbb Z[1/5][\tilde j,(\tilde j-11)^{-1}].
$$
Then $\Delta=\delta^3(\tilde j-11)$ and $b_2^2=(\tilde j^2+4)\delta$. Reducing powers of $b_2$ gives $\delta^k S$ in degree $8k$ and $b_2\delta^k S$ in degree $8k+4$, with no invariants in other degrees.

### Image of restriction {.paragraph}

Write $I_n$ for the image of $\pi_n\mathrm{TMF}_0(5)$ under restriction. For $k\in\mathbb Z$ we have
$$
\begin{aligned}
 I_{8k}&=\delta^k
 \begin{cases}
 S& k\equiv0\pmod4,\\
 (4,\tilde j-2)S& k\text{ odd},\\
 (2,\tilde j)S& k\equiv2\pmod4,
 \end{cases}\\
 I_{8k+4}&=2b_2\delta^k S .
\end{aligned}
$$ {.primary}
In particular $\delta^4$ and its inverse lift, giving a periodicity unit in degree $32$. After inverting $2$, restriction is an isomorphism onto the invariants.

### Explanation {.explanation}

In the homotopy fixed point spectral sequence computed by Behrens and Ormsby, every element of $S$ survives, as do $\delta^{\pm4}$. To see why only even multiples of $b_2\delta^k$ lift, recall that $d_3b_2=\eta^3$ and no nonzero element of $S/2S$ annihilates $\eta^3$. Conversely, $2b_2\delta^k$ lifts by taking the transfer of $x^2\delta^k$.

For the powers of $\delta$ the differentials are
$$
\begin{aligned}
d_5(\delta)&=\delta^{-1}\nu\xi^2,\\
d_7(\delta^2)&=\delta^{-1}\gamma\xi^3,\\
d_7(2\delta)=d_7(b_4)&=\delta^{-2}\gamma\xi^3.
\end{aligned}
$$
Each target has annihilator $(2,\tilde j)$ in $S$, with $\nu,\gamma,\xi$ as in the [calculation by stem](#reference/tmf-level-five?at=tmf0-5-invert-two). This gives the ideal for $\delta^2$ directly. For $\delta$, the $d_5$-cycles are $2a\delta+cb_4$ with $a,c\in S$, since $b_4=\tilde j\delta$. They survive $d_7$ precisely when $a+c\in(2,\tilde j)$. Thus the surviving coefficients $2a+\tilde j c=2(a+c)+(\tilde j-2)c$ form the ideal $(4,\tilde j-2)$.

The same test applies to $\delta^3$. In the product rule for $(2a\delta+cb_4)\delta^2$ the term involving $d_7(\delta^2)$ vanishes, and $\delta^2$ is still a unit on the $E_7$-page. There are no further differentials out of filtration zero.

### Example. Forgetting the subgroup and quotienting by it

Although neither $b_4$ nor $2\delta$ lifts, their difference $b_4-2\delta$ does. Adding $4\delta$ gives another liftable form, $b_4+2\delta$, which occurs in $Q(5)$. For a subgroup $H\subset E$ of order five, the forgetful map $f$ and the quotient map $q$ give the following substitutions on modular forms. The differential on $E/H$ pulls back to the given one on $E$.
$$
\begin{aligned}
f^*c_4&=b_2^2-12b_4+12\delta,\\
q^*c_4&=b_2^2+228b_4+492\delta,\\
f^*c_6&=-b_2^3+18b_2b_4-72b_2\delta,\\
q^*c_6&=-b_2^3+522b_2b_4+10008b_2\delta.
\end{aligned}
$$
A two-variable modular form representing a cooperation is evaluated by applying $f^*$ in the first variable and $q^*$ in the second. In particular, $q^*c_4-f^*c_4=240(b_4+2\delta)$.

## Sources

- [Behrens and Ormsby · On the homotopy of $Q(3)$ and $Q(5)$ at the prime 2 (2016)](https://msp.org/agt/2016/16-5/agt-v16-n5-p01-s.pdf#page=16) — Lemmas 2.1.1 and 2.1.5, the global presentation at the end of §2.1, Propositions 2.3.1, 2.3.5–6, and 2.3.8–9, Theorem 2.3.12, and Remark 2.3.13. The ideals above are deduced from these differentials. The formulas on $c_4$ and $c_6$ are in §3.4, p. 2507.
- [Behrens, Ormsby, Stapleton, and Stojanoska · On the ring of cooperations for 2-primary connective topological modular forms (2019)](https://arxiv.org/pdf/1501.01050#page=56) — §7, pp. 56–57 of the linked version, for the two substitutions before Theorem 7.1.
