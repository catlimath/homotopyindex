---
title: 'Maps from the line and cyclic classifying space group rings to $\mathrm{KU}$'
kind: Mapping spaces
browse: maps
objects: [e-cp, e-bcp, cp, bcp, ku-p-complete, ku-periodic, ku-connective, ku-units]
aliases:
  - 'Maps from the line and cyclic classifying space group rings to complex K-theory'
  - 'Maps from $E[\mathbb{CP}^\infty]$ and $E[BC_m]$ to complex $K$-theory'
  - 'maps E[CP∞] to p-completed KU'
  - 'maps E[BCp] to p-completed KU'
  - 'maps to p-complete KU'
  - 'GL1 KU'
  - 'maps BCp to units of p-completed KU'
  - 'maps CP infinity to units of p-completed KU'
  - 'units of complex K theory'
  - 'maps E[CP infinity] to integral KU'
  - 'maps E[BC_m] to prime-local KU'
related: [ku-strict-units, ku-p-complete-strict-units, e-x-algebra-mapping]
arrows:
  - {from: e-cp, to: ku-p-complete, role: space}
  - {from: e-bcp, to: ku-p-complete, role: space}
  - {from: e-cp, to: ku-periodic, role: space}
  - {from: e-bcp, to: ku-periodic, role: space}
  - {from: e-cp, to: ku-connective, role: space}
  - {from: e-bcp, to: ku-connective, role: space}
names:
  - algebra maps from a cyclic classifying space group ring to KU
  - maps from E[CP∞] to KU
  - name: Universal line splitting of the positive cover of gl1 of p-complete KU
    heading: The line summand in the $p$-complete target
  - name: Forgetting the algebra structure on maps from KU[BC2] to KU
    heading: Example. $BC_2$
index:
  - spectrum of units
  - strict units
  - line characters
  - p-completion
---

# Maps to $\mathrm{KU}$ from $E[\mathbb{CP}^\infty]$ and $E[BC_m]$

## Result

