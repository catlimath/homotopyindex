---
title: TC of perfect and finite fields · Homotopy groups and field inclusions
kind: Homotopy groups
browse: trace
objects:
  - tc-perfect-field
aliases:
  - TC(Fp)
  - TC(Fq)
  - TC of finite fields
  - TC of perfect fields
  - TC_-1 finite field
  - TC minus one finite field
  - Witt vector trace
  - TC of algebraically closed field
  - $\pi_*\mathrm{TC}(k)_p^\wedge$ · $\mathbb Z_p$ in degree $0$ and $\operatorname{coker}(1-F)$ in degree $-1$
names:
  - TC(F_q)
  - TC(F_p)
  - p-complete TC of finite fields
  - topological cyclic homology of perfect fields
  - name: Finite field extension F_p to F_(p^f) on pi_-1 of p-completed TC
    heading: Example. Finite and algebraically closed fields
  - name: p-complete TC of an algebraically closed field of characteristic p
    heading: Example. Finite and algebraically closed fields
index:
  - term: Witt Frobenius
    principal: true
  - Artin–Schreier–Witt map
  - Witt trace
  - cyclotomic Frobenius
crossReferenceTitle: TC of perfect and finite fields · Homotopy groups and field inclusions
---

# $\mathrm{TC}(k)$ and the cyclotomic trace

## Result

Let $k$ be a perfect field of characteristic $p$ and $F$ the Frobenius on its ring of $p$-typical Witt vectors $W=W(k)$. The spectrum $\mathrm{TC}(k)$ is already $p$-complete. With abelian groups denoting their Eilenberg–MacLane spectra, we have the following splitting as spectra

$$
\mathrm{TC}(k)\simeq \mathbb Z_p\oplus\Sigma^{-1}\bigl(W/(1-F)W\bigr).
$$ {.primary}

Here the quotient in degree $-1$ is the cokernel of $1-F$ as a map of abelian groups. The cyclotomic trace identifies $K(k)^\wedge_p$ with the connective cover $\tau_{\ge 0}\mathrm{TC}(k)\simeq \mathbb Z_p$.

## Details

### Explanation {.explanation}

We compute $\mathrm{TC}(k)$ as the fiber of $\mathrm{can}-\varphi\colon\mathrm{TC}^-(k)\to\mathrm{TP}(k)$. In terms of the [generators $u,v,\sigma$](#reference/topological-hochschild-homology-discrete-rings?at=tc-minus-tp-perfect-fields), this difference is given in degrees $2i$ and $-2i$ for $i>0$ by

$$
\begin{aligned}
au^i&\longmapsto (p^ia-F(a))\sigma^i,\\
av^i&\longmapsto (a-p^iF(a))\sigma^{-i}.
\end{aligned}
$$

Since $k$ is perfect, $F$ is invertible and we can write $p^i-F=-F(1-p^iF^{-1})$. The geometric series for the inverses of $1-p^iF^{-1}$ and $1-p^iF$ converge $p$-adically, so both displayed maps are isomorphisms. As both spectra have homotopy only in even degrees, it remains to consider $1-F$ in degree zero. By the long exact sequence, $\pi_0\mathrm{TC}(k)$ is its kernel $W(\mathbb F_p)=\mathbb Z_p$ and $\pi_{-1}\mathrm{TC}(k)$ is its cokernel.

The ring map from the connective cover $\mathbb Z_p$ makes $\mathrm{TC}(k)$ a $\mathbb Z_p$-module. Since $\mathbb Z_p$ has global dimension one, the Postnikov sequence of this module splits.

### Example. Finite and algebraically closed fields

For $k=\mathbb F_p$, the map $1-F$ is zero, so $\pi_{-1}\mathrm{TC}(\mathbb F_p)=\mathbb Z_p$. We get the same group for $k=\mathbb F_{p^r}$ via the Witt vector trace $1+F+\cdots+F^{r-1}$. Indeed, a normal basis of $k$ over $\mathbb F_p$ lifts to a $\mathbb Z_p$-basis of $W(k)$ permuted cyclically by $F$. In the cokernel of $1-F$ all these basis elements become equal, and the trace sends their common class to the sum of the basis elements, a generator of $W(k)^{F=1}=\mathbb Z_p$.

In these trace coordinates the inclusion $\mathbb F_p\hookrightarrow\mathbb F_{p^r}$ induces multiplication by $r$ on $\pi_{-1}\mathrm{TC}$, since the trace of $1$ is $r$. This map is an isomorphism exactly when $p\nmid r$.

For algebraically closed $k$, $1-F$ is surjective, so $\mathrm{TC}(k)\simeq \mathbb Z_p$.

## Sources

- [Hesselholt–Madsen · On the K-theory of finite algebras over Witt vectors of perfect fields (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HM1.pdf#page=2) — Theorem B and the surrounding discussion on p. 30, with the proof on p. 73.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=128) — Corollary IV.4.10 and its proof for the prime field, and the paragraph after Remark IV.4.17 on p. 131 for the fiber formula in characteristic $p$. The degreewise calculation here applies the same argument to $W(k)$.
