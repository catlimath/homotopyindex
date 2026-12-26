---
kind: Group actions
objects:
  - morava-stabilizer
  - en
aliases:
  - C_{2^n} action on Lubin-Tate ring
  - BHSZ model of Lubin-Tate spectra
  - C_4 action on E_2 coefficients
  - H^*(C_2; pi_* E_n) formal inverse
  - $C_{2^n}$ acting on $\pi_*E_h$ by signed cyclic shifts at $p=2$
  - Beaudry–Hill–Shi–Zeng models of $E_h$ with $C_{2^n}$-action at $p=2$, $h=2^{n-1}m$, and $H^*(C_2;\pi_*E_h)$ for formal inversion
related:
  - e2-c4-cohomology-two
  - en-teichmuller-action
  - e3-c2-differentials
names:
  - cohomology of C2 acting by formal inversion on E_n
  - cyclic 2-group action on Morava E-theory
  - signed cyclic shifts in Lubin–Tate theory
  - order four action on the height two deformation parameter in the signed cyclic model at 2
index:
  - formal inverse
  - cyclic group cohomology
  - deformation parameter
  - Lubin–Tate deformation
title: Signed orbits for $C_{2^r}$ at $p=2$
---

# Signed orbits for $C_{2^r}$ at $p=2$

## Result

Let $q=2^{r-1}$ for $r\ge1$ and suppose $n=qm$ with $m\ge1$. Over a finite field $k$ of characteristic two, Beaudry–Hill–Shi–Zeng construct a form $E=E(k,\Gamma_n)$ of Morava $E$-theory with $C_{2^r}=\langle\gamma\rangle\subset\operatorname{Aut}_k(\Gamma_n)$.

$$
\begin{aligned}
E_*&\cong W(k)[t_{i,j},b_j^{\pm1}]^\wedge_I
\quad (1\le i<m,\ 0\le j<q),\\
\gamma\colon x_j&\longmapsto
\begin{cases}
x_{j+1}&j<q-1,\\
-x_0&j=q-1
\end{cases}
\quad (x_j=b_j\ \text{or}\ t_{i,j}),\\
I&=(2,\ t_{i,j},\ b_j-b_0).
\end{aligned}
$$ {.primary}

Here $\gamma$ fixes $W(k)$ and $\gamma^q$ is the central involution. We complete degreewise, with $|t_{i,j}|=2(2^i-1)$ and $|b_j|=2$. The unit denoted by $u$ in this model is $b_0$, whose degree is opposite to that of the usual Honda $u$.

## Details

### Deformation parameters {.paragraph}

One choice of $n-1$ power series parameters for $E_0$ over $W(k)$ is

$$
\begin{aligned}
\tau_{i,j}&=t_{i,j}b_j^{1-2^i}
&& (1\le i<m,\ 0\le j<q),\\
\lambda_j&=1-b_{j+1}/b_j
&& (0\le j<q-1).
\end{aligned}
$$

For each $i$, $\gamma$ permutes the $\tau_{i,j}$ cyclically in $j$. When $q>1$, it acts on $b_0$ and the remaining parameters by

$$
\begin{aligned}
b_0&\longmapsto (1-\lambda_0)b_0\\
\lambda_j&\longmapsto\lambda_{j+1} &&(0\le j<q-2)\\
\lambda_{q-2}&\longmapsto 1+\left(\prod_{j=0}^{q-2}(1-\lambda_j)\right)^{-1}.
\end{aligned}
$$

### Explanation {.explanation}

When $j=q-1$, both $t_{i,j}$ and $b_j$ acquire a minus sign under $\gamma$. The signs cancel in $\tau_{i,j}$ since $1-2^i$ is odd. To recover the units $b_a$ from $b_0$ and the $\lambda_j$, observe that $\prod_{j=0}^{a-1}(1-\lambda_j)=b_a/b_0$. In particular $\gamma$ sends the last ratio $b_{q-1}/b_{q-2}$ to $-b_0/b_{q-1}$, giving the formula for $\lambda_{q-2}$. Altogether there are $q(m-1)$ parameters $\tau_{i,j}$ and $q-1$ parameters $\lambda_j$.

### Example. Height four

For $C_4$ we have $q=m=2$, so the degree-two generators form two signed pairs $(t_{1,0},t_{1,1})$ and $(b_0,b_1)$, of which only the second consists of units. For $C_8$ we have $q=4$ and $m=1$, so the four generators form a single signed orbit of units and the three $\lambda_j$ suffice.

## Sources

- [Beaudry–Hill–Shi–Zeng · Models of Lubin–Tate spectra via Real bordism theory (2021)](https://arxiv.org/pdf/2001.08295#page=7) — Theorems 1.3 and 1.5 and (1.5)–(1.8) for the action on the chosen form. The translates of $b_0-\gamma b_0$ generate the differences and $2$ since they telescope to $2b_0$.
- [Beaudry–Hill–Shi–Zeng · Models of Lubin–Tate spectra via Real bordism theory (2021)](https://arxiv.org/pdf/2001.08295#page=31) — Proposition 5.2 for the degree-zero parameters.
