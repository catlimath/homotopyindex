---
kind: Homotopy groups
objects: [bp, mu, johnson-wilson]
crossReferenceTitle: '$L_n$-localization of $\mathrm{MU}$-modules'
names:
  - name: L1M
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: Computing homotopy groups of L1M
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: Computing homotopy groups from the pullback
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: The height-one pullback
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: Height one pullback examples
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: L_1 of BP modules
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: L_1 of MU modules
    heading: Computing $\pi_*L_1M$ from the pullback
  - name: E(1) localization of BP modules
    heading: Computing $\pi_*L_1M$ from the pullback
  - L_n of BP modules
  - L_n of MU modules
  - E(n) localization of BP modules
  - Localization of BP modules
  - E(n) localization of MU modules
  - Inverting v_n
  - name: Čech spectral sequence
    heading: The Čech complex
  - name: Cech localization of BP modules
    heading: The Čech complex
  - name: Čech complex
    heading: The Čech complex
  - name: Cech complex for MU modules
    heading: The Čech complex
---

# $L_n$-localization of $\mathrm{MU}$-modules

## Result

For a $p$-local $\mathrm{MU}$-module $M$, we can compute the entire chromatic tower by successively inverting $p,v_1,v_2,\ldots$ and gluing. Starting with $L_0M=M[1/p]$, at each height $n\ge1$ we have a homotopy pullback
$$\begin{array}{ccc}
L_nM&\longrightarrow&M[v_n^{-1}]\\
\big\downarrow&&\big\downarrow\\
L_{n-1}M&\longrightarrow&(L_{n-1}M)[v_n^{-1}].
\end{array}$$ {.primary}
Here we regard the Hazewinkel generator $v_n\in\pi_{2(p^n-1)}\mathrm{BP}$ as an element of $\pi_*\mathrm{MU}_{(p)}$ via $\mathrm{BP}\to\mathrm{MU}_{(p)}$ (see [Quillen idempotent](#reference/complex-bordism?at=mu-bp-quillen)). In particular, the formula applies to $\mathrm{BP}$-modules.

The map from this square to the [chromatic fracture square](#reference/ln-localization?at=chromatic-fracture) is given in the upper right corner by [completion at $(p,v_1,\ldots,v_{n-1})$](#reference/kn-localization?at=bp-module-localization),
$$M[v_n^{-1}]\longrightarrow\bigl(M[v_n^{-1}]\bigr)^\wedge_{(p,v_1,\ldots,v_{n-1})}\simeq L_{K(n)}M.$$

## Details

### Computing $\pi_*L_1M$ from the pullback {.explanation}

For a $p$-local $\mathrm{MU}$-module $M$, the pullback at height one is
$$L_1M\simeq M[1/p]\times_{M[1/p,1/v_1]}M[1/v_1].$$
Put $A=\pi_*M$ and let
$$\begin{aligned}
d\colon A[1/p]\oplus A[1/v_1]&\longrightarrow A[1/p,1/v_1]\\
(a,b)&\longmapsto b/1-a/1.
\end{aligned}$$
The long exact sequence of the pullback gives
$$0\to\operatorname{coker}d_{q+1}\longrightarrow\pi_qL_1M\longrightarrow\ker d_q\to0.$$
If $\pi_*M$ is concentrated in even degrees, this gives $\ker d_q$ in even degrees and $\operatorname{coker}d_{q+1}$ in odd degrees.

### The Čech complex

For a $p$-local $\mathrm{MU}$-module $M$, we can equivalently invert $p,v_1,\ldots,v_n$ separately and glue the resulting localizations. Writing $v_0=p$, we have
$$L_nM\simeq\lim_{\varnothing\ne S\subseteq\{0,\ldots,n\}}
M[v_i^{-1}\mid i\in S].$$
For $S\subseteq S'$ the map inverts the remaining $v_i$ for $i\in S'\setminus S$. The localization map $M\to L_nM$ is induced by the maps from $M$ to each term.

The associated Čech spectral sequence is
$$E_2^{s,t}=\check H^s_{(p,v_1,\ldots,v_n)}(\pi_*M)_t\Longrightarrow\pi_{t-s}L_nM.$$

Here $\check H^s$ denotes the cohomology of the following complex in degrees $0\le s\le n$.
$$\begin{gathered}
\check C^s=\bigoplus_{0\le i_0<\cdots<i_s\le n}
(\pi_*M)[v_{i_0}^{-1},\ldots,v_{i_s}^{-1}],\\
(dx)_{i_0\ldots i_{s+1}}=\sum_{j=0}^{s+1}(-1)^j
x_{i_0\ldots\widehat{i_j}\ldots i_{s+1}}/1.
\end{gathered}$$
In particular, $\check C^0=\bigoplus_{i=0}^n(\pi_*M)[v_i^{-1}]$. The filtration is finite, with $\operatorname{gr}^s\pi_qL_nM\cong E_\infty^{s,q+s}$.

### Explanation {.explanation}

The subsets not containing $n$ give the diagram for $L_{n-1}M$. Adjoining $n$ to each of them inverts $v_n$ throughout this diagram. Since inverting $v_n$ preserves finite limits, the new limit is $(L_{n-1}M)[v_n^{-1}]$. The remaining term, indexed by $\{n\}$, maps to this limit, giving the pullback above.

## Sources

- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Proposition 3.4(1) for $\mathrm{MU}$-modules. The recursive pullback follows by separating the subsets containing $n$.
- [Barthel–Heard–Valenzuela · Local duality in algebra and topology (preprint, 2015)](https://arxiv.org/pdf/1511.03526v3) — Definition 3.2, Theorem 3.7, Proposition 3.19(3), Remark 6.22, and Theorem 6.23(1) with $n+1$ in place of $n$.
