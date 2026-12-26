---
title: THH(𝕊[Z]) = THH(𝕊[t^{±1}]) · Spherical Laurent ring · Free loops on the circle and homotopy ring
kind: Homotopy groups
objects:
  - sphere
  - spherical-laurent
related:
  - thh-spherical-polynomial
  - torus-pontryagin-ring
aliases:
  - THH(S[Z])
  - THH(S[ℤ])
  - THH(𝕊[ℤ])
  - THH(S[t^{±1}])
  - THH(S[t,t^-1])
  - THH(𝕊[t^{±1}])
  - THH of spherical Laurent ring
  - THH of spherical group ring
  - homotopy ring of THH(S[Z])
  - THH(S[G]) free loop space
  - THH(S[G]) = S[LBG]
  - free loop space of the circle
  - The homotopy ring and circle action for $\mathbb S[t^{\pm1}]$
names:
  - THH of the spherical Laurent polynomial ring
  - THH(S[Z])
  - THH(S[t^±1])
  - THH of the spherical Laurent ring
  - image of THH(S[t]) in THH of the spherical Laurent polynomial ring on homotopy
index:
  - term: free loop space
    principal: true
  - cyclic bar construction
  - stable Hopf map
  - term: circle action
    principal: true
browse: trace
crossReferenceTitle: THH(𝕊[Z]) = THH(𝕊[t^{±1}]) · Spherical Laurent ring · Free loops on the circle and homotopy ring
---

# Products and the circle operator

## Result

Write $B$ for the degree-one operator on homotopy groups induced by the left circle action and the reduced class in $\pi_1(\Sigma^\infty_+ S^1)$ lifting the counterclockwise fundamental class. For $t$ of degree zero and weight one, put $dt=B(t)$ and, when $t$ is invertible, $d\log t=t^{-1}dt$. With $\eta\in\pi_1\mathbb S$ denoting the stable Hopf map, we have the following module bases and products.

$$
\begin{aligned}
\pi_*\mathrm{THH}(\mathbb S[t])
  &\cong (\pi_*\mathbb S)[t]\{1,dt\},\\
(dt)^2&=\eta\,t\,dt,\\[3pt]
\pi_*\mathrm{THH}(\mathbb S[t^{\pm1}])
  &\cong (\pi_*\mathbb S)[t^{\pm1}]\{1,d\log t\},\\
(d\log t)^2&=\eta\,d\log t.
\end{aligned}
$$ {.primary}

Under localization the weight-one class $dt$ maps to $t\,d\log t$, where $d\log t$ has weight zero. For $\mathbb S[t_1,\ldots,t_d]$ we take the graded tensor product of the rings $\pi_*\mathrm{THH}(\mathbb S[t_i])$ over $\pi_*\mathbb S$.

## Details

### Circle action {.paragraph}

The operator $B$ is a graded derivation, vanishes on $\pi_*\mathbb S$, and satisfies $B^2=\eta B$. In the polynomial and Laurent presentations, respectively, we have

$$
\begin{aligned}
B(t^j)&=j t^{j-1}dt &&(j>0),&
 B(dt)&=\eta\,dt,\\
B(t^j)&=j t^j d\log t &&(j\in\mathbb Z),&
 B(d\log t)&=0.
\end{aligned}
$$

In integral homology the same formulas hold with $\pi_*\mathbb S$ replaced by $\mathbb Z$ and $\eta$ by zero. In particular, the degree-one generators then form an exterior algebra.

### Explanation {.explanation}

The orbit of $t$ runs once around the weight-one circle, so $dt$ is its reduced stable generator. In the cyclic bar of $\mathbb Z$ we can translate this circle to weight zero by multiplying by $t^{-1}$, obtaining the generator $d\log t$. Translating by $t^j$ then gives the Laurent basis $t^j,t^j d\log t$. Since localization is an equivalence in positive weights and includes just the point at weight zero, we obtain the polynomial basis by keeping $1$ and the pairs $t^j,t^{j-1}dt$ for $j>0$. Since the cyclic bar of a product is the product of the cyclic bars, in several variables we can tensor these free modules.

The circle action in weight zero is trivial, so $B(d\log t)=0$. Applying $B$ to $dt=t\,d\log t$ now gives $B(dt)=t(d\log t)^2$. On the other hand, $B(dt)=B^2(t)=\eta\,dt$, so dividing by $t$ gives $(d\log t)^2=\eta\,d\log t$. The relation for $(dt)^2$ follows since localization is injective on homotopy groups.

### Example. A negative exponent

In the Laurent algebra $B(t^{-2})=-2t^{-2}d\log t$. The sign records the direction of winding, which we cannot recover from the stabilizer $C_2$ alone.

## Sources

- [Hesselholt · On the Whitehead spectrum of the circle (2009)](https://arxiv.org/pdf/0710.2823) — §1, pp. 5 and 7, for the circle generator and operator identity, and §2, Theorem 2 at $n=1$, for the Laurent basis in the $p$-local setting.
- [Rognes · Topological logarithmic structures (2009)](https://msp.org/gtm/2009/16/gtm-2009-16-013s.pdf) — Propositions 3.20–3.21 for the circles and their generators. The integral bases and products follow as above.
