---
title: 'Maps between spherical group rings of finitely generated abelian groups'
kind: Mapping spaces
objects: [sphere, spherical-laurent, hz, ku-periodic, ku-units]
aliases:
  - 'E-infinity maps between spherical group rings'
  - 'Map(S[A],S[B])'
  - 'maps between spherical Laurent rings'
  - 'maps from S[Z] to the sphere'
  - 'strict units of the sphere'
  - 'strict units of spherical group rings'
  - 'Free invertible generators and strict units'
  - '$E[\Omega^\infty\mathbb S]$ and $E[\mathbb Z]$'
  - 'maps out of E[Z]'
  - 'strict units of ring spectrum'
  - 'free invertible generator'
  - 'free commutative E algebra'
  - 'spectral Laurent polynomial ring'
  - 'spherical group ring of Z'
related: [e-x-algebra-mapping, e-x-ordinary-target, ku-strict-units, lubin-tate-strict-units]
arrows:
  - {from: spherical-laurent, to: sphere, role: space}
  - {from: spherical-laurent, to: spherical-laurent, role: space}
names:
  - Map_CAlg(S[A],S[B]) for abelian A and B of finite type
  - ring maps between spherical group rings of finitely generated abelian groups
index:
  - term: group ring rigidity
    principal: true
  - strict units
---

# Maps between spherical group rings

## Result

Let $A$ and $B$ be finitely generated abelian groups. Every map of $\mathbb E_\infty$ rings $\mathbb S[A]\to\mathbb S[B]$ is induced by a homomorphism $A\to B$. More precisely, Carmeli–Nikolaus–Yuan give an equivalence
$$\begin{aligned}
\operatorname{Hom}(A,B)_{\mathrm{disc}}&\xrightarrow{\ \sim\ }\operatorname{Map}_{\mathrm{CAlg}}(\mathbb S[A],\mathbb S[B])\\
f&\longmapsto\mathbb S[f].
\end{aligned}$$ {.primary}

The induced homomorphism on $\pi_0$ is
$$\begin{aligned}
\mathbb Z[A]&\longrightarrow\mathbb Z[B]\\
[a]&\longmapsto [f(a)].
\end{aligned}$$

## Details

### Example. Cyclic groups

For $C_m=\langle g\rangle$ and $C_n=\langle h\rangle$, put $d=\gcd(m,n)$. The $d$ maps are given on $\pi_0$ by
$$[g]\longmapsto [h^{jn/d}],\qquad 0\le j<d.$$

### Example. Strict units of the sphere

Taking $A=\mathbb Z$ and $B=0$ gives
$$U(\mathbb S)=\operatorname{Map}_{\mathrm{CAlg}}(\mathbb S[\mathbb Z],\mathbb S)\simeq *.$$
The generator necessarily maps to $1$. In particular, the homomorphism $\mathbb Z[t^{\pm1}]\to\mathbb Z$ sending $t$ to $-1$ does not lift. Compare the [free invertible generator](#reference/group-ring-mapping-space?at=e-x-algebra-mapping&heading=Free+generators+and+strict+units) of $\mathbb S[QS^0]$.

## Sources

- [Carmeli–Nikolaus–Yuan · Maps between spherical group rings (2026)](https://arxiv.org/pdf/2405.06448v1) — Theorem 1.1 and Eq. (1): mapping spaces and their images on $\pi_0$. Theorem 6.5 and Corollary 6.6: strict units and full faithfulness.
- [Fung · Strict units of commutative ring spectra (preprint, 2019)](https://arxiv.org/html/1911.11850) — Eq. (1.2), the paragraph before Definition 1.3 and the displayed adjunction after it; §2.1, first paragraph, for the discrete source.
