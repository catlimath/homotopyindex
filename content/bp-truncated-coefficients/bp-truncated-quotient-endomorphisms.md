---
title: 'BP⟨n⟩-linear endomorphisms of BP⟨n−1⟩'
kind: Operations
browse: operations
objects: [bp-truncated]
aliases:
  - 'BP<n> module endomorphisms of BP<n-1>'
  - 'endomorphism ring of BP<n-1> over BP<n>'
  - 'BP<n>-linear operations on the quotient by v_n'
related: [bp-truncated-coefficients]
names:
  - endomorphism algebra of BP⟨n-1⟩ over BP⟨n⟩
  - module self maps of the truncated BP quotient
index:
  - exterior algebra
  - opposite ring
---

# $\mathrm{BP}\langle n\rangle$-linear endomorphisms of $\mathrm{BP}\langle n-1\rangle$

## Result

Fix a prime $p$ and $n\geq1$. We assume compatible $p$-local quotient models, with $\mathrm{BP}\langle n-1\rangle$ a right $\mathrm{BP}\langle n\rangle$-module via the quotient by $v_n$.

$$\begin{aligned}
\pi_*\operatorname{End}_{\mathrm{BP}\langle n\rangle}\!\bigl(\mathrm{BP}\langle n-1\rangle\bigr)^{\mathrm{op}}
 &\cong\Lambda_{\mathbb Z_{(p)}[v_1,\ldots,v_{n-1}]}(\epsilon),\\
|v_i|&=2(p^i-1),\qquad |\epsilon|=1-2p^n.
\end{aligned}$$ {.primary}
The multiplication on the left is opposite composition of right-module endomorphisms. The coefficient classes act by multiplication. The generator $\epsilon$ is the Bockstein given by the boundary for [truncation by $v_n$](#reference/bp-truncated-coefficients?at=bp-truncated-coefficients&heading=Truncation+by+%24v_n%24) followed by the suspended quotient map. A class in homotopy degree $d$ represents a module map $\Sigma^d\mathrm{BP}\langle n-1\rangle\to\mathrm{BP}\langle n-1\rangle$.

## Details

### Example

For $n=1$, the endomorphism groups of $\mathbb Z_{(p)}$ over $\mathrm{BP}\langle1\rangle$ are $\mathbb Z_{(p)}$ in degrees $0$ and $1-2p$ and zero otherwise.

## Sources

- [Antieau–Barthel–Gepner · On localization sequences in the algebraic $K$-theory of ring spectra (2018)](https://arxiv.org/pdf/1412.4041v2) — §4, paragraph after Remark 4.4 and Lemma 4.5 (the right module, the opposite endomorphism ring, and its splitting); Lemma 5.4 (graded exterior algebra, including products).
