---
kind: Group actions
aliases:
  - First-order action of $C_p\subset\mathbb S_h$ at heights $h=m(p-1)$
  - 'An order-$p$ element of $\mathbb S_h$ on $\pi_{-2}E_h/(p,\mathfrak m^2)$ at heights $h=m(p-1)$: Jordan blocks'
  - C_p action on E_{-2} modulo (p, m^2)
  - C_p action on the cotangent space of Lubin-Tate space
  - Jordan type of an order p element of the Morava stabilizer group
  - C9 action on the height six Lubin-Tate tangent space
  - first-order action of a cyclic p-power subgroup
objects:
  - morava-stabilizer
  - en
names:
  - Morava stabilizer action modulo the square of the maximal ideal
  - Linearized Morava stabilizer action
title: The action modulo $\mathfrak m^2$ and higher powers
---

# The action modulo $\mathfrak m^2$ and higher powers

## Result

Let $\mathfrak m=(p,u_1,\ldots,u_{n-1})$ in $E_0=W(\mathbb F_q)[[u_1,\ldots,u_{n-1}]]$, where $q=p^n$. Write $g\in\mathbb S_n$ in its [Teichmüller expansion](#reference/morava-stabilizer-groups?at=honda-stabilizer-units) $g=\sum_{i\ge0}[a_i]S^i$, with $S(x)=x^p$. For the periodicity generator $u\in E_{-2}$, let $t_0(g)=g_*(u)/u$. In [Araki coordinates](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle) we have the following congruences modulo $\mathfrak m^2$.
$$
\begin{aligned}
[a_0]g_*(u_i)&\equiv p[a_i]+\sum_{j=1}^i [a_{i-j}]^{p^j}u_j
\qquad (1\le i<n),\\
t_0(g)&\equiv [a_0]+p[a_n]+\sum_{j=1}^{n-1}[a_{n-j}]^{p^j}u_j .
\end{aligned}
$$ {.primary}

Thus $a_0,\ldots,a_{n-1}$ determine the action on the deformation parameters modulo $\mathfrak m^2$. To compute $g_*(u)$ to the same precision, we also need $a_n$.

## Details

### Explanation {.explanation}

Consider the identity $h_g([p]_{g_*F}(x))=[p]_F(h_g(x))$ through degree $q$, working modulo $\mathfrak m^2$. In this range we can write $[p]_F(x)$ as the ordinary sum $px+\sum_{i=1}^{n-1}u_ix^{p^i}+x^q$, since each mixed term either contains two factors in $\mathfrak m$ or has degree greater than $q$.

On the left, for the same reason, only the linear term of $h_g$ contributes. On the right we can replace $h_g$ by its reduction $g$ in each term multiplied by $p$ or a parameter. Through degree $q$ we have $g(x)=\sum_{j=0}^n a_j x^{p^j}$ as an ordinary sum, since the mixed terms of the Honda law start in total degree $q$ and the summands have distinct degrees.

It remains to include $h_g(x)^q$, whose coefficient of $x^q$ is $t_0(g)^q\equiv[a_0]\pmod{\mathfrak m^2}$. Comparing coefficients of $x^{p^i}$ for $1\le i<n$ gives the formula for $g_*(u_i)$, and comparing coefficients of $x^q$ gives the formula for $t_0(g)$.

### Example. A strict automorphism at height two

For $g=1+S$,
$$
g_*(u_1)\equiv u_1+p,\qquad
g_*(u)\equiv(1+u_1)u\pmod{(p,u_1)^2}.
$$
Modulo $p$ the [transformation of $u_1$](#reference/morava-stabilizer-actions?at=en-invariant-ideals) is $g_*(u_1)=t_0(g)^{p-1}u_1$. Since $t_0(g)\equiv1+u_1\pmod{(p,u_1^2)}$, we obtain one more term in the action on $u_1$,
$$
g_*(u_1)\equiv u_1-u_1^2\pmod{(p,u_1^3)}.
$$

At $p=3$ the [eighth roots of unity and Frobenius](#reference/morava-stabilizer-actions?at=en-teichmuller-action) fix $u^{-8}$, but $g_*(u^{-8})\equiv(1+u_1)u^{-8}\pmod{(3,u_1^2)}$.

### Lifting one power at a time {.paragraph}

The isomorphism $h_g:g_*F\to F$ intertwines the two [Araki $p$-series](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle). This identity determines $g_*(u_i)$ and $h_g$ recursively. Modulo $\mathfrak m$ we have $g_*(u_i)=0$ for $1\le i<n$ and $h_g(x)=g(x)$.

Suppose we know $h_g$ and the $g_*(u_i)$ modulo $\mathfrak m^r$ for some $r\ge1$. Choose any lifts $U_i$ of the parameters $g_*(u_i)$ and $h$ of the series $h_g$ modulo $\mathfrak m^{r+1}$, with $h(0)=0$. Write $F_U$ for the law obtained by substituting $U_i$ for $u_i$ in $F$, and form the ordinary difference
$$
D(x)=[p]_F(h(x))-h([p]_{F_U}(x)).
$$
For each $1\le i<n$, add $[x^{p^i}]D(x)/[a_0]$ to $U_i$. With these corrected parameters, recompute $D$ and add $[x^{qj}]D(x)$ to the ordinary coefficient $[x^j]h(x)$ for each $j\ge1$. The resulting parameters and series agree with $g_*(u_i)$ and $h_g$ modulo $\mathfrak m^{r+1}$. To compute $h_g$ through degree $m\ge1$ at this stage, it suffices to know it through degree $qm$ at the preceding stage.

### Explanation {.explanation}

The corrections lie in $\mathfrak m^r/\mathfrak m^{r+1}$, so we can reduce any factor multiplying them modulo $\mathfrak m$. In particular, changing $h$ by $\delta h$ changes $D$ by $-\delta h(x^q)$, since the reduced $p$-series is $x^q$ and its derivative is zero. Thus a correction to $h$ has no effect below degree $q$.

Below degree $q$, the variation of $[p]_{F_U}(x)$ is $\sum_{i=1}^{n-1}\delta U_i x^{p^i}$. Every mixed term in that range contains two factors in $\mathfrak m$, so its variation vanishes. Since $h'([p]_{F_U}(x))$ reduces to $g'(x^q)$ with constant term $a_0$, the variation of $D$ below degree $q$ is $-a_0\sum_{i=1}^{n-1}\delta U_i x^{p^i}$. This determines the parameter corrections. Once we have made these corrections, the coefficients of $x^{qj}$ determine $\delta h$. Lubin–Tate theory guarantees the existence of a lift for which $D=0$, so the corrected parameters and series must agree with that lift.

## Sources

- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004) — Theorem 3.22, here expanded in Teichmüller digits using (3.12)
- [Davis · A computation of the action of the Morava stabilizer group on the Lubin–Tate deformation ring (2022)](https://arxiv.org/pdf/2201.08913) — (3.1)–(3.2) and (4.1), for the coordinate and the $p$-series identity
- [Lubin–Tate · Formal moduli for one-parameter formal Lie groups (1966)](https://math.bu.edu/people/jsweinst/AWS/Files/LubinTateFormalModuli.pdf) — Theorem 3.1 and Proposition 3.3, applied to $g^{-1}$ and then inverting the lift. The lifting recursion above is a deduction from existence and the $p$-series identity
