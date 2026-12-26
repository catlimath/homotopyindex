---
objects:
  - tmf-periodic
  - tmf0-2-periodic
alsoIn:
  - maps
legacy: proposal
names:
  - forgetful map from TMF to TMF_0(2) at 3
  - pullbacks along the 2-isogeny at 3
  - quotient isogeny on c4 and Delta at level 2
  - Fricke operation at level Gamma0(2)
  - dual isogeny on TMF_0(2)
  - Square of the unnormalized Fricke operation on TMF_0(2)
index:
  - Weierstrass invariants
  - invariant differential
  - modular discriminant
  - isogeny
  - multiplication-by-2 map
aliases:
  - Forgetful and quotient-isogeny maps $f^*,g^*\colon\mathrm{MF}_*[\Delta^{-1}]_{(3)}\to\pi_*\mathrm{TMF}_0(2)_{(3)}$
  - The pullbacks of $c_4$ and $\Delta$ along the forgetful and quotient-isogeny maps for $\Gamma_0(2)$ at $p=3$
  - The dual isogeny $\psi_d^*\colon\pi_*\mathrm{TMF}_0(2)\to\pi_*\mathrm{TMF}_0(2)$
  - The dual-isogeny operation on TMF_0(2)
  - TMF0(2) dual isogeny
  - Behrens Q(2) psi d
  - Atkin Lehner W2 normalization
  - q2 q4 dual isogeny
kind: Coefficients
arrows:
  - from: tmf0-2-periodic
    to: tmf0-2-periodic
    role: named
crossReferenceTitle: TMF with level $\Gamma_0(2)$ or $\Gamma(2)$ structure · Forgetting the subgroup and taking the quotient
title: Forgetting the subgroup and taking the quotient
---

# Forgetting the subgroup and taking the quotient

## Result

Given a subgroup $C$ of order two on $E$, we can either forget $C$ or pass to the quotient $E/C$. The two induced maps $\mathrm{TMF}[1/2]\to\mathrm{TMF}_0(2)$ both kill torsion. To compute the first on homotopy, we take the [image in modular forms](#reference/topological-modular-forms?at=tmf-delta-image) and evaluate on $y^2=x(x^2+q_2x+q_4)$, giving

$$
\begin{aligned}
\phi_f^*\colon\mathrm{TMF}[1/2]&\longrightarrow\mathrm{TMF}_0(2),\\
\mathrm{MF}[\Delta^{-1},1/2]&\longrightarrow R[q_2,q_4,\Delta^{-1}],\\
c_4&\longmapsto16q_2^2-48q_4,\\
c_6&\longmapsto-64q_2^3+288q_2q_4,\\
\Delta&\longmapsto16q_4^2(q_2^2-4q_4).
\end{aligned}
$$ {.primary}

Here $R=\mathbb Z[1/2]$ and $\mathrm{MF}$ is the ring of integral modular forms. We have written the evaluation on all of $\mathrm{MF}[\Delta^{-1},1/2]$, though only $3\Delta$ and its multiples in $R\Delta$ lift to $\mathrm{TMF}[1/2]$. For $c_6$ we follow the Weierstrass convention of Höning and Richter, which differs by a sign from Stojanoska’s equation (16).

## Details

### Dual isogeny {.paragraph}

On $E/C$ we can mark the kernel of the dual isogeny $E/C\to E$. If $\psi_d^*$ denotes the corresponding operation, then the quotient map is $\phi_q^*=\psi_d^*\circ\phi_f^*$, since forgetting this new subgroup leaves us with $E/C$. Normalizing the differential on $E/C$ to pull back to the given one on $E$, we have

$$
\begin{aligned}
\psi_d^*\colon\mathrm{TMF}_0(2)&\longrightarrow\mathrm{TMF}_0(2),\\
q_2&\longmapsto-2q_2,\\
q_4&\longmapsto q_2^2-4q_4.
\end{aligned}
$$

Applying $\psi_d^*$ twice sends $q_2$ to $4q_2$ and $q_4$ to $16q_4$, so $(\psi_d^*)^2$ acts by $2^w$ in weight $w$.

### Example. Reduction at height two

In Behrens’s coordinate at $p=3$ we have $v_1\equiv q_2\bmod 3$. Reducing modulo $(3,q_2)$ gives $\mathbb F_3[q_4^{\pm1}]$ with $v_2=-q_4^2$. Since $\psi_d^*(q_4)$ reduces to $-q_4$, the dual isogeny acts on $q_4^k$ by $(-1)^k$.

## Sources

- [Höning and Richter · Detecting and describing ramification for structured ring spectra (2023)](https://www.cambridge.org/core/journals/glasgow-mathematical-journal/article/detecting-and-describing-ramification-for-structured-ring-spectra/19C8FB0C2D8E0F181869C19590357FE6) — §2.2, formulas before Lemma 2.1.
- [Davies · Hecke operators on topological modular forms (2024)](https://arxiv.org/pdf/2212.06208#page=23) — Definition 2.5, Corollary 2.12, and Proposition 2.18 with $N=Q=2$ for the stable Fricke operation $\psi_d^*=w_2$ over $\mathbb Z[1/2]$ and its square.
- [Behrens · A modular description of the $K(2)$-local sphere at the prime 3 (2006)](https://arxiv.org/pdf/math/0507184#page=22) — §§1.5.2–1.5.4 for the coordinate formulas and §1.8.1 for reduction at $p=3$.
- [Stojanoska · Duality for topological modular forms (2012)](https://arxiv.org/pdf/1105.3968#page=21) — Equation (16) for comparison of signs.
