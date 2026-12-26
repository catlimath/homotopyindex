---
kind: Homotopy groups
objects: [sphere, hz, algebraic-k-fq, spherical-laurent]
related: [units-homotopy, e-x-algebra-mapping, e-x-em-sources, spherical-group-ring-maps]
names:
  - name: 'Strict units of algebraic K theory of a prime field'
    heading: 'Example. Algebraic $K$-theory of $\mathbb F_\ell$'
  - name: Strict units of K theory of a prime field
    heading: Example. Algebraic $K$-theory of $\mathbb F_\ell$
  - name: Strict units of K F5
    heading: Example. Algebraic $K$-theory of $\mathbb F_\ell$
  - name: Ordinary and strict units of the sphere
    heading: Example. The sphere
  - name: Strict units of the integers
    heading: Example. The integers
  - Strict units and ordinary units
index:
  - term: strict units
    principal: true
  - spectrum of units
---

# Strict units and ordinary units

## Result

A strict unit of $R$ is a map of $\mathbb E_\infty$-rings
$$\mathbb S[\mathbb Z]=\mathbb S[t^{\pm1}]\longrightarrow R.$$
We write $\mathbb G_m R$ for the spectrum of strict units of $R$, so that
$$\Omega^\infty\mathbb G_m R\simeq\operatorname{Map}_{\mathrm{CAlg}}(\mathbb S[t^{\pm1}],R)\simeq\operatorname{Map}_{\mathrm{Sp}}(\mathbb Z,\mathrm{gl}_1 R).$$

Every strict unit has an underlying [ordinary unit](#reference/units-of-ring-spectra?at=units-homotopy). In particular, precomposition with the unit $\mathbb S\to\mathbb Z$ induces a map $\mathbb G_m R\to\mathrm{gl}_1 R$, given on $\pi_0$ by
$$\begin{aligned}
[\mathbb Z,\mathrm{gl}_1 R]&\longrightarrow(\pi_0R)^\times\\
[f]&\longmapsto(\pi_0f)(1).
\end{aligned}$$ {.primary}

The following examples illustrate that this map need not be surjective.

## Details

### Example. The integers

For the Eilenberg–MacLane spectrum $\mathbb Z$, the only nonzero homotopy group of $\mathrm{gl}_1\mathbb Z$ is $\pi_0\cong\{1,-1\}$. The unit $-1$ is strict, since the composite
$$\mathbb S\longrightarrow\mathbb Z\xrightarrow{\bmod\,2}\mathbb Z/2\simeq\mathrm{gl}_1\mathbb Z$$
represents $-1$.

### Example. The sphere

Although $\pi_0\mathrm{gl}_1\mathbb S=\{1,-1\}$, we have $\mathbb G_m\mathbb S\simeq0$. Thus only $1$ lifts to a strict unit. Equivalently, the only $\mathbb E_\infty$ map from the [spherical group ring](#reference/group-ring-mapping-space?at=spherical-group-ring-maps) $\mathbb S[\mathbb Z]$ to $\mathbb S$ is the augmentation, up to contractible choice.

### Example. Algebraic $K$-theory of $\mathbb F_\ell$

An ordinary unit can admit several distinct strict lifts. For an odd prime $\ell$, the spectrum of strict units of [algebraic $K$-theory](#reference/algebraic-k-finite-fields?at=finite-field-algebraic-k) of $\mathbb F_\ell$ is
$$\mathbb G_m K(\mathbb F_\ell)\simeq\mathbb F_\ell^\times\oplus\Sigma\mathbb F_\ell^\times.$$
On $\pi_0$, the map to ordinary units is given by
$$\begin{aligned}
\mathbb F_\ell^\times&\longrightarrow K_0(\mathbb F_\ell)^\times=\{1,-1\}\\
a&\longmapsto 1.
\end{aligned}$$
For instance, in $K(\mathbb F_5)$ there are four homotopy classes of strict units with underlying unit $1$, and none with underlying unit $-1$.

### The underlying unit {.explanation}

For a strict unit $f\colon\mathbb Z\to\mathrm{gl}_1 K(\mathbb F_\ell)$ we have $\eta\cdot f_*(1)=f_*(\eta\cdot1)=0$. On the other hand, $\eta\cdot(-1)$ is the element $-1\in K_1(\mathbb F_\ell)=\mathbb F_\ell^\times$, which is nontrivial for odd $\ell$.

## Sources

- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (preprint, 2004)](https://arxiv.org/pdf/math/0407022#page=3) — §1.5 for the space of units and the homotopy groups. The description for $\mathbb Z$ follows by taking $\pi_0$.
- [Carmeli–Nikolaus–Yuan · Maps between spherical group rings (preprint, 2024)](https://arxiv.org/pdf/2405.06448v1#page=20) — Definition 3.2 for strict units and the equivalence of mapping spaces.
- [Carmeli · On the strict Picard spectrum of commutative ring spectra (preprint, 2022)](https://arxiv.org/pdf/2208.03073#page=25) — Corollary 4.19 for the strict units of the sphere.
- [Carmeli–Luecke · The spectrum of units of algebraic $K$-theory (2026)](https://arxiv.org/pdf/2410.10126v3#page=29) — Theorem 6.2.1 for the strict units and Lemma 2.3.3 for the action of $\eta$ at $p=2$.
