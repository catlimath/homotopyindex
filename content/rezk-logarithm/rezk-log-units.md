---
kind: Operations
objects: [kn, ku-units]
related: [units-localization, bk-infinite-loops]
names:
  - logarithm on the spectrum of units
  - Rezk logarithm on gl1
  - name: ordinary rational logarithm
    heading: Example. The ordinary rational logarithm
  - name: height zero logarithm
    heading: Example. The ordinary rational logarithm
index:
  - term: Rezk logarithm
    principal: true
  - spectrum of units
  - Bousfield–Kuhn functor
---

# The logarithm on units

## Result

Let $R$ be an $\mathbb E_\infty$ ring and $X$ a space. For a prime $p$ and $n\ge 1$, **Rezk’s logarithm** induces a homomorphism
$$\begin{aligned}
\ell_{n,p}\colon R^0(X)^\times&\longrightarrow (L_{K(n)}R)^0(X)\\
xy&\longmapsto\ell_{n,p}(x)+\ell_{n,p}(y).
\end{aligned}$$ {.primary}
It is represented by the composite
$$\mathrm{gl}_1 R\longrightarrow L_{K(n)}\mathrm{gl}_1 R\xrightarrow{\ \sim\ }L_{K(n)}R.$$

For $i>0$, a class $f\in\pi_i R=\widetilde R^0(S^i)$ corresponds to the unit $1+f$ on $S^i$. Under the identification $\pi_i\mathrm{gl}_1 R\cong\pi_iR$, the logarithm sends $f$ to $\ell_{n,p}(1+f)$.

## Details

### The equivalence after localization {.explanation}

The equivalence is obtained by applying the [$K(n)$-local Bousfield–Kuhn functor](#reference/unstable-unitary-periodic-homotopy?at=bk-infinite-loops) $L_{K(n)}\Phi_n$ to the pointed map
$$\begin{aligned}
s\colon GL_1 R&\longrightarrow\Omega^\infty R\\
x&\longmapsto x-1.
\end{aligned}$$
Translation by $-1$ identifies the component of $1$ in $GL_1 R$ with the component of $0$ in $\Omega^\infty R$. The functor $\Phi_n$ depends only on the basepoint component, and
$$L_{K(n)}\Phi_n(\Omega^\infty Y)\simeq L_{K(n)}L_{T(n)}Y\simeq L_{K(n)}Y.$$

For $K(n)$-local $R$, the Bousfield–Kuhn idempotent takes a pointed map $g\colon\Omega^\infty F\to\Omega^\infty R$ to the infinite loop map induced by
$$F\longrightarrow L_{K(n)}F\xrightarrow{\,L_{K(n)}\Phi_n(g)\,} R.$$
For $g=s$ this gives $\Omega^\infty\ell_{n,p}$.

### Example. The ordinary rational logarithm

For a connected pointed CW complex $X$, the rational analogue is the ordinary logarithm on units restricting to $1$ at the basepoint. Writing $R_{\mathbb Q}$ for the rationalization of $R$, we have
$$\begin{aligned}
\ell_0\colon 1+\widetilde R^0(X)&\longrightarrow\widetilde R_{\mathbb Q}^0(X)\\
1+z&\longmapsto z-\frac{z^2}2+\frac{z^3}3-\cdots.
\end{aligned}$$
The series is finite on each skeleton of $X$. On $S^i$ for $i>0$, $z^2=0$, so $\ell_0(1+z)=z\otimes 1$.

For instance, let $R$ be rational and $t=c_1(L)$ for the tautological line on $\mathbb{CP}^\infty$. For a characteristic series $F(t)=1+at+bt^2+\cdots$ with the coefficient of $t^j$ in $\pi_{2j}R$, we obtain
$$\log F(t)=at+\left(b-\tfrac12a^2\right)t^2+\cdots.$$

## Sources

- [Rezk · Elliptic cohomology and elliptic curves, Felix Klein lectures (2015)](https://www.rezk.web.illinois.edu/felix-klein-lectures-notes.pdf#page=39) — §§5.9, 5.18–5.22, and the paragraph before Theorem 5.28 for the shift map and the idempotent.
- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2#page=4) — §§1.5, 1.7, and 3 for the construction and the map on units. Proposition 2.6 gives the ordinary logarithm on the component of $1$.
- [Ando–Hopkins–Rezk · Multiplicative orientations of KO-theory and of the spectrum of topological modular forms (preprint, 2010)](https://rezk.web.illinois.edu/koandtmf.pdf#page=8) — Lemma 3.3 and §§3.3–3.4 for characteristic series. The quadratic term follows by expansion.
- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Theorem 1.1(3) and §2 for the telescopic convention and its relation to $K(n)$-localization.
