---
kind: Maps
browse: trace
objects: [tc-perfect-field, tc-minus-perfect-field, algebraic-k-fq]
arrows:
  - {from: tc-perfect-field, to: tc-minus-perfect-field, role: named}
  - {from: algebraic-k-fq, to: tc-minus-perfect-field, role: named}
names:
  - TC(F_q) to TC^-(F_q)
  - TC(F_p) to TC^-(F_p)
  - K(F_q) to TC^-(F_q)
  - K(F_p) to TC^-(F_p)
  - negative trace of a finite field
related: [tc-perfect-fields-groups, tc-minus-tp-perfect-fields]
---
# $\mathrm{TC}(\mathbb F_q)\to\mathrm{TC}^-(\mathbb F_q)$

## Result

Let $q=p^r$ and write $W(\mathbb F_q)$ for the ring of $p$-typical Witt vectors. All spectra in this section are $p$-complete. The map $\iota$ exhibits $\mathrm{TC}(\mathbb F_q)$ as the homotopy equalizer of the [canonical map and Frobenius](#reference/topological-hochschild-homology-discrete-rings?at=tc-minus-tp-perfect-fields)
$$\mathrm{TC}^-(\mathbb F_q)\overset{\operatorname{can}}{\underset{\varphi}{\rightrightarrows}}\mathrm{TP}(\mathbb F_q).$$

With $|\epsilon|=-1$, $|u|=2$, and $|v|=-2$, the induced map is
$$\begin{aligned}
\iota_*\colon\Lambda_{\mathbb Z_p}(\epsilon)&\longrightarrow W(\mathbb F_q)[u,v]/(uv-p)\\
a+b\epsilon&\longmapsto a.
\end{aligned}$$ {.primary}

Here $\mathbb Z_p=W(\mathbb F_p)\subset W(\mathbb F_q)$. The composite with the cyclotomic trace is
$$\begin{aligned}
(\iota\circ\operatorname{trc})_*\colon \pi_*(K(\mathbb F_q)_p^\wedge)&\longrightarrow\pi_*\mathrm{TC}^-(\mathbb F_q)_p^\wedge\\
\mathbb Z_p&\hookrightarrow W(\mathbb F_q)[u,v]/(uv-p),\qquad a\longmapsto a.
\end{aligned}$$ {.computation}

## Details

### Explanation {.explanation}

The two maps to $\mathrm{TP}$ induce the identity and the Witt Frobenius $F$ in degree zero. Thus $\pi_0\mathrm{TC}(\mathbb F_q)_p^\wedge=\ker(1-F)=\mathbb Z_p$ inside $W(\mathbb F_q)$. The class $\epsilon$ maps to zero because $\mathrm{TC}^-$ has no odd homotopy groups here.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology](https://arxiv.org/abs/1707.01799) — Proposition II.1.9 and Lemma II.4.2 give the fiber of $\operatorname{can}-\varphi$ after completion.
- [Bhatt–Morrow–Scholze · Topological Hochschild homology and integral p-adic Hodge theory](https://arxiv.org/abs/1802.03261) — Propositions 6.2–6.3 compute the two maps and the graded rings for perfectoid rings, here specialized to a finite field.
- [Hesselholt–Madsen · On the K-theory of finite algebras over Witt vectors of perfect fields](https://math.mit.edu/~larsh/papers/004/) — Theorem B and the following paragraph give the connective-cover comparison.
