---
kind: Cohomology
objects:
  - loop-spheres
  - hz
aliases:
  - H^*(Omega S^n)
  - cohomology of Omega S^n
  - cohomology ring of the loop space of a sphere
  - divided power algebra Omega S^n
  - H^*(Omega S^3)
  - H^*(Omega S^2)
  - 'H^*(ΩS^{n+1};Z): divided power algebra Γ[y_n] (n even), Λ[a_n] ⊗ Γ[u_{2n}] (n odd)'
  - '$H^*(\Omega S^{n+1};\mathbb Z)$: $\Gamma_{\mathbb Z}[y_n]$ for $n$ even, $\Lambda_{\mathbb Z}[a_n]\otimes\Gamma_{\mathbb Z}[u_{2n}]$ for $n$ odd'
  - '$H^*(\Omega S^{n+1};\mathbb Z)$: $\Gamma_{\mathbb Z}[y_n]$ for $n$ even, $\Lambda_{\mathbb Z}[a_n]\otimes\Gamma_{\mathbb Z}[b_{2n}]$ for $n$ odd'
  - 'H^*(ΩS^{n+1};Z): divided power algebra Γ[y_n] (n even), Λ[a_n] ⊗ Γ[b_{2n}] (n odd)'
related:
  - loop-sphere-homology
names:
  - Cup product on the cohomology of ΩS^n
  - Integral cohomology of the loop space of a sphere
index:
  - term: divided power algebra
    principal: true
  - cup product
  - Koszul sign
title: Loops on a sphere
---

# Loops on a sphere

## Result

Let $n\ge 1$ and let $E$ be a commutative ring spectrum. In $E_*(\Omega S^{n+1})$ the Pontryagin powers of the bottom class $b$, represented by $S^n\to\Omega S^{n+1}$, form an $E_*$-basis. Writing $u_j\in E^{jn}(\Omega S^{n+1})$ for the class dual to $b^j$, with $u_0=1$, we have an isomorphism of rings

$$
E^*(\Omega S^{n+1})\cong
\begin{cases}
\widehat{\Gamma}_{E^*}(u_1),& n\text{ even},\\
\Lambda_{E^*}(u_1)\otimes_{E^*}\widehat{\Gamma}_{E^*}(u_2),& n\text{ odd}.
\end{cases}
$$ {.primary}

When $n$ is even, $u_j=\gamma_j(u_1)$. When $n$ is odd, $u_1^2=0$ and the divided powers start with $u_2$, so $u_{2j}=\gamma_j(u_2)$ and $u_{2j+1}=u_1u_{2j}$. In either case the product of divided powers is

$$
\gamma_i(x)\gamma_j(x)=\binom{i+j}{i}\gamma_{i+j}(x).
$$

## Details

### Completion and finite stages {.paragraph}

The hat denotes completion by word length. In degree $q$ a class is a series $\sum_{j\ge 0}a_ju_j$ with arbitrary $a_j\in E^{q-jn}$. Under the James equivalence $J(S^n)\simeq\Omega S^{n+1}$, restriction to the stage $J_r(S^n)$ truncates the series after $u_r$. In ordinary cohomology only one term can occur in any given degree.

### Explanation {.explanation}

The map $(S^n)^j\to J_j(S^n)$ that multiplies $j$ letters induces the identity on the quotient $(S^n)^{\wedge j}\simeq J_j(S^n)/J_{j-1}(S^n)$. Thus the top smash summand of the product gives a stable section of this quotient, and the class of the summand in homology is precisely $b^j$.

Since the reduced diagonal of $S^n$ is null, $\Delta b=b\otimes 1+1\otimes b$. For even $n$, the binomial coefficients in $(\Delta b)^j$ give the divided power formula upon dualizing. For odd $n$ the two cross terms in $(\Delta b)^2$ cancel, so $u_1^2=0$ and $b^2$ is itself primitive. Expanding $\Delta((b^2)^j)$ now gives the divided powers of $u_2$, and multiplying that coproduct by $\Delta b$ gives the formula for $u_{2j+1}$.

### Example. The James–Hopf map

In integral cohomology the James–Hopf map $h:\Omega S^{n+1}\to\Omega S^{2n+1}$ pulls the bottom class $v$ back to $u_2$ with a suitable choice of sign. Since $j!\,h^*\gamma_j(v)=u_2^j$ and the cohomology is torsion-free, the product formula gives

$$
h^*\gamma_j(v)=
\begin{cases}
(2j-1)!!\,u_{2j},& n\text{ even},\\
u_{2j},& n\text{ odd}
\end{cases}
\qquad(j\ge 1).
$$

For instance, on $\Omega S^3$ we have $u_2^2=6u_4$, so $h^*\gamma_2(v)=3u_4$.

## Sources

- [Devalapurkar and Haine · On the James and Hilton–Milnor splittings, and the metastable EHP sequence (2021)](https://peterjhaine.github.io/files/James_Hilton-Milnor_EHP_Published.pdf#page=33) — Propositions 4.18, 5.8, and 5.13 for the splitting and the finite stages. The ring calculation for $E$ follows by dualizing the coproduct above.
- [Miller · Lectures on algebraic topology (2021)](https://math.mit.edu/~hrm/papers/lectures-905-906.pdf#page=239) — §67, pp. 233–234, and §70, Proposition 70.5 through Theorem 70.6, for integral cohomology and the James–Hopf map.
