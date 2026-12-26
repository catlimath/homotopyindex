---
kind: Cohomology
objects: [bu, ku-periodic]
aliases:
  - '$\mathrm{KU}^0(BU)$, $\mathrm{KU}^0(BSU)$ and $\mathrm{KU}^0(BSp)$'
  - '$K^0(BU)$, $K^0(BSU)$ and $K^0(BSp)$'
  - 'K^0(BU)'
  - 'stable K theory of BU, BSU and BSp'
  - 'gamma classes and restriction in rank'
related: [ku-bu-n-representation, ku-stable-bsu, bsp-general-cohomology, bu-finite-rank-cohomology]
names:
  - KU^0(BU)
  - KU^*(BU)
  - name: Adams operations on BU
    heading: Adams operations
  - name: Adams operations on Chern classes
    heading: Adams operations
  - KU cohomology of BU
  - stable gamma coordinates in K theory of BU
  - name: finite rank restriction of stable unitary gamma classes in KU cohomology
    heading: Generator conventions and restriction to finite rank
index:
  - term: gamma operations
    principal: true
  - exterior powers
  - elementary symmetric functions
crossReferenceTitle: '$\gamma$-classes and exterior powers in $\mathrm{KU}^0(BU)$'
---

# $\gamma$-classes and exterior powers

## Result

Let $\xi$ be the universal virtual bundle of rank zero on $BU$ and set $g_i=\gamma^i(\xi)$. Then
$$\mathrm{KU}^0(BU)=\mathbb Z[[g_1,g_2,\ldots]],\qquad \mathrm{KU}^1(BU)=0.$$ {.primary}
The completion is with respect to the weights $\mathrm{wt}(g_i)=i$.

## Details

### Generator conventions and restriction to finite rank

Let $V$ be the universal $n$-plane on $BU(n)$ and $\xi$ the universal rank-zero class on $BU$. Write $g_i=\gamma^i(\xi)$ and $\bar g_i=\gamma^i(V-n)$. Restriction to rank $n$ is given by
$$\begin{aligned}
s^*\colon\mathrm{KU}^0(BU)&\longrightarrow\mathrm{KU}^0(BU(n))\\
\mathbb Z[[g_1,g_2,\ldots]]&\longrightarrow\mathbb Z[[\bar g_1,\ldots,\bar g_n]]\\
g_i&\longmapsto\begin{cases}\bar g_i&i\le n,\\0&i>n.\end{cases}
\end{aligned}$$ {.computation}
For the Bott unit $u\in\pi_2\mathrm{KU}$ and the orientation $u c_1^{\mathrm{KU}}(L)=[L]-1$,
$$\bar g_i=u^ic_i^{\mathrm{KU}}(V),\qquad
[\Lambda^i V]-\binom ni=\sum_{j=1}^i\binom{n-j}{i-j}\bar g_j\qquad(1\le i\le n).$$ {.computation}

### Explanation {.explanation}

If $V$ splits as $\bigoplus_a L_a$, then $\gamma_t(V-n)=\prod_a(1+([L_a]-1)t)$. The second formula follows by comparing coefficients in
$$\sum_i[\Lambda^iV]t^i=\prod_a\bigl(1+t+([L_a]-1)t\bigr).$$
The restriction maps in degree zero are surjective, and the finite-rank odd groups vanish. The Milnor exact sequence gives the stable ring.

### Example

$$\gamma^2(V-n)=[\Lambda^2 V]-\binom n2-(n-1)([V]-n).$$

### Adams operations

Let $\psi^k\colon BU\to BU$ represent the $k$th Adams operation for $k\ge1$. Let $j\colon BT^n\to BU$ classify $\bigoplus_{a=1}^n L_a-n$, where $L_a$ is the line from the $a$th factor of $(\mathbb{CP}^\infty)^n$. In the coordinates $y_a=[L_a]-1$ and $g_i=\gamma^i(\xi)$ for the universal rank-zero class $\xi$,
$$\begin{aligned}
(\psi^k j)^*\colon\mathrm{KU}^0(BU)&\longrightarrow\mathrm{KU}^0(BT^n)\\
\mathbb Z[[g_1,g_2,\ldots]]&\longrightarrow\mathbb Z[[y_1,\ldots,y_n]]\\
g_i&\longmapsto e_i\bigl((1+y_1)^k-1,\ldots,(1+y_n)^k-1\bigr).
\end{aligned}$$ {.computation}
For complex-oriented $E$ with $x_a=c_1^E(L_a)$,
$$\begin{aligned}
(\psi^k j)^*\colon E^*(BU)&\longrightarrow E^*(BT^n)\\
E^*[[c_1,c_2,\ldots]]&\longrightarrow E^*[[x_1,\ldots,x_n]]\\
c_i&\longmapsto e_i\bigl([k]_E(x_1),\ldots,[k]_E(x_n)\bigr).
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The [Adams operation](#reference/k-theory-adams-operations?at=ku-adams-bundles) sends $\bigoplus_{a=1}^n L_a-n$ to $\sum_a(L_a^{\otimes k}-1)$. The [tensor-power formula](#reference/cohomology-cp?at=cp-general-cohomology) gives each new Chern root.

## Sources

- [Adams operations and K-theory of projective spaces](https://sites.math.duke.edu/~kgw/8803_Stable/L16_Adams_operations.pdf) — Lecture 16, Theorem 1.1(2) and Theorem 2.1 for Adams operations and the ring; the exterior-power formula uses the defining exterior-power series.

- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — Propositions 4.2 and 6.1(i)–(ii): completion for compact groups and the torus and unitary representation rings. The stable rings here are obtained from finite ranks, not by applying the compact-group theorem at infinite rank.
- [Conrad · Representation ring and algebraicity of compact Lie groups](https://math.stanford.edu/~conrad/210CPage/handouts/repring.pdf) — Example 1.1, Proposition 2.1 and Corollary 2.2: exterior-power generators and restriction to Weyl-invariant characters. The rank-compatible coordinates follow by expanding those characters as above.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, (2.3), (2.9), and Lemma 4.3, for the orientation and Chern classes. Part III, Proposition 8.1, for the Milnor exact sequence.
- [Fok · Adams operations on the twisted K-theory of compact Lie groups (preprint, 2024)](https://arxiv.org/pdf/2110.09644v3#page=11) — §3, opening paragraph on p. 11, for the splitting formula on complex vector bundles, forgetting the group action.
