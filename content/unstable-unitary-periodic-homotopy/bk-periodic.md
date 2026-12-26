---
kind: Homotopy groups
objects: [sphere]
related: [finite-type-localization, bk-infinite-loops]
names:
  - Bousfield–Kuhn functor
  - unstable v_n periodic homotopy with coefficients
  - telescopic functor
index:
  - term: Bousfield–Kuhn functor
    principal: true
  - periodic self-map
---

# $v_n$-periodic homotopy and $\Phi_n X$

## Result

Let $V$ be a finite pointed $p$-local complex of type $n$ with a $v_n$-self-map $v\colon\Sigma^d V\to V$, $d>0$. Given a map $f\colon\Sigma^q V\to X$, we can form a family of maps into $X$ by precomposing with suspensions of $v$.
$$\begin{aligned}
[\Sigma^q V,X]_*&\xrightarrow{v^*}[\Sigma^{q+d}V,X]_*\xrightarrow{v^*}\cdots\\
[f]&\longmapsto[f\circ\Sigma^q v].
\end{aligned}$$
The Bousfield–Kuhn spectrum $\Phi_n X$ is [$T(n)$-local](#reference/lnf-and-tn-localization?at=finite-type-localization) and represents the resulting $v_n$-periodic homotopy groups with coefficients in $V$.
$$[\Sigma^q\Sigma^\infty V,\Phi_n X]\cong\varinjlim_j[\Sigma^{q+jd}V,X]_*.$$ {.primary}
Here the left side consists of maps of spectra. On the right we start with $j$ large enough that $q+jd\ge 0$. Two representatives give the same class if their images agree after sufficiently many iterations of $v^*$. In particular, $f$ represents zero if and only if $f\circ\Sigma^q v^j$ is null for some $j$.

The functor $\Phi_n$ takes fiber sequences of pointed spaces to fiber sequences of spectra. In particular, $\Phi_n(\Omega X)\simeq\Omega\Phi_n X$.

## Details

### Example. Eilenberg–MacLane spaces

For an abelian group $A$ and $r\ge 0$ we have $\Phi_n K(A,r)\simeq 0$. Indeed, for each $q$ the groups in the colimit are $\widetilde H^{r-q-jd}(V;A)$, which vanish for $j$ sufficiently large. More generally $\Phi_n$ vanishes on every truncated space.

For a nonzero class in the colimit, see [maps from Moore spaces to $SU$](#reference/unstable-unitary-periodic-homotopy?at=v1-stable-su&heading=Example.+Maps+from+Moore+spaces+to+%24SU%24).

## Sources

- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Theorem 1.1 and the construction just above it for the coefficient groups, Lemmas 8.4–8.6 for detection and preservation of pullbacks.
