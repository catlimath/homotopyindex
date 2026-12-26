---
aliases:
  - The periodicity class and surviving powers in the homotopy fixed point spectral sequence for $E_4^{hC_5}$ at $5$
  - Periodicity of $E_4^{hC_5}$ at $5$
  - differentials for higher real K-theory of C_p
  - The two differentials for $E_{p-1}^{hC_p}$ at odd primes
  - The differentials and periodicity of $E_{p-1}^{hC_p}$ at an odd prime
  - $H^*(G_{24};\pi_*E_2)$ at $p=3$
  - The cohomology of $G_{24}$ with coefficients in $\pi_*E_2$ at $p=3$
  - The cohomology of G24 with Morava E-theory coefficients at 3
  - G24 cohomology
  - G_24 Morava module cohomology
  - E2 page of E2 hG24
  - homotopy fixed point spectral sequence G24
  - K(2)-local TMF Adams Novikov E2
  - $H^*(C_p;\pi_*E_{p-1})$ at an odd prime $p$
  - The cohomology ring $H^*(C_p;\pi_*E_{p-1})$ and its Tate ring at odd $p$
  - H^*(C_p; E_{p-1})
  - E_2 page of the homotopy fixed point spectral sequence for E_{p-1}^{hC_p}
  - Tate cohomology of C_p acting on E_{p-1}
  - H^*(G; E_{p-1}) maximal finite subgroup alpha beta Delta
  - invariants E_*^{C_p} transfer ideal
related:
  - higher-real-picard-duality-odd
  - en-cp-action-height-p-minus-one
  - g2-finite-subgroups-three
  - g24-homotopy-three
objects:
  - en
  - kn
  - morava-stabilizer
legacy: proposal
names:
  - HFPSS differentials for E_{p-1}^{hC_p}
  - Periodicity of height p minus one cyclic homotopy fixed points at odd primes
  - H^*(G24;π_*E_2) at 3
  - group cohomology of G24 with Morava E-theory coefficients at 3
  - H^*(C_p;π_*E_(p-1))
  - cyclic stabilizer cohomology at height p-1
  - maximal finite stabilizer subgroup cohomology modulo transfers at odd primes and height p-1
  - name: Suspension periods of height p-1 Morava E homotopy fixed points for C_p and maximal finite subgroups at odd p
    heading: Differentials and periods
index:
  - term: homotopy fixed point spectral sequence
    principal: true
  - higher real K-theory
  - multiplicative norm
  - suspension period
  - transfer ideal
  - term: invariant ring
    principal: true
  - modular discriminant
  - alpha family
  - beta family
  - Tate cohomology
  - cyclic group cohomology
crossReferenceTitle: Homotopy fixed point spectral sequences at height $p-1$ for odd $p$
kind: Homotopy groups
title: $C_p$ and maximal subgroups with $p$-torsion at height $p-1$ for odd $p$
---

# $C_p$ and maximal subgroups with $p$-torsion at height $p-1$ for odd $p$

## Result

Let $p$ be odd, $n=p-1$, and $E=E_n$ for the Honda group over $k=\mathbb F_{p^n}$. Consider $C_p\subset F\subset G$, where $F=C_p\rtimes C_{n^2}\subset\mathbb S_n$ with action through $C_{n^2}\twoheadrightarrow C_n=\operatorname{Aut}(C_p)$, and $G\subset\mathbb G_n$ is a maximal finite subgroup with $G\cap\mathbb S_n=F$ and $G/F=\operatorname{Gal}(k/\mathbb F_p)$.

For $H=C_p,F,G$, the $\mathcal E_2$-term of the spectral sequence $H^s(H,E_t)\Rightarrow\pi_{t-s}E^{hH}$ has a common description modulo additive transfers from the trivial subgroup.

$$
\begin{aligned}
H^*(H,E_*)/\operatorname{im}(\operatorname{tr})
&\cong
\begin{cases}
k[\delta^{\pm1},\beta]\otimes\Lambda(\alpha)&H=C_p,\\
k[\Delta^{\pm1},\beta]\otimes\Lambda(\alpha)&H=F,\\
\mathbb F_p[\Delta^{\pm1},\beta]\otimes\Lambda(\alpha)&H=G.
\end{cases}\\
|\alpha|&=(1,2n),\qquad |\beta|=(2,2pn),\\
|\delta|&=(0,2p),\qquad |\Delta|=(0,2pn^2).
\end{aligned}
$$ {.primary}

