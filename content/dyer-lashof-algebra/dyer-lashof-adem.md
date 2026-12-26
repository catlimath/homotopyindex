---
kind: Operations
objects: [hf]
related: [dyer-lashof-basis, nishida-relations]
names:
  - Dyer–Lashof algebra at p=2
  - name: Dyer Lashof admissible basis
    heading: Admissible basis
  - name: Dyer Lashof excess
    heading: Admissible basis
  - name: Dyer–Lashof Adem relations
    heading: Defining relations
  - name: Adem relations for Q operations
    heading: Defining relations
  - name: Dyer Lashof Adem relations at p=2
    heading: Defining relations
index:
  - Dyer–Lashof operations
  - Adem relations
  - admissible monomials
  - excess
---

# The Dyer–Lashof algebra at $p=2$

## Result

The Dyer–Lashof algebra $R$ of operations on the mod-$2$ homology of $E_\infty$ spaces is generated over $\mathbb F_2$ by $Q^s$ for $s\ge0$, with $|Q^s|=s$. The product is composition, with the rightmost operation acting first. The unit is the empty word, and $Q^0$ acts on $H_0$ by squaring.

## Details

### Admissible basis

At $p=2$, the Dyer–Lashof algebra has the following graded basis. For $I=(s_1,\ldots,s_k)$ with $k\ge1$ and $s_j\ge0$,
$$\begin{aligned}
R&=\mathbb F_2\{1,\ Q^I\mid I\text{ admissible},\ e(I)\ge0\},\\
Q^I&=Q^{s_1}\cdots Q^{s_k},\\
I\text{ admissible}&\iff s_j\le2s_{j+1}\quad(1\le j<k),\\
e(I)&=s_1-\sum_{j=2}^k s_j.
\end{aligned}$$ {.primary}

### Defining relations

At $p=2$, the defining relations are $Q^I=0$ for negative [excess](#reference/dyer-lashof-algebra?at=dyer-lashof-adem&heading=Admissible+basis) and the Adem relations for $r>2s$,
$$Q^rQ^s=\sum_{i=0}^{r+s}\binom{i-s-1}{2i-r}Q^{r+s-i}Q^i.$$ {.computation}
Here $r,s\ge0$, and $\binom ab=0$ unless $0\le b\le a$.

### Example. Two products at $p=2$

$$Q^3Q^1=0,\qquad Q^4Q^1=Q^3Q^2.$$

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Theorem 1.1(8), pp. 6–7, Definitions 2.1–2.2, and Theorem 2.3, pp. 16–17. The coefficient written $(a,b)$ there is $\binom{a+b}{a}$.
