---
kind: Homotopy groups
objects: [bp, mu, bp-truncated, johnson-wilson]
related: [ln-cech, height-localization, bp-module-localization]
names:
  - name: L_1 BP/p
    heading: Example. $\mathrm{BP}/I_n$
  - name: L1 BP/p
    heading: Example. $\mathrm{BP}/I_n$
  - name: L1(BP/p)
    heading: Example. $\mathrm{BP}/I_n$
  - name: L2 BP/p
    heading: Example. $\mathrm{BP}/I_n$
  - name: L_2 BP/p
    heading: Example. $\mathrm{BP}/I_n$
  - L1 torsion
  - name: L_n BP/I_n
    heading: Example. $\mathrm{BP}/I_n$
  - E(n) localization of torsion modules
  - name: L_n BP⟨m⟩
    heading: Example. $\mathrm{BP}\langle m\rangle$
  - name: L_n BP<1>
    heading: Example. $\mathrm{BP}\langle m\rangle$
  - I_n torsion
---

# When $L_n$-localization amounts to inverting $v_n$

## Result

Let $n\ge1$ and let $M$ be a $p$-local $\mathrm{MU}$-module. If $\pi_*M$ is $I_n$-torsion, i.e., each element is annihilated by some power of $I_n=(p,v_1,\ldots,v_{n-1})$, then $L_{n-1}M\simeq0$. Thus the bottom row of the [pullback](#reference/ln-localization?at=ln-cech) vanishes and $L_nM\simeq M[v_n^{-1}]$.

Write $v_0=p$. If any one of $p,v_1,\ldots,v_n$ already acts invertibly on $\pi_*M$, then $M$ is $L_n$-local.
$$\begin{array}{c|c|c}
\pi_*M& L_nM & \text{Image of }x\\ \hline
v_i\text{ invertible},\ i\le n & M & x\\
I_n\text{-torsion}&M[v_n^{-1}]&x/1\\
I_{n+1}\text{-torsion}&0&0
\end{array}$$ {.primary}

## Details

### Explanation {.explanation}

If $\pi_*M$ is $I_n$-torsion, every term of the Čech diagram for $L_{n-1}M$ vanishes. Conversely, for $i<n$ we have $(L_{n-1}M)[v_i^{-1}]\simeq M[v_i^{-1}]$, since after inverting $v_i$ all the maps adjoining $i$ in the diagram are equivalences. Thus if $L_{n-1}M\simeq0$, each element of $\pi_*M$ is killed by some power of each of $p,v_1,\ldots,v_{n-1}$, hence by a power of $I_n$.

### Example. $\mathrm{BP}/I_n$

Let $\mathrm{BP}/I_n$ be the iterated cofiber of $p,v_1,\ldots,v_{n-1}$ on $\mathrm{BP}$. The localization map induces
$$\begin{aligned}
\pi_*(\mathrm{BP}/I_n)&\longrightarrow\pi_*L_n(\mathrm{BP}/I_n)\\
\mathbb F_p[v_n,v_{n+1},\ldots]&\hookrightarrow
\mathbb F_p[v_n^{\pm1},v_{n+1},\ldots]\\
v_i&\longmapsto v_i\qquad(i\ge n).
\end{aligned}$$

At the next height we must also invert $v_{n+1}$ and glue. For instance, with $M=\mathrm{BP}/p$,
$$L_2M\simeq M[v_1^{-1}]\times_{M[v_1^{-1},v_2^{-1}]}M[v_2^{-1}].$$

### Example. $\mathrm{BP}\langle m\rangle$

For $\mathrm{BP}\langle m\rangle_*=\mathbb Z_{(p)}[v_1,\ldots,v_m]$, inverting any $v_i$ with $i>m$ gives zero. Thus the chromatic tower is constant from height $m$ onwards. For $0\le m<n$,
$$L_n\mathrm{BP}\langle m\rangle\simeq L_m\mathrm{BP}\langle m\rangle,\qquad
L_{K(n)}\mathrm{BP}\langle m\rangle\simeq0.$$
For instance, $L_1\mathbb Z_{(p)}\simeq\mathbb Q$ while $L_{K(1)}\mathbb Z_{(p)}\simeq0$.

## Sources

- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — deductions from Propositions 3.4(1) and 3.7.
- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — Definition 1.11 and §1.5 for the truncation of $\mathrm{BP}$.
