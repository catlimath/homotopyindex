---
title: 'Finite fields · The cyclotomic trace at the characteristic'
kind: Maps
browse: trace
objects: [algebraic-k-fq, tc-perfect-field]
arrows:
  - {from: algebraic-k-fq, to: tc-perfect-field, role: named}
related: [finite-field-algebraic-k]
aliases:
  - 'cyclotomic trace finite fields'
  - 'Quillen K theory finite fields p completion'
  - 'K(Fp) to TC(Fp)'
  - 'K(Fq) to TC(Fq)'
  - 'connective cover TC finite field'
names:
  - K(F_q) to TC(F_q) at the characteristic
  - K(F_p) to TC(F_p)
  - cyclotomic trace of F_p
  - cyclotomic trace of F_q
  - cyclotomic trace of a finite field completed at the characteristic
  - Algebraic K theory of F_q completed at its characteristic
  - Cofiber of the cyclotomic trace of a finite field completed at the characteristic
index:
  - term: cyclotomic trace
    principal: true
  - connective cover
  - p-completion
---

# The cyclotomic trace

## Result

Let $q=p^r$ for $p$ prime and $r\ge1$. The topological Dennis trace factors as
$$K(\mathbb F_q)\xrightarrow{\operatorname{trc}}\mathrm{TC}(\mathbb F_q)
\xrightarrow{\iota}\mathrm{TC}^-(\mathbb F_q)
\xrightarrow{\mathrm{ev}}\mathrm{THH}(\mathbb F_q).$$

The cyclotomic trace $\operatorname{trc}$ identifies $K(\mathbb F_q)_p^\wedge$ with the connective cover of $\mathrm{TC}(\mathbb F_q)_p^\wedge$. Its cofiber sequence is
$$\mathbb Z_p\simeq K(\mathbb F_q)_p^\wedge
\xrightarrow{\operatorname{trc}}\mathrm{TC}(\mathbb F_q)_p^\wedge
\longrightarrow\Sigma^{-1}\mathbb Z_p.$$ {.primary}

Choose a $\mathbb Z_p$-module generator $\epsilon\in\pi_{-1}\mathrm{TC}(\mathbb F_q)_p^\wedge$. On homotopy rings the trace is
$$\begin{aligned}\operatorname{trc}_*\colon\mathbb Z_p&\longrightarrow\Lambda_{\mathbb Z_p}(\epsilon),\qquad |\epsilon|=-1,\\ a&\longmapsto a\cdot 1.\end{aligned}$$ {.computation}

## Details

### Integral groups and completion {.explanation}

By [Quillen’s calculation](#reference/algebraic-k-finite-fields?at=finite-field-algebraic-k), every positive $K$-group has order prime to $p$, since $p\nmid q^i-1$ for $i\ge1$. Only $K_0(\mathbb F_q)\cong\mathbb Z$ survives completion, giving $\mathbb Z_p$. For example, $K_3(\mathbb F_2)\cong\mathbb Z/3$ vanishes after completion at $p=2$.

### Effect of the trace {.explanation}

The [calculation of $\mathrm{TC}$ for perfect fields](#reference/topological-hochschild-homology-discrete-rings?at=tc-perfect-fields-groups) gives $\mathbb Z_p$ in degrees $0$ and $-1$ and zero elsewhere. In particular, $\epsilon^2=0$. The trace sends the rank-one class to the unit, so it induces an isomorphism in degree zero. The cofiber has just one nonzero homotopy group, $\mathbb Z_p$ in degree $-1$.

## Sources

- [Weibel · The K-book](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.IV.pdf) — Corollary IV.1.13 gives Quillen’s calculation of the positive integral groups.
- [Hesselholt–Madsen · On the K-theory of finite algebras over Witt vectors of perfect fields](https://math.mit.edu/~larsh/papers/004/) — Theorem B and the following paragraph give the finite-field TC computation and the connective-cover comparison.
- [Clausen–Mathew–Morrow · K-theory and topological cyclic homology of henselian pairs](https://arxiv.org/html/1803.10897v2) — Example 6.8 gives the connective-cover comparison modulo all powers of p for perfect algebras and the TC groups in degrees 0 and −1.
- [Blumberg–Gepner–Tabuada · Uniqueness of the multiplicative cyclotomic trace](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BGT2.pdf) — Theorem 7.4 gives the unital multiplicative refinement of the completed cyclotomic trace.
