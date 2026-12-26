---
kind: Duality
objects: [ku-periodic, ko-periodic]
related: [ko-anderson, ku-ko-coefficients]
names:
  - 'Periodic $K$-theory'
  - Trace classes for Anderson duality in K theory
  - Anderson dual of KU
index:
  - Anderson duality
  - Bott periodicity
---

# $\mathrm{KU}$ and $\mathrm{KO}$

## Result

For periodic complex and real $K$-theory there are module equivalences
$$\mathrm{KU}\xrightarrow{\sim} I_{\mathbb Z}\mathrm{KU},\qquad \Sigma^4\mathrm{KO}\xrightarrow{\sim} I_{\mathbb Z}\mathrm{KO}.$$ {.primary}
Let $u\in\mathrm{KU}_2$ and $\beta\in\mathrm{KO}_8$ be the [Bott classes](#reference/periodic-topological-k-theory?at=ku-ko-coefficients) with $c(\beta)=u^4$, and let $\alpha=r(u^2)\in\mathrm{KO}_4$, where $c$ and $r$ denote complexification and realification. Under the identifications $[\mathrm{KU},I_{\mathbb Z}]\cong\operatorname{Hom}(\mathrm{KU}_0,\mathbb Z)$ and $[\Sigma^4\mathrm{KO},I_{\mathbb Z}]\cong\operatorname{Hom}(\mathrm{KO}_{-4},\mathbb Z)$, the traces defining these equivalences are
$$\begin{aligned}
\mathrm{KU}_0&\longrightarrow\mathbb Z,& 1&\longmapsto1,\\
\mathrm{KO}_{-4}&\longrightarrow\mathbb Z,&\alpha\beta^{-1}&\longmapsto1.
\end{aligned}$$

## Details

### Complex $K$-theory {.paragraph}

The Bott powers $u^i$ and $u^{-i}$ pair to $1$. More generally, for any spectrum $X$ we have
$$0\to\operatorname{Ext}^1_{\mathbb Z}(\mathrm{KU}_{q-1}(X),\mathbb Z)\to\mathrm{KU}^q(X)\to\operatorname{Hom}(\mathrm{KU}_q(X),\mathbb Z)\to0.$$

### Real $K$-theory {.paragraph}

The [shift by four](#reference/periodic-topological-k-theory?at=ko-anderson) pairs $\beta^i$ with $\alpha\beta^{-i-1}$. The torsion classes are accounted for by the $\operatorname{Ext}^1$ term. For instance, $\mathrm{KO}_1=\mathbb Z/2\{\eta\}$ and $\operatorname{Hom}(\mathrm{KO}_2,\mathbb Z)=0$, so
$$\mathbb Z/2\{\eta^2\beta^{-1}\}=\mathrm{KO}_{-6}\cong\pi_{-2}I_{\mathbb Z}\mathrm{KO}\cong\operatorname{Ext}^1_{\mathbb Z}(\mathrm{KO}_1,\mathbb Z).$$
Under $\operatorname{Ext}^1_{\mathbb Z}(\mathrm{KO}_1,\mathbb Z)\cong\operatorname{Hom}(\mathrm{KO}_1,\mathbb Q/\mathbb Z)$, the generator corresponds to $\eta\mapsto 1/2$.

## Sources

- [Davies · Constructing and calculating Adams operations on dualisable topological modular forms (preprint, 2021)](https://arxiv.org/pdf/2104.13407#page=23) — Definitions 2.4 and 2.6, (2.5) and Example 2.7 for the functionals and module equivalences.
- [Heard–Stojanoska · K-theory, reality, and duality (preprint, 2014)](https://arxiv.org/pdf/1401.2581) — Discussion after Proposition 2.2 and Theorem 8.1. The torsion pairing follows from the coefficient sequence.
