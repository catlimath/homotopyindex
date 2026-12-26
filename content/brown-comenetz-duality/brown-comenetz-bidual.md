---
kind: Duality
objects: [sphere, moore]
names:
  - Brown Comenetz double dual of the sphere
  - Brown Comenetz biduality
index:
  - profinite completion
---

# The double dual

## Result

If each $\pi_q E$ is finitely generated, the evaluation map $E\to I^2 E$ induces profinite completion in each degree.
$$\pi_q E\longrightarrow\pi_q I^2 E\cong\varprojlim_{m\ge1}\pi_q E/m\pi_q E,$$ {.primary}
where the positive integers are ordered by divisibility. In particular, $E\simeq I^2 E$ if every $\pi_q E$ is finite.

For example, each $\pi_q(\mathbb S/p)$ is finite, so $\mathbb S/p\to I^2(\mathbb S/p)$ is an equivalence. The sphere itself is also a finite spectrum, but in degree zero its evaluation map is
$$\mathbb Z\longrightarrow\prod_{\ell\ \mathrm{prime}}\mathbb Z_\ell,\qquad a\longmapsto(a)_\ell.$$

## Sources

- [Christensen–Strickland · Phantom maps and homology theories (preprint, 1998)](https://arxiv.org/pdf/math/9802008#page=8) — Definition 3.11, Corollary 3.13, and the proof of Proposition 4.17. Finiteness for $\mathbb S/p$ follows from the cofiber sequence and finite generation of the stable stems.
