---
title: Maps out of a commutative monoid or group ring spectrum
kind: Mapping spaces
browse: maps
objects: [e-bsu, bsu, e-bu, e-cp, e-bcp, ku-connective]
aliases:
  - 'maps out of E[X]'
  - 'monoid ring adjunction'
  - 'group ring adjunction'
  - 'suspension spectrum algebra maps'
  - 'maps out of E[CP infinity]'
  - 'maps out of E[BC_p]'
  - 'mapping space out of E[BSU]'
  - 'Map(E[BSU],A)'
  - 'maps of commutative E-algebras'
related: [bsu-bu-homology, bsu-homology, e-x-ordinary-target, spherical-group-ring-maps, ku-units-cp-bcp-mapping]
arrows:
  - {from: e-cp, to: '*', role: space, targets: [e-bsu, e-bu, e-cp, e-bcp, cochains-bsu, cochains-bu, cochains-cp, cochains-bcp, ku-periodic, ku-p-complete, hz]}
  - {from: e-bcp, to: '*', role: space, targets: [e-bsu, e-bu, e-cp, e-bcp, cochains-bsu, cochains-bu, cochains-cp, cochains-bcp, ku-periodic, ku-p-complete, hz]}
  - {from: e-bsu, to: '*', role: space, targets: [e-bsu, e-bu, e-cp, e-bcp, cochains-bsu, cochains-bu, cochains-cp, cochains-bcp]}
names:
  - algebra maps from E[X] to A
  - universal property of spectral monoid algebras
  - name: When commutative monoid ring spectrum maps factor through GL1
    heading: Grouplike spaces
  - name: Algebra maps out of E[BSU] via the spectrum of units and connective ku
    heading: Example. $BSU$
  - name: Free generators and strict units
    heading: Free generators and strict units
index:
  - term: units adjunction
    principal: true
  - spectrum of units
  - grouplike E-infinity space
  - suspension spectrum adjunction
  - spherical group ring
---

# Maps of commutative $E$-algebras $E[X]\to R$

## Result

Let $E$ be an $\mathbb E_\infty$ ring, $R$ a commutative $E$-algebra, and $X$ an $\mathbb E_\infty$-space. The multiplication on $X$ gives $E[X]=E\otimes\Sigma^\infty_+X$ its algebra structure. Restriction to $X$ gives an equivalence
$$\operatorname{Map}_{\mathrm{CAlg}_E}(E[X],R)
\simeq\operatorname{Map}_{\mathrm{CMon}(\mathcal S)}(X,\Omega^\infty R).$$
The maps on the right are maps of $\mathbb E_\infty$-spaces for the multiplication on $R$.

## Details

### Grouplike spaces

If $\pi_0 X$ is a group, every element of $X$ maps to a unit. In this case we can compute the mapping space using the connective spectrum $M$ corresponding to $X$ and the [spectrum of units](#reference/units-of-ring-spectra?at=units-homotopy) of $R$:
$$\begin{aligned}
\operatorname{Map}_{\mathrm{CAlg}_E}(E[X],R)
&\simeq\operatorname{Map}_{\mathrm{CMon}(\mathcal S)}(X,GL_1 R)\\
&\simeq\operatorname{Map}_{\mathrm{Sp}}(M,\mathrm{gl}_1 R).
\end{aligned}$$ {.primary}

### Explanation {.explanation}

Extension of scalars along $\mathbb S\to E$ reduces the first equivalence on the page to the adjunction between $\Sigma^\infty_+$ and $\Omega^\infty$ on commutative monoids. The components of $\Omega^\infty R$ indexed by $(\pi_0 R)^\times$ form $GL_1 R$. For any $X$, a map into these components factors through the group completion of $X$. If $X$ is already grouplike, the equivalence between grouplike $\mathbb E_\infty$-spaces and connective spectra takes $X$ to $M$ and $GL_1R$ to $\mathrm{gl}_1 R$.

### Example. $BSU$

Under Whitney sum, $BSU$ corresponds to $\Sigma^4\mathrm{ku}$. In particular,
$$\operatorname{Map}_{\mathrm{CAlg}_E}(E[BSU],R)
\simeq\operatorname{Map}_{\mathrm{Sp}}(\Sigma^4\mathrm{ku},\mathrm{gl}_1 R).$$
Here a sum of bundles must map to a product of units. Compare the [ordinary maps $BSU\to BU$](#reference/classifying-mapping-spaces?at=bsu-bu-mapping-homotopy-type), where there is no such requirement.

### Free generators and strict units

Let $F=\coprod_{k\ge0} B\Sigma_k$ be the free $\mathbb E_\infty$-space on one generator. Its group completion is $QS^0=\Omega^\infty\mathbb S$. For $F$, $QS^0$, and the discrete group $\mathbb Z$ we obtain
$$\begin{aligned}
\operatorname{Map}_{\mathrm{CAlg}_E}(E[F],R)&\simeq\Omega^\infty R,\\
\operatorname{Map}_{\mathrm{CAlg}_E}(E[QS^0],R)&\simeq GL_1 R,\\
\operatorname{Map}_{\mathrm{CAlg}_E}(E[\mathbb Z],R)&\simeq\operatorname{Map}_{\mathrm{Sp}}(\mathbb Z,\mathrm{gl}_1 R).
\end{aligned}$$ {.computation}

The first two equivalences evaluate a map at the generator, which can be any element of $R$ in the first case and any unit in the second. The third space is the space $U(R)=\Omega^\infty\mathbb G_m R$ of [strict units](#reference/strict-units?at=strict-units-comparison). Here $\mathbb Z$ denotes the discrete group on the left and its Eilenberg–MacLane spectrum on the right.

Precomposition with $QS^0\to\pi_0 QS^0=\mathbb Z$ gives the map $U(R)\to GL_1 R$ evaluating a strict unit at $1$. For instance, both $1$ and $-1$ are units of the sphere, but only $1$ is [a strict unit](#reference/group-ring-mapping-space?at=spherical-group-ring-maps&heading=Example.+Strict+units+of+the+sphere).

## Sources

- [Ando–Blumberg–Gepner–Hopkins–Rezk · Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory](https://arxiv.org/html/1403.4320) — Proposition 5.26 for the monoid adjunction; Theorem 5.2 and Proposition 5.39 for units, including $E[BSU]$ after extension of scalars to $E$; Theorem 5.43 and Proposition 5.46 for connective spectra and group completion.
- [Dadarlat–McClure–Pennig · Computing cohomology groups that classify bundles of strongly self-absorbing C*-algebras](https://arxiv.org/html/2302.08028) — §2.4 for the spectrum of BSU with the Whitney sum structure.
- [Fung · Strict units of commutative ring spectra (preprint, 2019)](https://arxiv.org/html/1911.11850) — Eq. (1.2), the paragraph before Definition 1.3 and the displayed adjunction after it; §2.1, first paragraph, for the discrete source.
