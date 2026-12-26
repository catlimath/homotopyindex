---
aliases:
  - Which multiples of Delta^k lift to pi_{24k} tmf?
  - 24 Delta in tmf
  - Which multiples of $\Delta^k$ lift to $\pi_{24k}\mathrm{tmf}$?
  - The Tate curve and $q$-expansions of $c_4,c_6,\Delta$
  - The $q$-expansions of $c_4,c_6$, and $\Delta$ under the Tate curve map for $\mathrm{TMF}[1/6]$
  - The coefficient rings of $\mathrm{tmf}[1/6]$ and $\mathrm{Tmf}[1/6]$
  - The connective and compactified coefficient rings of tmf away from 6
  - tmf invert 6
  - tmf away from 2 and 3
  - Tmf negative homotopy
  - compactified topological modular forms coefficients
  - tmf c4 c6 polynomial ring
  - The ring of integral modular forms $\mathrm{MF}_*(\mathbb Z)$
  - integral modular forms
  - ring of modular forms
  - MF_*
  - target of the tmf edge map
  - target of the Witten genus
  - The coefficient ring of $\mathrm{TMF}[1/6]$
  - The coefficient ring of $\mathrm{TMF}[1/6]$ in $c_4,c_6$, and $\Delta^{\pm1}$
  - The supersingular locus for $L_{K(2)}\mathrm{TMF}$ at $p=37$
  - Supersingular $j$-invariants and automorphism groups for $L_{K(2)}\mathrm{TMF}$ at $p=37$
  - Which supersingular j-invariants occur in L_{K(2)} TMF at 37?
objects:
  - tmf-connective
  - tmf-periodic
  - ku-periodic
  - tmf-compactified
  - mstring
alsoIn:
  - maps
legacy: proposal
names:
  - edge homomorphism from tmf to modular forms
  - multiples of the discriminant in tmf homotopy
  - which powers of Delta lift to tmf
  - Tate elliptic curve
  - Tate curve map for TMF
  - q-expansion homomorphism in topological modular forms
  - q-expansions of c4 c6 and Delta
  - compactified Tmf coefficients away from 6
  - negative homotopy groups of Tmf[1/6]
  - π_* tmf[1/6]
  - Negative homotopy groups of compactified Tmf with 6 inverted
  - integral modular forms
  - MF_*
  - Eisenstein series and the discriminant over Z
  - integral relation between c4 c6 and Delta
  - ring of integral modular forms
  - discriminant-inverted topological modular forms with 6 inverted
  - periodic TMF coefficients away from 6
  - π_* TMF[1/6]
index:
  - modular discriminant
  - descent spectral sequence
  - integral modular forms
  - q-expansion
  - Tate K-theory
  - Eisenstein series
  - invariant differential
  - square-zero ideal
  - Čech cohomology
  - connective cover
  - Weierstrass invariants
kind: Coefficients
related:
  - witten-genus-integral-image
title: The homotopy groups $\mathrm{tmf}_*$ and $\mathrm{TMF}_*$
---

# The homotopy groups $\mathrm{tmf}_*$ and $\mathrm{TMF}_*$

## Result

As graded abelian groups,
$$
\begin{gathered}
\mathrm{tmf}_*\cong
\mathbb Z[c_4,\Delta]\{1,c_6\}\oplus T_2\oplus T_3,\\
|c_4|=8,\qquad |c_6|=12,\qquad |\Delta|=24.
\end{gathered}
$$ {.primary}

