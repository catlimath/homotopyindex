---
kind: Operations
objects: [hf]
related: [mu-dyer-lashof, bsigma-mod2-dyer-lashof, bsigma-mod-odd-dyer-lashof]
crossReferenceTitle: 'Dyer–Lashof operations on $H_*(X;\mathbb F_p)$'
names:
  - name: Dyer Lashof R(d)
    heading: Operations on classes of degree at least $d$
  - name: Dyer Lashof operations on symmetric groups under block sum
    heading: Example. Symmetric groups
  - instability for Dyer-Lashof operations
  - name: Cartan formula for Dyer-Lashof operations
    heading: Cartan formulas
  - name: upper and lower Dyer-Lashof indices
    heading: Lower indices
index:
  - Dyer–Lashof operations
  - Cartan formula
---

# The action on homology

## Result

Let $X$ be an $E_\infty$ space and $x\in H_d(X;\mathbb F_p)$. For $s\ge0$, the upper-indexed operations satisfy the following formulas, with powers taken in the Pontryagin ring.
$$\begin{array}{lll}
p=2&Q^s\colon H_d(X;\mathbb F_2)\longrightarrow H_{d+s}(X;\mathbb F_2)&
Q^sx=\begin{cases}0&s<d,\\x^2&s=d,\end{cases}\\[6pt]
p\text{ odd}&Q^s\colon H_d(X;\mathbb F_p)\longrightarrow H_{d+2s(p-1)}(X;\mathbb F_p)&
Q^sx=\begin{cases}0&2s<d,\\x^p&2s=d.\end{cases}
\end{array}$$ {.primary}
At odd primes, for the homology Bockstein $\beta$,
$$\beta Q^s\colon H_d(X;\mathbb F_p)\longrightarrow H_{d+2s(p-1)-1}(X;\mathbb F_p),\qquad \beta Q^sx=0\quad\text{if }2s\le d.$$

For a connective $E_\infty$ ring spectrum $Y$, the same degree and instability formulas hold on $\pi_*(\mathbb F_p\otimes Y)$ with the product induced by multiplication on $Y$. See [the calculation for $\mathrm{MU}$](#reference/mu-homology-operations).

## Details

### Cartan formulas

Let $X$ be an $E_\infty$ space and $x,y\in H_*(X;\mathbb F_p)$ homogeneous classes. For the Pontryagin product, with $1$ the class of the unit,
$$Q^s(xy)=\sum_{i+j=s}Q^i(x)Q^j(y),\qquad Q^0(1)=1,\qquad Q^s(1)=0\quad(s>0).$$ {.computation}
At odd primes, with $\beta$ the homology Bockstein,
$$\beta Q^s(xy)=\sum_{i+j=s}\bigl(\beta Q^i(x)Q^j(y)+(-1)^{|x|}Q^i(x)\beta Q^j(y)\bigr).$$ {.computation}

### Operations on classes of degree at least $d$

For $d\ge0$, let $R(d)$ be the quotient of the Dyer–Lashof algebra $R$ by the ideal of operations annihilating $H_j(X;\mathbb F_p)$ for every $E_\infty$ space $X$ and every $j\ge d$. Then $R(0)=R$ and
$$R(d)=\mathbb F_p\{1,\ Q^I\mid I\text{ admissible},\ e(I)\ge d\}.$$ {.computation}
Here $e(I)$ denotes the excess [at $p=2$](#reference/dyer-lashof-algebra?at=dyer-lashof-adem&heading=Admissible+basis) or [at odd primes](#reference/dyer-lashof-algebra?at=dyer-lashof-basis&heading=Admissible+basis).

### Example. Symmetric groups

Under block sum, $\bigoplus_{m\ge0}H_*(B\Sigma_m;\mathbb F_p)$ is free graded-commutative on the point class $[1]\in H_0(B\Sigma_1;\mathbb F_p)$ and the classes $Q^I[1]$ for nonempty admissible $I$ satisfying
$$\begin{cases}
e(I)>0 & p=2,\\
e(I)+\varepsilon_1>0 & p\text{ odd}.
\end{cases}$$
At odd primes $\varepsilon_1$ is the exponent of $\beta$ in the leftmost factor $\beta^{\varepsilon_1}Q^{s_1}$. See the symmetric group calculations [at $p=2$](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) and [at odd primes](#reference/homology-symmetric-groups?at=bsigma-mod-odd-dyer-lashof).

### Lower indices

Let $x\in H_d(X;\mathbb F_p)$ for an $E_\infty$ space $X$. At $p=2$, the lower indices on the [symmetric group basis](#reference/homology-symmetric-groups?at=bsigma-mod2-dyer-lashof) satisfy $q_i x=Q^{d+i}x$ for $i\ge0$. For odd $p$, let $m=(p-1)/2$. In Cohen–Lada–May’s lower indexing,
$$\begin{aligned}
Q^sx&=(-1)^{s+md(d-1)/2}(m!)^d Q_{(2s-d)(p-1)}x &&(2s\ge d),\\
\beta Q^sx&=(-1)^{s+md(d-1)/2}(m!)^d Q_{(2s-d)(p-1)-1}x &&(2s>d).
\end{aligned}$$ {.computation}

### Example. A class of weight four

Under block sum, the point class $[1]\in H_0(B\Sigma_1;\mathbb F_2)$ gives
$$q_1q_1[1]=Q^2Q^1[1]\in H_3(B\Sigma_4;\mathbb F_2).$$
Since $|Q^1[1]|=1$, the outer $q_1$ acts as $Q^2$. [Stabilization](#reference/homology-symmetric-groups?at=bsigma-homology-stability) multiplies the class by $[1]$. In the [zero component of $QS^0$](#reference/sphere-infinite-loop-homology?at=qs0-mod2-homology), the corresponding generator is $Q^2Q^1[1]*[-4]$, where $[-4]$ is the point class in component $-4$.

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Theorem 1.1(1)–(6), pp. 5–6, the normalization on pp. 7–8, Definitions 2.1–2.2 and Theorem 2.3 on pp. 16–17, and Theorem 4.1 and (1)–(2) on pp. 40–42. See Theorem 4.2 and the paragraph immediately before Lemma 4.10 on p. 47 for group completion and translation.
- [Bruner–May–McClure–Steinberger · H∞ ring spectra and their applications (1986)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BMMS.pdf) — Chapter III, Theorem 1.1(2)–(4), p. 57, for the degrees, instability, and power formulas for spectra at all primes.
- [Lawson · Eₙ ring spectra and Dyer–Lashof operations (2020)](https://arxiv.org/pdf/2002.03889v1) — Theorem 5.8 at $p=2$.
- [Senger · The Brown–Peterson spectrum is not $E_{2(p^2+2)}$ at odd primes (2022)](https://arxiv.org/pdf/1710.09822v2) — §1.6, Theorem 1.10, for the range of the odd-primary operations, citing Bruner–May–McClure–Steinberger, III, Theorems 3.1 and 3.3.
