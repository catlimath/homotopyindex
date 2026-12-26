---
title: 'Coefficients of BP⟨n⟩ and the quotient by v_n'
kind: Coefficients
objects: [bp-truncated, bp, johnson-wilson]
aliases:
  - 'BP<n> coefficient ring'
  - 'BPn coefficients'
  - 'homotopy groups of truncated Brown Peterson spectra'
  - 'BP<2> homotopy groups'
related: [chromatic-coefficients, bp-hazewinkel, johnson-wilson-coefficients, bp-truncated-homology-ring, bp-truncated-quotient-endomorphisms]
names:
  - BP⟨n⟩_*
  - coefficient ring of truncated Brown Peterson theory
  - BP to BP⟨n⟩
  - homotopy groups of BP⟨n⟩
  - name: quotient map BP⟨n⟩ to BP⟨n-1⟩
    heading: Truncation by $v_n$
  - name: BP⟨1⟩ and the connective Adams summand
    heading: Heights zero and one
  - name: BP⟨0⟩
    heading: Heights zero and one
  - name: BP⟨1⟩
    heading: Heights zero and one
index:
  - Hazewinkel generators
  - truncation map
---

# The coefficients of $\mathrm{BP}\langle n\rangle$

## Result

Fix a prime $p$ and $n\ge0$. We use the $p$-local quotient by the [Hazewinkel generators](#reference/brown-peterson-coefficients?at=bp-hazewinkel) $v_i$ with $i>n$, where $|v_i|=2(p^i-1)$. Thus
$$\pi_*\mathrm{BP}\langle n\rangle\cong\mathrm{BP}_*/(v_{n+1},v_{n+2},\ldots)
\cong\mathbb Z_{(p)}[v_1,\ldots,v_n].$$ {.primary}

The quotient map is
$$\begin{aligned}
\mathrm{BP}_*&\longrightarrow\pi_*\mathrm{BP}\langle n\rangle\\
\mathbb Z_{(p)}[v_1,v_2,\ldots]&\longrightarrow\mathbb Z_{(p)}[v_1,\ldots,v_n]\\
v_i&\longmapsto\begin{cases}v_i,&1\le i\le n,\\0,&i>n.\end{cases}
\end{aligned}$$ {.computation}

## Details

### Example. Changing generators at $p=2$

The [second Araki generator](#reference/brown-peterson-coefficients?at=bp-hazewinkel) $w_2=-7v_2-4v_1^3$ maps to $-4v_1^3\ne0$ in $\pi_*\mathrm{BP}\langle1\rangle$. Killing $w_2,w_3,\ldots$ therefore gives a different kernel in $\mathrm{BP}_*$.

### Truncation by $v_n$

For $n\ge1$, the truncation map kills the last Hazewinkel generator.
$$\begin{aligned}
\pi_*\mathrm{BP}\langle n\rangle&\longrightarrow\pi_*\mathrm{BP}\langle n-1\rangle\\
\mathbb Z_{(p)}[v_1,\ldots,v_n]&\longrightarrow\mathbb Z_{(p)}[v_1,\ldots,v_{n-1}]\\
v_i&\longmapsto v_i\quad(1\le i<n),\\
v_n&\longmapsto 0.
\end{aligned}$$ {.computation}

For compatible quotient models there is a cofiber sequence of right $\mathrm{BP}\langle n\rangle$-modules
$$\Sigma^{2(p^n-1)}\mathrm{BP}\langle n\rangle\xrightarrow{v_n}\mathrm{BP}\langle n\rangle\longrightarrow\mathrm{BP}\langle n-1\rangle.$$
Inverting $v_n$ in $\pi_*\mathrm{BP}\langle n\rangle$ gives the [Johnson–Wilson coefficient ring $E(n)_*$](#reference/johnson-wilson-theory?at=johnson-wilson-coefficients).

### Heights zero and one

At every prime $p$, $\mathrm{BP}\langle0\rangle\simeq \mathbb Z_{(p)}$. As a $p$-local spectrum, $\mathrm{BP}\langle1\rangle$ is the connective Adams summand $\ell$ of $\mathrm{ku}_{(p)}$ at odd primes and $\mathrm{ku}_{(2)}$ at $p=2$. Its coefficient ring is $\mathbb Z_{(p)}[v_1]$, with $|v_1|=2(p-1)$.

## Sources

- [Antieau–Barthel–Gepner · On localization sequences in the algebraic $K$-theory of ring spectra (2018)](https://arxiv.org/pdf/1412.4041v2) — Introduction, opening display, for the ring and degrees; §4, Lemmas 4.2–4.3 and the paragraph after Remark 4.4, for the compatible quotients, cofiber, and localization.
- [Chatham–Hahn–Yuan · Wilson spaces, Snaith constructions, and elliptic orientations](https://arxiv.org/pdf/1910.04616v2) — Definition 1.11 and Remark 2.6 for the Hazewinkel quotient, and proof of Theorem 7.6, pp. 29–30, for the Adams summand and the equivalence at $p=2$.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf) — (A2.2.1)–(A2.2.2), specialized to $p=2$ and $n=1,2$, give the change of generators in the example.