The full zero line is $E_*^H$, and the transfers $\operatorname{tr}(x)=\sum_{h\in H}h(x)$ omitted from the display are all permanent cycles. The unit $\delta$ is the inverse of the [orbit product](#reference/morava-stabilizer-cyclic?at=en-cp-action-height-p-minus-one) for $C_p$, and modulo transfers $\Delta$ restricts to $\delta^{n^2}$ up to a nonzero scalar. In positive filtration $\alpha$ and $\beta$ detect the images of $\alpha_1$ and $\beta_1$ up to units.

## Details

### Differentials and periods {.paragraph}

For $C_p$ the differentials are determined by multiplicativity and the following formulas, where $\doteq$ denotes equality up to a nonzero scalar.

$$
\begin{aligned}
d_{2p-1}(\delta)&\doteq\alpha\beta^{p-1}\delta^{1-n^2},\\
d_{2n^2+1}(\alpha\delta^{n^3})&\doteq\beta^{n^2+1}.
\end{aligned}
$$

For $F$ and $G$ the corresponding formulas are

$$
\begin{aligned}
d_{2p-1}(\Delta)&\doteq\alpha\beta^{p-1},\\
d_{2n^2+1}(\alpha\Delta^n)&\doteq\beta^{n^2+1}.
\end{aligned}
$$

The surviving unit $\delta^p$ gives period $2p^2$ for $C_p$, while $\Delta^p$ gives period $2p^2n^2$ for $F$ and $G$. These are also the orders of the [Picard groups](#reference/tmf-picard-groups?at=ring-picard-higher-real&heading=Height+%24p-1%24+at+odd+primes), in which the [Gross–Hopkins duals](#reference/gross-hopkins-duality?at=higher-real-picard-duality-odd) are specified by their suspension degrees.

### Surviving classes {.paragraph}

Write $P=\delta$ for $C_p$ and $P=\Delta$ for $F$ and $G$. An invariant in $E_*^H$ lifts under restriction precisely when its reduction modulo transfers is a Laurent polynomial in $P^p$. In positive filtration the following classes and their translates by powers of $P^p$ form a basis of $\mathcal E_\infty$ over $k$ for $C_p$ and $F$, and over $\mathbb F_p$ for $G$.

$$
\begin{aligned}
&\beta^j && (1\le j\le n^2),\\
&\alpha P^i\beta^j && (0\le i\le p-2,\ 0\le j\le p-2).
\end{aligned}
$$

In particular, $\alpha P$ survives to the associated graded even though $P$ supports a differential.

### Explanation {.explanation}

The first differential is nonzero on $P^i\beta^j$ precisely when $p\nmid i$. Since $n^2\equiv1\pmod p$, its image is spanned by the monomials $\alpha P^i\beta^j$ with $j\ge p-1$ and $i\not\equiv-1\pmod p$. The second differential kills the $\alpha P^i\beta^j$ with $i\equiv-1\pmod p$, hitting every surviving even-filtration monomial divisible by $\beta^{n^2+1}$. There are no further differentials.

### Example. At $p=3$

At this prime $C_3$ gives period $18$, while both $F=G_{12}$ and $G=G_{24}$ give period $72$. The positive-filtration groups for $G_{12}$ have coefficients in $\mathbb F_9$, and those for [the extended group $G_{24}$](#reference/morava-e-homotopy-fixed-points?at=g24-homotopy-three) have coefficients in $\mathbb F_3$.

## Sources

- [Heard–Mathew–Stojanoska · Picard groups of higher real K-theory spectra at height p−1 (2015)](https://arxiv.org/pdf/1511.08064#page=8) — §2.2 and §2.4, Propositions 2.6–2.7, Lemma 2.8, and Remark 2.9. The list of survivors is deduced from the differentials.
- [Heard · The Tate spectrum of the higher real K-theories at height n = p−1 (2015)](https://arxiv.org/pdf/1501.07759#page=12) — §2 and proof of Proposition 5.5 for $F$, the Galois quotient, and the power of the orbit product in $\Delta$.
- [Hahn–Senger–Wilson · Odd primary analogs of Real orientations (2022)](https://arxiv.org/pdf/2009.12716#page=19) — Proposition 5.6 and the differentials following it.
