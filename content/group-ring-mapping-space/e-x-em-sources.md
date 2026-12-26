---
kind: Mapping spaces
objects: [e-cp, e-bcp, spherical-laurent, algebraic-k-fq, en]
related: [e-x-algebra-mapping, ku-units-cp-bcp-mapping, lubin-tate-strict-units, finite-groups-mapping-cp]
names:
  - Maps from Eilenberg MacLane group rings to a ring spectrum
  - Strict roots of unity in a commutative ring spectrum
  - name: Restriction of algebra maps from CP infinity to BCm
    heading: Restriction to $BC_m$
  - name: Maps from the group ring of BCp to Morava E theory
    heading: Example. $E_n[B^j C_{p^r}]\to E_n$
  - name: Maps from E_n[B^j C_{p^r}] to E_n
    heading: Example. $E_n[B^j C_{p^r}]\to E_n$
  - name: 'K(F5) BC2'
    heading: Example. $K(\mathbb F_5)$
  - name: 'Extension of maps from BC2 to CP infinity for K(F5)'
    heading: Example. $K(\mathbb F_5)$
index:
  - strict units
  - roots of unity
---

# Maps out of $E[\mathbb{CP}^\infty]$ and $E[B^j C_m]$

## Result

Let $R$ be a commutative $E$-algebra. Once we know its [space of strict units](#reference/strict-units?at=strict-units-comparison)
$$U(R)=\operatorname{Map}_{\mathrm{Sp}}(\mathbb Z,\mathrm{gl}_1R),$$
we can compute maps out of $E[\mathbb{CP}^\infty]$ and $E[B^j C_m]$ by taking loops and fibers.

Give $\mathbb{CP}^\infty$ the tensor product of lines, and write $B^j C_m=K(\mathbb Z/m,j)$ with its additive structure, so $B^0 C_m=C_m$. For $m\ge1$ and $j\ge0$,
$$\begin{aligned}
\operatorname{Map}_{\mathrm{CAlg}_E}(E[\mathbb{CP}^\infty],R)
&\simeq\Omega^2 U(R),\\
\operatorname{Map}_{\mathrm{CAlg}_E}(E[B^j C_m],R)
&\simeq\Omega^j\operatorname{fib}\bigl(U(R)\xrightarrow{m}U(R)\bigr).
\end{aligned}$$ {.primary}

The fiber is taken over $1$. For $j=0$ the mapping space is the space of strict $m$th roots of unity in $R$.

## Details

### Explanation {.explanation}

The connective spectra corresponding to $\mathbb{CP}^\infty$ and $B^j C_m$ are $\Sigma^2\mathbb Z$ and $\Sigma^j(\mathbb Z/m)$, respectively. Apply $\operatorname{Map}_{\mathrm{Sp}}(-,\mathrm{gl}_1 R)$ to the cofiber sequence
$$\mathbb Z\xrightarrow{m}\mathbb Z\longrightarrow\mathbb Z/m$$
and take $j$ loops. The formula for $\mathbb{CP}^\infty$ follows by taking two loops of $U(R)$.

### Example. $E_n[B^j C_{p^r}]\to E_n$

Let $E_n$ be Morava $E$-theory of height $n\ge1$ over an algebraically closed field $k$ of characteristic $p$. Its [space of strict units](#reference/strict-units?at=lubin-tate-strict-units) is $U(E_n)\simeq k^\times\times K(\mathbb Z_p,n+1)$. For $r\ge1$ and $j\ge0$ we obtain
$$\operatorname{Map}_{\mathrm{CAlg}_{E_n}}(E_n[B^j C_{p^r}],E_n)
\simeq\begin{cases}
K(\mathbb Z/p^r,n-j)&0\le j\le n,\\
*&j>n.
\end{cases}$$

In particular, for $j=n$ there are $p^r$ maps up to homotopy. For $j=n-1$ all maps are homotopic, but the fundamental group of the mapping space is $\mathbb Z/p^r$.

### Explanation {.explanation}

Raising to the $p^r$th power is an automorphism of $k^\times$. Multiplication by $p^r$ on $\mathbb Z_p$ is injective with cokernel $\mathbb Z/p^r$. The fiber of $p^r$ on $U(E_n)$ is therefore $K(\mathbb Z/p^r,n)$. Taking $j$ loops gives the formula.

### Restriction to $BC_m$

Let $R$ be a commutative $E$-algebra with space of strict units $U(R)$. The homotopy classes of commutative $E$-algebra maps $E[\mathbb{CP}^\infty]\to R$ form the group $\pi_2 U(R)$.

Let $i\colon BC_m\to\mathbb{CP}^\infty$ classify the line associated to $1\mapsto e^{2\pi i/m}$. Restriction along $i$ induces the injection in the short exact sequence
$$0\to\pi_2 U(R)/m
\xrightarrow{\ i^*\ }\pi_0\operatorname{Map}_{\mathrm{CAlg}_E}(E[BC_m],R)
\to\pi_1 U(R)[m]\to0.$$ {.computation}
Here $[m]$ denotes the subgroup killed by $m$. In particular, when $\pi_1 U(R)$ has no $m$-torsion, every class comes from $\mathbb{CP}^\infty$ and restriction is reduction modulo $m$.

### Explanation {.explanation}

On connective spectra $i$ is the suspension of the connecting map $\mathbb Z/m\to\Sigma\mathbb Z$. Indeed, pulling back $\mathbb R\to U(1)$ along the character gives the extension $\mathbb Z\xrightarrow{m}\mathbb Z\to C_m$. The sequence follows from the homotopy groups of the fiber above.

### Example. $K(\mathbb F_5)$

Let $R=K(\mathbb F_5)$. Its [space of strict units](#reference/strict-units?at=strict-units-comparison&heading=Example.+Algebraic+%24K%24-theory+of+%24%5Cmathbb+F_%5Cell%24) is $\mathbb F_5^\times\times K(\mathbb F_5^\times,1)$. Here $\pi_2 U(R)=0$ and $\pi_1 U(R)[2]=\mathbb F_5^\times[2]\cong\mathbb Z/2$, so
$$\begin{aligned}
\operatorname{Map}_{\mathrm{CAlg}_R}(R[\mathbb{CP}^\infty],R)&\simeq *,\\
\operatorname{Map}_{\mathrm{CAlg}_R}(R[BC_2],R)&\simeq\mathbb Z/2.
\end{aligned}$$
Only the augmentation $R[BC_2]\to R$ extends to $R[\mathbb{CP}^\infty]$. For [$\mathrm{KU}$](#reference/group-ring-mapping-space?at=ku-units-cp-bcp-mapping) both maps extend.

## Sources

- [Ando–Blumberg–Gepner–Hopkins–Rezk · Units of ring spectra, orientations, and Thom spectra via rigid infinite loop space theory](https://arxiv.org/html/1403.4320) — Proposition 5.26 for the monoid adjunction; Theorem 5.2 and Proposition 5.39 for units, including $E[BSU]$ after extension of scalars to $E$; Theorem 5.43 and Proposition 5.46 for connective spectra and group completion.
- [Carmeli–Nikolaus–Yuan · Maps between spherical group rings (2026)](https://arxiv.org/pdf/2405.06448v1) — Definition 3.2, p. 20, for the spectrum and space of strict units.
- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — Exercise 6.1.6 and Theorem 6.2.2: character classes and degree-two cohomology of cyclic groups. The mapping spaces and restriction follow by applying the adjunction to the indicated spectra.
- [Carmeli–Luecke · The spectrum of units of algebraic $K$-theory (2026)](https://arxiv.org/pdf/2410.10126v3#page=29) — Theorem 6.2.1 for the strict units of $K(\mathbb F_5)$. Both mapping spaces follow by the loop and fiber formulas.
- [Burklund–Schlank–Yuan · The Chromatic Nullstellensatz (preprint, 2022)](https://arxiv.org/pdf/2207.09929v1) — Theorem H and Theorem 8.17 with its proof, pp. 83–84: desuspend the strict Picard calculation to get the strict units. Remark 8.18 identifies the multiplicative lifts.
