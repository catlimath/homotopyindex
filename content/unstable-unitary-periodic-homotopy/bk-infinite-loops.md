---
kind: Homotopy groups
objects: [sphere, ku-periodic, su-group]
related: [telescopic-localization, ku-localizations, v1-stable-su]
names:
  - Bousfield–Kuhn functor on infinite loop spaces
  - Bousfield–Kuhn functor on QX
  - Bousfield–Kuhn spectrum of U
index:
  - Bott periodicity
  - infinite loop space
---

# Infinite loop spaces

## Result

If $X=\Omega^\infty Y$ is the infinite loop space of a spectrum $Y$, then
$$\Phi_n(\Omega^\infty Y)\simeq L_{T(n)}Y.$$ {.primary}
In particular, for a pointed space $Z$ and $QZ=\Omega^\infty\Sigma^\infty Z$,
$$\Phi_n QZ\simeq L_{T(n)}\Sigma^\infty Z.$$
The stabilization $Z\to QZ$ induces a map $\Phi_n Z\to L_{T(n)}\Sigma^\infty Z$. Even for an [odd sphere](#reference/unstable-unitary-periodic-homotopy?at=bk-odd-spheres), this map need not be an equivalence.

## Details

### Example. The stable unitary groups

By Bott periodicity $U\simeq\Omega^\infty\Sigma\mathrm{KU}$. The determinant gives a fiber sequence $SU\to U\to K(\mathbb Z,1)$, so the inclusion induces an equivalence $\Phi_n SU\simeq\Phi_n U$. At height one,
$$\Phi_1 SU\simeq\Phi_1 U\simeq\Sigma L_{K(1)}\mathrm{KU}\simeq\Sigma\mathrm{KU}_p^\wedge.$$
Here [$T(1)$- and $K(1)$-localization agree](#reference/lnf-and-tn-localization?at=telescopic-localization). See [the comparison with the classical $v_1$-periodic homotopy groups of $SU$](#reference/unstable-unitary-periodic-homotopy?at=v1-stable-su).

## Sources

- [Kuhn · A guide to telescopic functors (2008)](https://arxiv.org/pdf/0802.0510) — Theorem 1.1(3), Lemma 8.6, and §8.4 for infinite loop spaces, fiber sequences, and localization at height one.
- [Rognes · Topological K-theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — §§1–2, pp. 4–6, especially Theorem 2.6, for the stable unitary groups, determinant, and Bott periodicity.
- [Rognes · Galois extensions of structured ring spectra (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/rognes-memoir.pdf#page=43) — §§5.5.1–2 for complex K-theory at height one.
