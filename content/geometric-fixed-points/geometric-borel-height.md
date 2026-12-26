---
kind: Group actions
objects: [en, kn]
related: [kn-tate-finite, geometric-integral]
names:
  - Geometric fixed points of Borel-completed Morava E theory
  - Chromatic height of the Tate construction on Morava E theory
index:
  - chromatic blueshift
  - Borel completion
  - p-rank
---

# Borel-completed Morava $E$-theory

## Result

For $C_p$, every orbit with proper stabilizer is free. For larger groups the Tate construction still kills free orbits, while geometric fixed points kill all orbits with proper stabilizer. On Borel-completed Morava $E$-theory this distinction is visible in the chromatic height.

Let $A$ be a nontrivial finite abelian $p$-group of rank $r=\dim_{\mathbb F_p}(A/pA)$. Give $E_n$ the trivial $A$-action and write $\widehat E_n$ for its [Borel completion](#reference/geometric-fixed-points?at=geometric-integral). For $n\ge1$,
$$\begin{aligned}
\operatorname{ht}(E_n^{tA})&=n-1,\\
\operatorname{ht}(\Phi^A\widehat E_n)&=n-r\qquad(r\le n).
\end{aligned}$$ {.primary}
If $r>n$, then $\Phi^A\widehat E_n\simeq 0$. Here the height of a nonzero spectrum $Y$ in the display is the largest $i$ with $K(i)_*Y\ne0$.

## Details

### Explanation {.explanation}

For a family $\mathcal F$ of subgroups of $A$, write $\widetilde E\mathcal F$ for the cofiber of $E\mathcal F_+\to S^0$. The two constructions are obtained by taking categorical $A$-fixed points of $\widetilde E\mathcal F\otimes\widehat E_n$ for different families. For the Tate construction $\mathcal F$ consists of the trivial subgroup, while for geometric fixed points it consists of all proper subgroups.

The drop in height is the minimum rank of a subgroup outside $\mathcal F$, provided this rank is at most $n$. In the first case a subgroup of order $p$ suffices. In the second case only $A$ itself lies outside the family.

### Example. The two groups of order $p^2$

For $E_2$ with trivial action the Tate construction lowers height by one in both cases. Geometric fixed points lower height by the rank, which is one for $C_{p^2}$ and two for $C_p\times C_p$.
$$\begin{array}{c|cc}
A&C_{p^2}&C_p\times C_p\\ \hline
\operatorname{ht}(E_2^{tA})&1&1\\
\operatorname{ht}(\Phi^A\widehat E_2)&1&0
\end{array}$$

## Sources

- [Barthel–Hausmann–Naumann–Nikolaus–Noel–Stapleton · The Balmer spectrum of the equivariant homotopy category of a finite abelian group (2019)](https://arxiv.org/pdf/1709.04828v3#page=8) — Definitions 3.1 and 3.3, Remark 3.2, Theorem 3.5, and Remark 3.6. The two rows use the families consisting of the trivial subgroup and of all proper subgroups, respectively.
