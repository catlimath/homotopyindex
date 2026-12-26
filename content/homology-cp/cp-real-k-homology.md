---
kind: Homology
objects: [cp, ko-connective, ko-periodic]
aliases:
  - 'ko homology of CP infinity'
  - 'KO_*(CP∞)'
  - 'connective real K-homology of BU(1)'
  - 'real K-homology of K(Z,2)'
  - 'ko_*(CP^n)'
  - 'periodic real K-homology of finite CP^n'
related: [cp-finite-ko, cp-infinite-ko, ko-connective-coefficients, connective-wood-sequence, ku-ko-coefficients]
names:
  - Connective real K-homology of finite complex projective space
  - KO-homology of CP infinity
  - KO-homology of CP^n
  - KO_*(CP^n)
  - KO_*(CP^∞)
  - Real K-homology of CP infinity
  - ko-homology of CP infinity
  - name: reduced connective real K homology of even and odd dimensional complex projective spaces
    heading: Finite complex projective space
index:
  - module splitting
  - complexification
  - Bott element
---

# $\mathrm{KO}$- and $\mathrm{ko}$-homology of complex projective spaces

## Result

Let $u\in\mathrm{ku}_2$ be the complex Bott class. As modules over $\mathrm{KO}_*$ and $\mathrm{ko}_*$, respectively,
$$\begin{aligned}
\widetilde{\mathrm{KO}}_*(\mathbb{CP}^\infty)&\cong\mathbb Z[u^{\pm1}]\{a_0,a_1,\ldots\},\\
\widetilde{\mathrm{ko}}_*(\mathbb{CP}^\infty)&\cong\mathbb Z[u]\{a_0,a_1,\ldots\},
\end{aligned}\qquad |a_k|=4k+2.$$ {.primary}
The coefficients act by complexification. For the generators $\eta,\alpha,\beta$ in degrees $1,4,8$, respectively,
$$\eta\longmapsto 0,\qquad \alpha\longmapsto 2u^2,\qquad \beta\longmapsto u^4.$$
The basepoint contributes a copy of [the periodic coefficient ring](#reference/periodic-topological-k-theory?at=ku-ko-coefficients) or [the connective coefficient ring](#reference/connective-topological-k-theory?at=ko-connective-coefficients), respectively.

Both reduced groups vanish in odd degrees. In even degree $d$, the periodic group is a countable direct sum of copies of $\mathbb Z$, and the connective group is free abelian of rank $\max(0,\lfloor(d+2)/4\rfloor)$.

## Details

### Finite complex projective space

For $m\ge 0$, let $|a_j|=4j+2$ and let $\mathrm{ko}_*$ act on $\mathrm{ku}_*$ by complexification. Then
$$\begin{aligned}
\widetilde{\mathrm{ko}}_*(\mathbb{CP}^{2m})&\cong \mathrm{ku}_*\{a_j\mid 0\le j<m\},\\
\widetilde{\mathrm{ko}}_*(\mathbb{CP}^{2m+1})&\cong \mathrm{ku}_*\{a_j\mid 0\le j<m\}\oplus\Sigma^{4m+2}\mathrm{ko}_*.
\end{aligned}$$ {.computation}
For $\mathrm{KO}$-homology replace $\mathrm{ko}$ and $\mathrm{ku}$ by $\mathrm{KO}$ and $\mathrm{KU}$, respectively.

Choose compatible splittings so that each inclusion preserves the existing $\mathrm{ku}_*$-summands. For the inclusion $\iota$ of the odd stage into the next even stage, write $A_m=\mathrm{ku}_*\{a_j\mid 0\le j<m\}$ and let $e_m$ generate the top summand in degree $4m+2$. Then
$$\begin{aligned}
\iota_*\colon\widetilde{\mathrm{ko}}_*(\mathbb{CP}^{2m+1})&\longrightarrow\widetilde{\mathrm{ko}}_*(\mathbb{CP}^{2m+2})\\
A_m\oplus\mathrm{ko}_*\{e_m\}&\longrightarrow A_m\oplus\mathrm{ku}_*\{a_m\}\\
z+b e_m&\longmapsto z+c(b)a_m,
\end{aligned}$$ {.computation}
where $c$ is complexification.

### Explanation {.explanation}

Tensor the suspension spectra of the based skeleta with $\mathrm{ko}$. The attaching map of the $(4j+2)$-cell vanishes because the previous stage is a sum of even suspensions of $\mathrm{ku}$ and has no odd homotopy. The next attaching map also has zero components there. Its component on the $(4j+2)$-cell is $\eta$, detected by $\mathrm{Sq}^2(x^{2j+1})=x^{2j+2}$ for the mod-$2$ generator $x$ in degree two. Wood's cofiber sequence $\Sigma\mathrm{ko}\xrightarrow{\eta}\mathrm{ko}\to\mathrm{ku}$ identifies the pair and its bottom-cell inclusion. Passing to the colimit gives the connective formula for $\mathbb{CP}^\infty$. Inverting $\beta$ gives the periodic formulas.

### Example. The inclusion $\mathbb{CP}^3\to\mathbb{CP}^4$

The top cell of $\mathbb{CP}^3$ contributes $\widetilde{\mathrm{KO}}_7(\mathbb{CP}^3)\cong\mathrm{KO}_1\cong\mathbb Z/2$. Its image in $\widetilde{\mathrm{KO}}_7(\mathbb{CP}^4)$ vanishes since $\mathrm{KU}_1=0$.

## Sources

- [Astey et al. · The $KO^*$-rings of $BT^m$, the Davis–Januszkiewicz spaces and certain toric manifolds (2014)](https://arxiv.org/abs/1007.0069v1) — Theorem 2.1, its $\mathrm{ko}$-linear construction (2.4)–(2.5), and Corollary 2.2, pp. 4–5: one summand $\Sigma^{4k+2}\mathrm{ku}$ for each $k\ge0$ in reduced $\mathrm{ko}$-homology. Remark 2.3 and (2.8), p. 5, give the coefficient action; Proposition 2.4, p. 6, inverts the real Bott class. §2.2, (2.9) and Lemma 2.5, give the corresponding dual splittings for the finite even stages.
- [Bruner · On the Postnikov towers for real and complex connective K-theory](https://arxiv.org/html/1208.2232) — §1, opening cofiber sequence: multiplication by $\eta$ and complexification. The finite-stage homology and the odd-stage maps follow by the cell argument above.
- [Hatcher · Algebraic Topology](https://pi.math.cornell.edu/~hatcher/AT/AT.pdf) — §4.J, Corollary 4J.4, p. 474, for the first stable stem; §4.L, Example 4L.3, p. 491, for the square on powers of the complex projective generator.
