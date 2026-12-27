---
kind: Maps
objects: [sphere, moore, ku-periodic, hz]
related: [arithmetic-localization, ku-localizations, telescopic-localization]
crossReferenceTitle: 'Homotopy groups of the $p$-completion'
names:
  - Homotopy groups of the $p$-completion
  - name: p-completion of Eilenberg MacLane spectra
    heading: Example. Eilenberg–MacLane spectra
  - name: p-completion of the Prüfer group spectrum
    heading: Example. The Prüfer group
  - p-completion of homotopy groups
  - Derived p-completion of homotopy groups
  - p-completion of spectra
  - Homotopy groups of p-completion
  - name: p compl of KU
    heading: Example. $\mathrm{KU}$
  - name: p-completion of KU
    heading: Example. $\mathrm{KU}$
---

# $p$-completion

## Answer

For a spectrum $X$ with each $\pi_q X$ finitely generated over $\mathbb Z$ or $\mathbb Z_{(p)}$, completion gives ordinary $p$-adic completion in each degree.

## Result

Both $p$-localization and rationalization commute with taking homotopy groups. For $p$-completion the analogous statement can fail even for Eilenberg–MacLane spectra.

For a spectrum $X$ and a prime $p$, write
$$X^\wedge_p=L_{\mathbb S/p}X,\qquad \mathbb S/p=\operatorname{cofib}(p\colon\mathbb S\to\mathbb S).$$
If each $\pi_q X$ is finitely generated over $\mathbb Z$ or $\mathbb Z_{(p)}$, then $\pi_q(X^\wedge_p)$ is the ordinary $p$-adic completion of $\pi_q X$. Explicitly, the completion map induces
$$\begin{aligned}
\pi_q X&\longrightarrow\pi_q(X^\wedge_p)\cong\varprojlim_{r\ge1}\pi_q X/p^r\pi_q X\\
x&\longmapsto(x\bmod p^r)_r.
\end{aligned}$$ {.primary}
Equivalently, under the same hypothesis, $\pi_q(X^\wedge_p)\cong\pi_q X\otimes_{\mathbb Z}\mathbb Z_p$ and $x\mapsto x\otimes1$.

## Details

### The exact sequence for arbitrary spectra {.explanation}

Without the finiteness hypothesis, $\pi_q(X^\wedge_p)$ can also depend on $\pi_{q-1}X$. Writing $\mathbb Z/p^\infty=\mathbb Z[1/p]/\mathbb Z$ for the Prüfer group, we have a natural short exact sequence
$$0\to\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/p^\infty,\pi_q X)
\to\pi_q(X^\wedge_p)
\to\operatorname{Hom}_{\mathbb Z}(\mathbb Z/p^\infty,\pi_{q-1}X)\to0.$$
For finitely generated $\mathbb Z$- or $\mathbb Z_{(p)}$-modules the $\operatorname{Hom}$ term vanishes and $\operatorname{Ext}^1$ gives ordinary $p$-adic completion.

### Example. $\mathrm{KU}$

Let $u\in\pi_2\mathrm{KU}$ be the Bott class. The completion map induces
$$\begin{aligned}
\pi_*\mathrm{KU}&\longrightarrow\pi_*(\mathrm{KU}^\wedge_p)\\
\mathbb Z[u^{\pm1}]&\longrightarrow\mathbb Z_p[u^{\pm1}]\\
u&\longmapsto u.
\end{aligned}$$

### Example. Eilenberg–MacLane spectra

For the Eilenberg–MacLane spectra of $\mathbb Z$ and $\mathbb Q$, we have $\mathbb Z^\wedge_p\simeq\mathbb Z_p$ and $\mathbb Q^\wedge_p\simeq0$. The latter follows since multiplication by $p$ on $\mathbb Q$ is an equivalence.

### Example. The Prüfer group

The Prüfer group $\mathbb Z/p^\infty=\mathbb Z[1/p]/\mathbb Z$ is divisible, so its ordinary $p$-adic completion is zero. The $p$-completion of its Eilenberg–MacLane spectrum, however, is
$$(\mathbb Z/p^\infty)^\wedge_p\simeq\Sigma\mathbb Z_p.$$
The only nonzero homotopy group is now in degree one.
$$\pi_1\big((\mathbb Z/p^\infty)^\wedge_p\big)\cong
\operatorname{End}(\mathbb Z/p^\infty)\cong\mathbb Z_p.$$

### Explanation {.explanation}

In the exact sequence for $p$-completion, the $\operatorname{Ext}^1$ term vanishes since a divisible abelian group is injective. Thus the only contribution is $\operatorname{Hom}(\mathbb Z/p^\infty,\pi_0 X)$ in degree one, where $X$ is the Eilenberg–MacLane spectrum of $\mathbb Z/p^\infty$.

An endomorphism of $\mathbb Z/p^\infty$ restricts to multiplication by $a_r\in\mathbb Z/p^r$ on the subgroup of order $p^r$. These restrictions determine the endomorphism, and every family with $a_{r+1}\equiv a_r\bmod p^r$ defines one. Thus
$$\operatorname{End}(\mathbb Z/p^\infty)\cong\varprojlim_r\mathbb Z/p^r=\mathbb Z_p.$$

## Sources

- [Barthel–Bousfield · On the comparison of stable and unstable p-completion (preprint, 2017)](https://arxiv.org/pdf/1712.07633) — Proposition 2.1 and Theorem 2.6(2) for the exact sequence. For finitely generated groups the torsion tower is pro-zero.
- [Strickland · Arithmetic localisation and completion of spectra (preprint, 2024)](https://arxiv.org/pdf/2412.09361) — §5, especially 5.1–5.3 and 5.11–5.14(e), for the unit and derived functors. The calculation for the Prüfer group follows by evaluating the two terms of the sequence.
