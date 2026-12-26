---
kind: Group actions
objects:
  - morava-stabilizer
  - en
aliases:
  - C_p action on E_{p-1}
  - C_p action on Lubin-Tate ring at height p-1
  - Hopkins-Miller presentation of E_{p-1}
  - E_{p-1} as a C_p representation
  - S(rho)[N^{-1}] completion at height p-1
  - The order-$p$ element of $\mathbb S_{p-1}$ acting on $\pi_*E_{p-1}$
  - 'The order-$p$ stabilizer element acting on $\pi_*E_{p-1}$ at odd primes: completed symmetric algebra on the cyclotomic lattice'
  - $G_{24}$ acting on $\pi_*E_2$ at $p=3$
  - 'Action of $G_{24}=\langle s,t,\psi\rangle\subset\mathbb G_2$ on $\pi_*E_2$ at $p=3$: the symmetric-algebra presentation'
  - G24 action on E_2 at p = 3
  - G_24 representation rho
  - Q8 coefficient action at p=3
  - action of the order three element s on E_2
  - S(rho)[N^{-1}] completion E_*
  - GHMR Lemma 3.2
related:
  - honda-stabilizer-units
  - en-teichmuller-action
names:
  - C_p action on Morava E-theory at height p-1
  - cyclotomic lattice of E_(p-1)
  - order p stabilizer action at height p-1
  - fractional linear C_p action on Lubin–Tate deformation parameters at height p-1 for odd p
index:
  - term: integral representation
    principal: true
  - multiplicative norm
  - deformation parameter
  - Morava stabilizer group
title: The $C_p$-action at height $p-1$ for odd $p$
---

# The $C_p$-action at height $p-1$ for odd $p$

## Result

Let $n=p-1$, $k=\mathbb F_{p^n}$, and $E=E_n$ for the Honda group. Given $C_p=\langle\gamma\rangle\subset\mathbb S_n$, one can choose a unit $x_0\in E_{-2}$ whose translates $x_j=\gamma^jx_0$ for $j\in\mathbb Z/p$ give the presentation

$$
\begin{aligned}
E_* &\cong
\left(\frac{W(k)[x_0,\ldots,x_{p-1}]}{(x_0+\cdots+x_{p-1})}
[D^{-1}]\right)^\wedge_I,\\
\gamma\colon x_j&\longmapsto x_{j+1},\\
D&=\prod_{j=0}^{p-1}x_j,\qquad
I=(p,x_1-x_0,\ldots,x_{p-1}-x_0).
\end{aligned}
$$ {.primary}

Here $C_p$ fixes $W(k)$ and we complete degreewise. The $W(k)$-span of the $x_j$ is the reduced regular representation $W(k)[C_p]/(\sum_j\gamma^j)$. In degree zero we can take $x_j/x_0-1$ for $1\le j\le p-2$ as power series parameters, since the trace relation determines the remaining ratio $x_{p-1}/x_0$.

## Details

### A trace-zero unit {.paragraph}

Choose a lift $v_1\in E_{2p-2}$ of the usual class modulo $p$ and any unit $u\in E_{-2}$. Then one can take

$$
v=\frac{v_1-\gamma v_1}{p},
\qquad
x_0=v\prod_{j=0}^{p-1}\gamma^j u.
$$

The inverse $\delta=D^{-1}$ of the norm has degree $2p$. In the cyclic resolution with $\operatorname{tr}=\sum_{j=0}^{p-1}\gamma^j$, the unit $x_0\delta$ represents the class $\alpha$ of the [homotopy fixed point spectral sequence](#reference/morava-e-homotopy-fixed-points?at=e4-c5-periodicity) up to a nonzero scalar.

$$
H^1(C_p,E_{2p-2})
=\frac{\ker(\operatorname{tr}\colon E_{2p-2}\to E_{2p-2})}{(\gamma-1)E_{2p-2}}
=k\{[x_0\delta]\}.
$$

### Explanation {.explanation}

Since $\gamma$ fixes $v_1$ modulo $p$, the quotient defining $v$ is integral. At this height $v$ is nonzero modulo the maximal ideal and hence a unit. Its trace vanishes because the differences $\gamma^j v_1-\gamma^{j+1}v_1$ telescope. Multiplying by the norm of $u$ preserves this vanishing and puts $x_0$ in degree $-2$. The Hopkins–Miller calculation identifies $E_*$ with the degreewise completion of the symmetric algebra on this reduced regular representation after inverting $D$.

The unit $x_0\delta$ still has trace zero. It cannot be a coboundary, since $\gamma$ fixes the residue line and $x_0\delta$ is nonzero there. This gives a generator of the one-dimensional cohomology group.

### Example. The order-three substitution

At $p=3$ and $n=2$, put $r=x_1/x_0$. The trace relation gives $x_2=-(1+r)x_0$, so $E_0=W(\mathbb F_9)[[r-1]]$ and $\gamma$ acts by

$$
\begin{aligned}
x_0&\longmapsto r x_0\\
r&\longmapsto -1-r^{-1}.
\end{aligned}
$$

Write $\sigma_2=x_0x_1+x_1x_2+x_2x_0$ and $\epsilon=(x_0-x_1)(x_1-x_2)(x_0-x_2)$. Both are invariant under the cyclic permutation. The relation in the following presentation is the discriminant formula for the cubic with roots $x_0,x_1,x_2$.

$$
E_*^{C_3}\cong
\left(\frac{W(\mathbb F_9)[\sigma_2,D^{\pm1},\epsilon]}
{(\epsilon^2+4\sigma_2^3+27D^2)}\right)^\wedge_{(3,\sigma_2,\epsilon)}.
$$

Here $|\sigma_2|=-4$ and $|D|=|\epsilon|=-6$.

## Sources

- [Hahn–Senger–Wilson · Odd primary analogs of Real orientations (2022)](https://arxiv.org/pdf/2009.12716#page=19) — §5.1, pp. 18–20, especially Remarks 5.4–5.5 on the unit in the Hopkins–Miller calculation.
- [Heard · The Tate spectrum of the higher real K-theories at height n = p−1 (2015)](https://arxiv.org/pdf/1501.07759#page=8) — (4.1)–(4.2) and Lemmas 4.5 and 5.1. The cocycle description follows from Lemma 5.1 and the proof of Proposition 5.5. The norm called $d$ there has degree $-2p$.
- [Goerss–Henn–Mahowald–Rezk · A resolution of the K(2)-local sphere at the prime 3 (2005)](https://arxiv.org/pdf/0706.2175#page=24) — Lemma 3.2, Proposition 3.5, and Remark 3.8, pp. 797–802. The example divides the orbit by $x_0$ and completes their invariant ring after inverting $\sigma_3=D$.