Let $L$ be the tautological line on $\mathbb{CP}^\infty$. For a fixed $\mathbb E_\infty$ map $E\to\mathrm{KU}$, every commutative $E$-algebra map $E[\mathbb{CP}^\infty]\to\mathrm{KU}$ is represented up to homotopy by a tensor power of $L$. Restriction along the [map $i\colon BC_m\to\mathbb{CP}^\infty$](#reference/group-ring-mapping-space?at=e-x-em-sources&heading=Restriction+to+%24BC_m%24) classifying the character $1\mapsto e^{2\pi i/m}$ gives
$$\begin{aligned}
\pi_0\operatorname{Map}_{\mathrm{CAlg}_E}(E[\mathbb{CP}^\infty],\mathrm{KU})
&\xrightarrow{\ i^*\ }\pi_0\operatorname{Map}_{\mathrm{CAlg}_E}(E[BC_m],\mathrm{KU})\\
\mathbb Z&\longrightarrow\mathbb Z/m\\
k&\longmapsto k\bmod m.
\end{aligned}$$
The class of $k$ on the right is represented by $(i^*L)^{\otimes k}$.

## Details

### Example. $BC_2$

Let $L$ be the sign line on $BC_2$ and put $z=[L]-1$. For a fixed map $E\to\mathrm{KU}$ of $\mathbb E_\infty$ rings, a commutative $E$-algebra map $E[BC_2]\to\mathrm{KU}$ determines a map from $BC_2$ to the rank-one component of $GL_1\mathrm{KU}$. Subtracting the trivial line gives an [ordinary based map to $BU$](#reference/classifying-mapping-spaces?at=bg-bu-mapping-spaces&heading=Example.+%24BC_2%24). On homotopy classes this gives the map of sets
$$\begin{aligned}
\pi_0\operatorname{Map}_{\mathrm{CAlg}_E}(E[BC_2],\mathrm{KU})
&\longrightarrow [BC_2,BU]_*\\
\mathbb Z/2&\longrightarrow\mathbb Z_2 z\\
0&\longmapsto 0\\
1&\longmapsto z.
\end{aligned}$$

### Explanation {.explanation}

For $a\in\mathbb Z_2$, the class $1+az$ of a multiplicative map must square to $1$ since multiplication by $2$ on $BC_2$ is null. Using $z^2=-2z$ gives
$$(1+az)^2=1+2a(1-a)z.$$
Hence $a=0$ or $1$, and the trivial and sign lines realize both possibilities.

### Integral, $p$-local, and $p$-complete targets

For integral and $p$-local $\mathrm{KU}$, the mapping space for $\mathbb{CP}^\infty$ has nonzero homotopy groups in positive degrees. For $\mathrm{KU}_p^\wedge$ both mapping spaces are discrete. For each target $R$ fix an $\mathbb E_\infty$ map $E\to R$ and write
$$\begin{aligned}
L_R&=\operatorname{Map}_{\mathrm{CAlg}_E}(E[\mathbb{CP}^\infty],R),\\
M_R(m)&=\operatorname{Map}_{\mathrm{CAlg}_E}(E[BC_m],R).
\end{aligned}$$
Put $\mathbb A_f=\mathbb Q\otimes\widehat{\mathbb Z}$, where $\widehat{\mathbb Z}=\prod_\ell\mathbb Z_\ell$, and let $a=v_p(m)$. For $j\ge1$ we have
$$\begin{array}{c|ccc}
R & \pi_0 L_R & \pi_{2j-1}L_R & M_R(m)\\ \hline
\mathrm{KU} & \mathbb Z & \mathbb A_f/\mathbb Q & \mathbb Z/m \\
\mathrm{KU}_{(p)} & \mathbb Z_{(p)} & \mathbb Q_p/\mathbb Q & \mathbb Z/p^a \\
\mathrm{KU}_p^\wedge & \mathbb Z_p & 0 & \mathbb Z/p^a
\end{array}$$ {.primary}

In every row $M_R(m)$ is discrete, $\pi_{2j}L_R=0$ for $j\ge1$, and $i^*$ is reduction modulo $m$. The same answers hold for the corresponding forms of $\mathrm{ku}$, since passage to the connective cover preserves units.

### Explanation {.explanation}

Use the [loop and fiber formulas](#reference/group-ring-mapping-space?at=e-x-em-sources) with the computations of strict units for [completed](#reference/strict-units?at=ku-p-complete-strict-units) and [integral and local](#reference/strict-units?at=ku-strict-units) $\mathrm{KU}$. The groups $\pi_1 U(R)$ and $\pi_2 U(R)$ are torsion-free, and multiplication by $m$ is invertible on $\pi_q U(R)$ for $q>2$. Thus $M_R(m)$ is discrete with components $\pi_2U(R)/m$.

Evaluation identifies $\pi_2 U(R)$ with $\pi_2R$. The class of the universal line corresponds to $1$ using the Bott generator $[L]-1$ on $\mathbb{CP}^1$. This identifies the tensor powers in the first display. The spectrum of strict units is a connective $\mathbb Z$-module, so each $L_R$ splits noncanonically as a product of Eilenberg–MacLane spaces.

### The line summand in the $p$-complete target {.explanation}

The universal line gives a section of the projection $\tau_{\ge1}\mathrm{gl}_1\mathrm{KU}\to\Sigma^2\mathbb Z$. On the positive covers of the units spectra the map induced by $p$-completion is itself $p$-completion, as one sees on homotopy groups. Completing the section gives
$$\tau_{\ge1}\mathrm{gl}_1(\mathrm{KU}_p^\wedge)
\simeq\Sigma^2\mathbb Z_p\oplus\tau_{\ge3}\mathrm{gl}_1(\mathrm{KU}_p^\wedge).$$
The Rezk logarithm identifies the second summand with $\tau_{\ge3}\mathrm{KU}_p^\wedge$. For $M=\Sigma^2\mathbb Z$ or $\Sigma(\mathbb Z/m)$, maps from $M$ to $\mathrm{KU}_p^\wedge$ form a contractible space by $K(1)$-acyclicity. The truncation sequence gives
$$\operatorname{Map}_{\mathrm{Sp}}(M,\tau_{\ge3}\mathrm{KU}_p^\wedge)
\simeq\operatorname{Map}_{\mathrm{Sp}}(\Sigma M,\tau_{\le2}\mathrm{KU}_p^\wedge)\simeq *.$$
The last space is contractible by connectivity and $\operatorname{Hom}(\mathbb Z/m,\mathbb Z_p)=0$. Only the line summand contributes.

## Sources

- [Ando–Blumberg–Gepner–Hopkins–Rezk · Units of ring spectra, orientations and Thom spectra via rigid infinite loop space theory (2014)](https://arxiv.org/abs/1403.4320) — Theorem 5.2, (5.3) and Remark 5.4, p. 25: the derived units adjunction. Here it is applied after extension of scalars to $E$.
- [Carmeli–Luecke · The spectrum of units of algebraic $K$-theory (2026)](https://arxiv.org/pdf/2410.10126v3) — §3.1 immediately before Lemma 3.1.2, p. 13, and §6.1, p. 27: the completed fiber sequence and arithmetic-fracture method used in the linked strict-unit calculations. The table above uses the two source spectra, not just the set of strict units.
- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2) — §§1.5, 1.8, pp. 3–5: the units and the based operation in completed complex $K$-theory; Theorem 1.9 and the square-zero formula following it, p. 5, for the logarithm in degrees above two.
- [Lind–Sati–Westerland · Twisted iterated algebraic $K$-theory and topological T-duality for sphere bundles](https://arxiv.org/html/1601.06285) — §1.2, p. 9 just before Definition 1.7: complex lines under tensor product give the indicated infinite loop map to units.
- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — Exercise 6.1.6 and Theorem 6.2.2: character classes and degree-two cohomology of cyclic groups.
- [Blumberg–Mandell–Yuan · Chromatic convergence for the algebraic K-theory of the sphere spectrum](https://arxiv.org/html/2110.03733) — §2, just before Proposition 2.3: truncated spectra are acyclic for positive-height Morava K-theory.
