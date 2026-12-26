---
kind: Maps
browse: trace
objects: [algebraic-k-fq, thh-fq, thh-fp]
arrows:
  - {from: algebraic-k-fq, to: thh-fq, role: named}
names:
  - Dennis trace
  - topological Dennis trace of a finite field
  - Dennis trace of F_p
  - Dennis trace of F_q
  - K(F_p) to THH(F_p)
  - K(F_q) to THH(F_q)
index:
  - {term: Dennis trace, principal: true}
related: [finite-field-algebraic-k, thh-bokstedt-perfect-fields]
---
# The topological Dennis trace

## Result

Let $q=p^r$ and $|x|=2$. On integral $K$-groups the composite $\operatorname{tr}_D=\mathrm{ev}\circ\iota\circ\operatorname{trc}$ is
$$\begin{aligned}
(\operatorname{tr}_D)_*\colon K_*(\mathbb F_q)&\longrightarrow\pi_*\mathrm{THH}(\mathbb F_q)\cong\mathbb F_q[x]\\
[V]&\longmapsto\dim_{\mathbb F_q}(V)\cdot 1,\\
\alpha&\longmapsto 0\qquad(\alpha\in K_i(\mathbb F_q),\ i>0).
\end{aligned}$$ {.primary}

After $p$-completion this is the reduction $\mathbb Z_p\twoheadrightarrow\mathbb F_p$ followed by the inclusion $\mathbb F_p\hookrightarrow\mathbb F_q[x]$. In particular, the image is the prime field even when $r>1$.

## Details

### Explanation {.explanation}

The trace sends the class of the free rank-one module to $1$. By [Quillen’s calculation](#reference/algebraic-k-finite-fields?at=finite-field-algebraic-k), every nonzero positive $K$-group lies in odd degree, where $\mathrm{THH}(\mathbb F_q)$ vanishes.

## Sources

- [Blumberg–Gepner–Tabuada · Uniqueness of the multiplicative cyclotomic trace](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BGT2.pdf) — §7, in particular Theorem 7.4, for the multiplicative traces.
- [Weibel · The K-book](https://sites.math.rutgers.edu/~weibel/Kbook/Kbook.IV.pdf) — Corollary IV.1.13 gives the positive $K$-groups.
- [Krause–Nikolaus · Bökstedt periodicity and quotients of DVRs](https://arxiv.org/abs/1907.03477) — Theorem 1.1 and Proposition 2.1 give the polynomial ring over a perfect field.
