---
kind: Homotopy groups
browse: trace
title: Even torsion in THH of the connective Adams summand
aliases:
  - The even torsion modules
crossReferenceTitle: Even torsion in THH of the connective Adams summand
objects:
  - ell
  - thh-ell
names:
  - p torsion in THH(ell)
  - torsion modules of THH of the Adams summand
  - name: additive groups of the first torsion module T1 in THH of the connective Adams summand
    heading: Example. An extension at $p=2$
---

# The even torsion modules

## Result

Let $T$ denote the $p$-primary torsion in $\pi_*\mathrm{THH}(\ell)$, where $\ell_*=\mathbb Z_{(p)}[v_1]$ and $|v_1|=2p-2$. As an $\ell_*$-module, $T$ has the following decomposition into suspensions of finite modules $T_n$.

$$
\begin{gathered}
T\cong\bigoplus_{n\ge0}\bigoplus_{k=1}^{p-1}
   \Sigma^{2kp^{n+2}+2(p-1)} T_n,\\
T_0=\ell_* /(p,v_1^p).
\end{gathered}
$$ {.primary}

To present $T_n$, take a generator $g_w$ for each word $w=a_1\cdots a_r$ of length $0\le r\le n$ in the digits $0,\ldots,p-1$, including the empty word. Before suspension its degree is

$$
|g_w|=2p^2\sum_{i=1}^r a_i p^{n-i}.
$$

For words of length $n$ impose $v_1^p g_w=0$. To describe multiplication by $p$, write $g_{w0}$ for the generator obtained by appending a zero, with the convention that $g_{w0}=0$ if $r=n$. The remaining relations are

$$
p g_w-g_{w0}=
\begin{cases}
v_1^{p^{n-r+2}}g_{w'} & w=w'(p-1),\\
0 & \text{otherwise}.
\end{cases}
$$

Multiplication by $p$ appends a zero. If the last digit is $p-1$, a second term comes from deleting that digit and multiplying by the indicated power of $v_1$.

## Details

### Example. An extension at $p=2$

At $p=2$ the first copy of $T_1$ begins in degree $18$. After suspension its generators $g_\varnothing,g_0,g_1$ have degrees $18,18,26$, respectively, and the relations become

$$
\begin{aligned}
2g_\varnothing&=g_0,& 2g_0&=0,\\
2g_1&=v_1^4 g_\varnothing,&
v_1^2g_0&=v_1^2g_1=0 .
\end{aligned}
$$

Thus $v_1^4g_\varnothing$ is twice $g_1$, and the torsion in degree $26$ is cyclic of order $4$ on $g_1$. Including the [augmentation summand](#reference/thh-adams-summand?at=thh-ell-p-local-homotopy) gives

$$
\pi_{26}\mathrm{THH}(ku_{(2)})
  \cong\mathbb Z_{(2)}\oplus\mathbb Z/4 .
$$

## Sources

- [Angeltveit, Hill, and Lawson · Topological Hochschild homology of $\ell$ and $ko$ (2010)](https://arxiv.org/pdf/0710.4368#page=6) — Word presentation in §2.4, Theorem 2.8, Figure 1, and Theorem 6.10. The terminal relation is the last-digit relation for a vanishing word of length $n+1$.
