---
kind: Operations
objects: [hf]
related: [dyer-lashof-adem, steenrod-algebra-two, steenrod-algebra-odd]
names:
  - Nishida relations
  - Steenrod action on Dyer Lashof operations
  - odd prime Nishida relations
index:
  - Dyer–Lashof operations
---

# Nishida relations

## Result

On $H_*(X;\mathbb F_p)$ for an $E_\infty$ space $X$, write $P_*^r=\mathrm{Sq}_*^r$ for the dual of $\mathrm{Sq}^r$ at $p=2$. At odd primes $P_*^r$ is dual to $P^r$. Write $Q^s$ for the upper-indexed Dyer–Lashof operations. In the convention of Cohen–Lada–May, for $r,s\ge0$,
$$P_*^rQ^s=\sum_i(-1)^{r+i}\binom{(p-1)(s-r)}{r-pi}Q^{s-r+i}P_*^i.$$ {.primary}
At odd primes, with $\beta$ the homology Bockstein,
$$\begin{aligned}
P_*^r\beta Q^s
&=\sum_i(-1)^{r+i}\binom{(p-1)(s-r)-1}{r-pi}\beta Q^{s-r+i}P_*^i\\
&\quad+\sum_i(-1)^{r+i}\binom{(p-1)(s-r)-1}{r-pi-1}Q^{s-r+i}P_*^i\beta.
\end{aligned}$$ {.computation}
Each sum runs over $i\ge0$ with $s-r+i\ge0$, and $\binom ab=0$ unless $0\le b\le a$.

## Details

### Example. The first square

At $p=2$, $\mathrm{Sq}_*^1Q^s=(s-1)Q^{s-1}$ for $s\ge1$.

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Theorem 1.1(9), pp. 6–7, and the sign convention discussed on p. 9.
