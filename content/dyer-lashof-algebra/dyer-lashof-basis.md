---
kind: Operations
objects: [hf]
related: [dyer-lashof-adem, nishida-relations]
names:
  - Dyer–Lashof algebra at odd primes
  - name: Dyer Lashof admissible basis at odd primes
    heading: Admissible basis
  - name: odd prime Dyer Lashof excess
    heading: Admissible basis
  - name: Dyer Lashof Adem relations at odd primes
    heading: Defining relations
  - name: Dyer Lashof Bockstein Adem relations
    heading: Defining relations
index:
  - admissible monomials
  - excess
  - Adem relations
---

# The Dyer–Lashof algebra at odd primes

## Result

For $p$ odd, the Dyer–Lashof algebra $R$ of operations on the mod-$p$ homology of $E_\infty$ spaces is generated over $\mathbb F_p$ by
$$Q^s\quad(s\ge0),\qquad \beta Q^s\quad(s\ge1),\qquad |\beta^\varepsilon Q^s|=2s(p-1)-\varepsilon.$$
Here $\beta$ is the homology Bockstein. The product is composition, with the rightmost operation acting first. The unit is the empty word, and $Q^0$ acts on $H_0$ by the $p$th power.

## Details

### Admissible basis

At odd primes, the Dyer–Lashof algebra has the following graded basis. For $I=(\varepsilon_1,s_1,\ldots,\varepsilon_k,s_k)$ with $k\ge1$, $\varepsilon_j\in\{0,1\}$, and $s_j\ge\varepsilon_j$,
$$\begin{aligned}
R&=\mathbb F_p\{1,\ Q^I\mid I\text{ admissible},\ e(I)\ge0\},\\
Q^I&=\beta^{\varepsilon_1}Q^{s_1}\cdots\beta^{\varepsilon_k}Q^{s_k},\\
I\text{ admissible}&\iff s_j\le ps_{j+1}-\varepsilon_{j+1}\quad(1\le j<k),\\
e(I)&=2s_1-\varepsilon_1-\sum_{j=2}^k(2s_j(p-1)-\varepsilon_j).
\end{aligned}$$ {.primary}

### Defining relations

At odd primes, $Q^I=0$ for negative [excess](#reference/dyer-lashof-algebra?at=dyer-lashof-basis&heading=Admissible+basis). The remaining defining relations are the following Adem relations and their left composites with the homology Bockstein $\beta$, with $\beta^2=0$ and $\beta Q^0=0$.
For $r,s\ge0$,
$$Q^rQ^s=\sum_i(-1)^{r+i}\binom{(p-1)(i-s)-1}{pi-r}Q^{r+s-i}Q^i\qquad(r>ps).$$ {.computation}
For $s\ge1$ and $r\ge ps$,
$$\begin{aligned}
Q^r\beta Q^s
&=\sum_i(-1)^{r+i}\binom{(p-1)(i-s)}{pi-r}\beta Q^{r+s-i}Q^i\\
&\quad-\sum_i(-1)^{r+i}\binom{(p-1)(i-s)-1}{pi-r-1}Q^{r+s-i}\beta Q^i.
\end{aligned}$$ {.computation}

Both formulas use $0\le i\le r+s$ and $\binom ab=0$ unless $0\le b\le a$.

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Theorem 1.1(8), pp. 6–7, Definitions 2.1–2.2, and Theorem 2.3, pp. 16–17. The coefficient written $(a,b)$ there is $\binom{a+b}{a}$.