Here $T_2$ and $T_3$ are the [2-primary](#reference/topological-modular-forms?at=tmf-torsion-two) and [3-primary](#reference/topological-modular-forms?at=tmf-torsion-three) torsion subgroups. The monomials in the free summand index a basis by degree. They need not lift to $\mathrm{tmf}_*$ as written.

The edge map from $\mathrm{tmf}_*$ to the ring of integral modular forms $\mathbb Z[c_4,c_6,\Delta]/(c_4^3-c_6^2-1728\Delta)$ sends degree $2w$ to weight $w$ and vanishes in odd degrees. Its kernel consists of the torsion classes, and its image has $\mathbb Z$-basis

$$
\begin{gathered}
a_{ijk}\,c_4^i c_6^j\Delta^k,\qquad
i,k\ge 0,\quad j=0,1,\\[4pt]
a_{ijk}=
\begin{cases}
24/\gcd(24,k)&i=j=0,\\
1&i>0,\ j=0,\\
2&j=1.
\end{cases}
\end{gathered}
$$

Here $c_4^i c_6^j\Delta^k$ has degree $8i+12j+24k$. With normalized Eisenstein series, the Weierstrass convention gives $c_4=E_4$ and $c_6=-E_6$. Choosing a lift of each basis element gives the additive splitting above. For $\mathrm{TMF}_*$ we invert $\Delta$ in the target and allow $k\in\mathbb Z$ in the same formula.

## Details

### Periodicity {.paragraph}

The connective theory $\mathrm{tmf}$ is the connective cover of the compactified theory $\mathrm{Tmf}$. Inverting the lift of $\Delta^{24}$ in degree $576$ gives
$$
\mathrm{TMF}_*=\mathrm{tmf}_*[(\Delta^{24})^{-1}].
$$

At $p=2$ it suffices to invert the lift of $\Delta^8$, and at $p=3$ the lift of $\Delta^3$. After inverting $6$ the edge maps are isomorphisms, giving

$$
\begin{aligned}
\mathrm{tmf}_*[1/6]&=\mathbb Z[1/6][c_4,c_6],\\
\mathrm{TMF}_*[1/6]&=\mathbb Z[1/6][c_4,c_6,\Delta^{-1}].
\end{aligned}
$$

### The $q$-expansion map {.paragraph}

For a class $x$ with edge image $f$ of weight $w$, evaluation on the Tate curve gives

$$
\begin{aligned}
\mathrm{TMF}&\longrightarrow\mathrm{KU}((q)),\\
\mathrm{TMF}_{2w}&\longrightarrow\mathbb Z((q))u^w,\\
x&\longmapsto f(q)\,u^w,
\end{aligned}
$$

where $u$ is the Bott class of degree $2$. This map kills torsion. After inverting $6$ the formula applies to every homogeneous $f\in\mathbb Z[1/6][c_4,c_6,\Delta^{-1}]$. With $\sigma_r(n)=\sum_{d\mid n}d^r$ the expansions are

$$
\begin{aligned}
c_4(q)&=1+240\sum_{n\ge1}\sigma_3(n)q^n,\\
c_6(q)&=-1+504\sum_{n\ge1}\sigma_5(n)q^n,\\
\Delta(q)&=q\prod_{n\ge1}(1-q^n)^{24}.
\end{aligned}
$$

### Example. Weight twelve

The image of $\mathrm{tmf}_{24}$ has basis $c_4^3,24\Delta$, so the least positive multiple of $\Delta$ that lifts is $24\Delta$. In degree $32$, $c_4\Delta$ itself lifts.

The weight-twelve form $c_4^3-744\Delta$ lifts since $744=31\cdot24$. Its lift maps to $(1-24q+\cdots)u^{12}$, with first Fourier coefficient $3\cdot240-744=-24$.

### Example. Degree zero

Neither theory has torsion in degree zero. Allowing negative powers of $\Delta$ in the periodic theory gives precisely the polynomials in the $j$-invariant, so

$$
\mathrm{tmf}_0=\mathbb Z,\qquad
\mathrm{TMF}_0=\mathbb Z[j],\quad
j=c_4^3/\Delta.
$$

## Sources

- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=10) — §4.3, Proposition 4.6 and the table on the following page.
- [Bauer · Computation of the homotopy of the spectrum tmf (2008)](https://msp.org/gtm/2008/13/gtm-2008-13-002s.pdf#page=6) — §3, p. 16, for the Weierstrass invariants.
- [Laures · $K(1)$-local topological modular forms (2004)](https://www.ruhr-uni-bochum.de/topologie/invtmf.pdf#page=6) — Example 2, equation (8), for the Eisenstein series convention.
- [Tate · A review of non-Archimedean elliptic functions (1995)](https://people.math.harvard.edu/~ctm/home/text/others/tate/tate-unif/tate-unif.pdf#page=4) — Equations (13)–(14) and (17′) for the Tate curve and discriminant.
- [Davies and Linskens · On the derived Tate curve and global smooth Tate $K$-theory (preprint, 2026)](https://arxiv.org/pdf/2503.04494#page=28) — Equation (1.1) and Corollary 7.6 for the map through the edge homomorphism.
- [Carrick, Davies, and van Nigtevecht · The descent spectral sequence for topological modular forms (preprint, 2026)](https://arxiv.org/pdf/2412.01640#page=7) — Corollaries C–E and Theorem 7.4. The periodic basis follows by localization.
