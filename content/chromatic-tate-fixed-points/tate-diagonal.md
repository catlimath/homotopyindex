---
kind: Group actions
objects: [sphere, hz, bcp]
related: [tate-cofiber]
names:
  - Tate diagonal
  - Tate construction of the sphere
  - Segal conjecture for cyclic groups of prime order
  - Tate fixed points of tensor powers
index:
  - p-completion
  - Segal conjecture
---

# The Tate diagonal

## Result

Taking Tate fixed points can also realize a familiar completion. Let $X$ be a bounded below spectrum and let $C_p$ act on $X^{\otimes p}$ by cyclically permuting the factors. The Tate diagonal exhibits $(X^{\otimes p})^{tC_p}$ as the [$p$-completion](#reference/localization-completion) of $X$,
$$\Delta_p\colon X\longrightarrow (X^{\otimes p})^{tC_p}\simeq X_p^\wedge.$$ {.primary}
In particular, since $\mathbb S^{\otimes p}\simeq\mathbb S$ with trivial action, $\mathbb S^{tC_p}\simeq\mathbb S_p^\wedge$.

## Details

### Example. The integers

For $X=\mathbb Z$ the distinction between the trivial action on $X$ and the permutation action on $X^{\otimes p}$ is essential. In spectra, with the tensor product taken over $\mathbb S$, we have
$$\pi_*(\mathbb Z^{tC_p})\cong\mathbb F_p[z^{\pm1}],\qquad
\pi_*\bigl((\mathbb Z^{\otimes p})^{tC_p}\bigr)\cong\mathbb Z_p,$$
with $|z|=-2$ in homotopy on the left and $\mathbb Z_p$ concentrated in degree zero on the right.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=70) — Definition III.1.4, Remark III.1.6, and Theorem III.1.7. The example specializes the theorem to the integers and uses the Tate cohomology calculation on p. 14.
