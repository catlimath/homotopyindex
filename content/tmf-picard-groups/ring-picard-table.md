---
kind: Picard groups
related: [local-picard-comparison, ring-picard-higher-real, e2-c4-picard-mackey]
names:
  - Picard groups of commutative ring spectra
  - Table of suspension periods
index:
  - invertible module
  - suspension period
---

# Suspensions and other invertible modules

## Result

An $R$-module $M$ is invertible if $M\otimes_R N\simeq R$ for some $R$-module $N$. The group operation in $\operatorname{Pic}(R)$ is induced by $\otimes_R$. In particular,
$$\begin{aligned}
\mathbb Z&\longrightarrow\operatorname{Pic}(R)\\
d&\longmapsto [\Sigma^dR]=d[\Sigma R].
\end{aligned}$$
If $[\Sigma R]$ has order $d$, then $\Sigma^a R\simeq\Sigma^b R$ as $R$-modules precisely when $a\equiv b\pmod d$. If $[\Sigma R]$ has infinite order, the suspensions are pairwise inequivalent.

## Table

Data: [ring-picard-table.csv](ring-picard-table.csv)

## Details

### Fixed points {.continuation}

For the [homotopy fixed points](#reference/tmf-picard-groups?at=ring-picard-higher-real) in the table, $E_n$ is Morava $E$-theory for the Honda formal group over $\mathbb F_{p^n}$. At $p=2$, $C_2$ acts by formal inversion. At odd $p$, take $n=p-1$ and a subgroup $C_p$ of the Morava stabilizer group. In the two rows with level structure, $3$ is inverted.

### Example. Classes of order two

For $\mathrm{KO}$, the unique nonzero element of order two is $[\Sigma^4\mathrm{KO}]$. For $\mathrm{Tmf}$, the unique nonzero element of order two is $(0,12)$, which is not a suspension.

## Sources

- [Mathew–Stojanoska · The Picard group of topological modular forms via descent theory (2016)](https://arxiv.org/abs/1409.7702) — Theorems 2.4.4 and 2.4.6, Example 7.1.1, Theorem 7.1.2, and Theorems A and B.
- [Heard–Li–Shi · Picard groups and duality for Real Morava E-theories (2021)](https://arxiv.org/abs/1810.05439) — Theorem 3.12.
- [Heard–Mathew–Stojanoska · Picard groups of higher real K-theory spectra at height p − 1 (2017)](https://arxiv.org/abs/1511.08064) — Remark 2.9, Theorem 4.1, and §4.1 for the order at $C_p$.
- [Hill–Meier · The C₂-spectrum Tmf₁(3) and its invertible modules (2017)](https://arxiv.org/abs/1507.08115) — Theorems 6.9 and 6.12.
