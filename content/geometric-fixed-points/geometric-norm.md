---
kind: Group actions
objects: [mo, mu]
related: [geometric-cells]
names:
  - Geometric fixed points of induced spectra
  - Geometric fixed points of the norm
  - Geometric fixed points of Real bordism
  - Hill Hopkins Ravenel norm
index:
  - multiplicative norm
  - Real bordism
---

# Induction and the multiplicative norm

## Result

An orbit with proper stabilizer disappears under $\Phi^G$, but a tensor product indexed by the same orbit can have nonzero geometric fixed points.

Let $H$ be a proper subgroup of $G$ and let $Y$ be a genuine $H$-spectrum. Induction forms the sum of copies of $Y$ indexed by $G/H$, and the multiplicative norm $N_H^G$ forms their tensor product. In both constructions the stabilizer of the coset $eH$ acts on the corresponding copy of $Y$ by the given $H$-action. Their geometric fixed points are
$$\begin{aligned}
\Phi^G(\operatorname{Ind}_H^G Y)&\simeq 0,\\
\Phi^G(N_H^G Y)&\simeq\Phi^H Y.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

Each induced cell has proper isotropy, so its $G$-geometric fixed points vanish. For the norm, consider first a based $H$-space $A$. A $G$-fixed non-basepoint in the indexed smash product is determined by its coordinate at $eH$, and this coordinate must be $H$-fixed. This gives the norm formula on suspension spectra.

### Example. A free $C_2$-orbit

For a based space $A$ the non-basepoints of $(A\wedge A)^{C_2}$ under transposition are the pairs $(a,a)$. For $Y=\Sigma^\infty A$ this gives $\Phi^{C_2}N_e^{C_2}Y\simeq Y$.

### Example. Real bordism

Taking the real fixed subbundles of the universal complex bundles with conjugation identifies $\Phi^{C_2}\mathrm{MU}_{\mathbb R}$ with [unoriented bordism](#reference/unoriented-oriented-bordism). For the inclusion $C_2\subset C_4$ this gives
$$\Phi^{C_4}(\operatorname{Ind}_{C_2}^{C_4}\mathrm{MU}_{\mathbb R})\simeq0,\qquad
\Phi^{C_4}(N_{C_2}^{C_4}\mathrm{MU}_{\mathbb R})\simeq\mathrm{MO}.$$

## Sources

- [Hill–Hopkins–Ravenel · On the nonexistence of elements of Kervaire invariant one (2016)](https://arxiv.org/pdf/0908.3724#page=34) — p. 15 for the two indexed constructions, Proposition 2.57 for the norm, Proposition B.253(iii) for Real bordism, and §5.1 for its cyclic norms.
- [Schwede · Lectures on equivariant stable homotopy theory (2026)](https://www.math.uni-bonn.de/~schwede/equivariant.pdf#page=74) — Example 7.10 on geometric fixed points of induced spectra.
