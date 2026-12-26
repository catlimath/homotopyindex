---
kind: Homotopy groups
objects: [sphere, hz]
related: [units-homotopy]
names:
  - name: 'The spherical group ring of the circle'
    heading: 'Example. The spherical group ring $\mathbb S[S^1]$'
  - 'The action of the Hopf maps'
  - Action of eta on the spectrum of units
  - Hopf maps on gl1
  - Square of the circle class in the spherical group ring
index:
  - Hopf invariant one
  - spherical group ring
---

# The action of the Hopf maps $\eta,\nu,\sigma$

## Result

Write $u(x)=1+x$ for the unit corresponding to $x\in\pi_i R$ with $i>0$. For $i\ge2$ we have $\eta u(x)=u(\eta x)$. In degree one there is a correction by $x^2$. More generally, for $(i,\delta)=(1,\eta),(3,\nu),(7,\sigma)$ and $x\in\pi_i R$,
$$\delta u(x)=u(\delta x+x^2)\in\pi_{2i}\mathrm{gl}_1 R.$$ {.primary}
Here multiplication by $\delta$ is precomposition with $\Sigma^i\delta\colon\Sigma^{2i}\mathbb S\to\Sigma^i\mathbb S$, and $x^2$ is the product in $\pi_*R$, represented by the external square on $S^i\wedge S^i$.

## Details

### Example. The sphere

The generator $u(\eta)$ of $\pi_1\mathrm{gl}_1\mathbb S$ satisfies
$$\eta u(\eta)=u(\eta^2+\eta^2)=0,$$
whereas $\eta^2$ generates $\pi_2\mathbb S\cong\mathbb Z/2$.

### Example. The spherical group ring $\mathbb S[S^1]$

Let $y\in\pi_1\mathbb S[S^1]$ be the reduced class of the circle under the splitting $\mathbb S[S^1]\simeq\mathbb S\oplus\Sigma\mathbb S$. The product is determined by
$$y^2=\eta y.$$
Indeed, the inclusion of the circle into the units induces a map of spectra
$$\Sigma\mathbb Z\longrightarrow\mathrm{gl}_1(\mathbb S[S^1])$$
sending the generator of $\pi_1$ to $u(y)$. Since $\pi_2\Sigma\mathbb Z=0$, we have $\eta u(y)=0$, so $y^2=-\eta y=\eta y$.

## Sources

- [Mathew · Torus actions on stable module categories, Picard groups, and localizing subcategories (preprint, 2015)](https://arxiv.org/pdf/1512.01716#page=10) — Propositions 4.1–4.2 and the discussion following (4.1).
- [Mathew–Stojanoska · The Picard group of topological modular forms via descent theory (preprint, 2014)](https://arxiv.org/pdf/1409.7702#page=25) — Corollary 5.2.3, comparing the Postnikov sections in degrees $i$ through $2i-1$.
