---
kind: Cohomology
objects: [bsu, ku-periodic]
aliases:
  - 'K^0(BSU)'
  - 'stable KU of BSU'
related: [ku-bsu-bsp-exterior-powers, ku-stable-classifying, bsp-general-cohomology, bsu-general-cohomology]
names:
  - KU^0(BSU)
  - KU cohomology of BSU
  - stable gamma coordinates for BSU
  - name: restriction of stable KU gamma classes to BSU(n)
    heading: Generator conventions and restriction to finite rank
index:
  - term: gamma operations
    principal: true
  - exterior powers
  - determinant line bundle
---

# $\mathrm{KU}^0(BSU)$ in $\gamma$-classes

## Result

Let $\xi$ be the universal virtual bundle of rank zero on $BSU$ and put $g_i=\gamma^i(\xi)$. Then
$$\begin{aligned}
\mathrm{KU}^0(BSU)&=\mathbb Z[[g_2,g_3,\ldots]],&\mathrm{KU}^1(BSU)&=0,\\
g_1&=-\sum_{j\ge2}g_j.
\end{aligned}$$ {.primary}
The completion is with respect to the weights $\mathrm{wt}(g_i)=i$.

## Details

### Explanation {.explanation}

In the [$\gamma$-classes on $BU$](#reference/cohomology-bu?at=ku-stable-classifying), $[\det\xi]=1+\sum_{j\ge1}g_j$. Indeed, on a sum of lines minus its rank, $\gamma_t(\xi)=\prod_a(1+([L_a]-1)t)$ and evaluation at $t=1$ gives the determinant. The identity holds at every finite rank, where $g_j=0$ above the rank. Passing to the inverse limit and setting $[\det\xi]=1$ gives the formula for $g_1$.

### Generator conventions and restriction to finite rank

Let $V$ be the universal $n$-plane on $BSU(n)$ and $\xi$ the universal rank-zero class on $BSU$. Write $g_i=\gamma^i(\xi)$ and $\bar g_i=\gamma^i(V-n)$. Restriction to rank $n$ is given by
$$\begin{aligned}
s^*\colon\mathrm{KU}^0(BSU)&\longrightarrow\mathrm{KU}^0(BSU(n))\\
\mathbb Z[[g_2,g_3,\ldots]]&\longrightarrow\mathbb Z[[\bar g_2,\ldots,\bar g_n]]\\
g_i&\longmapsto\begin{cases}\bar g_i&i\le n,\\0&i>n.\end{cases}
\end{aligned}$$ {.computation}
For the Bott unit $u\in\pi_2\mathrm{KU}$ and the orientation $u c_1^{\mathrm{KU}}(L)=[L]-1$,
$$\bar g_i=u^ic_i^{\mathrm{KU}}(V),\qquad
[\Lambda^i V]-\binom ni=\sum_{j=1}^i\binom{n-j}{i-j}\bar g_j\qquad(1\le i\le n).$$ {.computation}

### Explanation {.explanation}

This is the [change of generators on $BU(n)$](#reference/cohomology-bu?at=ku-stable-classifying) restricted to $BSU(n)$. At $i=n$ the left side is $[\det V]-1=0$.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — Propositions 4.2 and 6.1(i)–(ii): completion for compact groups and the torus and unitary representation rings. The stable rings here are obtained from finite ranks, not by applying the compact-group theorem at infinite rank.
- [Conrad · Representation ring and algebraicity of compact Lie groups](https://math.stanford.edu/~conrad/210CPage/handouts/repring.pdf) — Example 1.1, Proposition 2.1 and Corollary 2.2: exterior-power generators and restriction to Weyl-invariant characters. The rank-compatible coordinates follow by expanding those characters as above.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, Proposition 8.1: Milnor exact sequence for the union of the finite-rank spaces.
