---
kind: Hopf rings
objects:
  - bp-spaces
  - bp
  - hz
aliases:
  - BP spaces Hopf ring
  - Hopf ring for BP
  - H_*(BP_*)
  - H_*(BP_{2k})
  - BP_*BP_*
  - E_*(BP_*)
  - homology of the Omega spectrum for BP
  - unstable BP cooperations
  - b(ps) = [p]_[F](b(s))
  - h(ps) = [p]_[F](h(s))
  - '[v_1] o b_1^{o2}'
  - '[v_1] o h_1^{o2}'
  - The Hopf ring of the even spaces of $\mathrm{BP}$
  - Hopf ring H_*(BP_{2*}) of the Brown–Peterson spaces and the [p]-series relation
related:
  - mu-hopf-ring
  - bp-hopf-ring-basis
  - bp-hazewinkel
names:
  - Brown Peterson Hopf ring
  - p series relation in the BP Hopf ring
  - Linearized p-series relation in mod p indecomposables of the Brown Peterson Hopf ring
index:
  - term: Ravenel–Wilson relation
    principal: true
  - term: Hopf ring
    principal: true
  - p-series
  - formal group law
  - circle product
  - Hopf ring distributivity
title: The $p$-series and additive unstable cooperations
---

# The $p$-series and additive unstable cooperations

## Result

Let $E$ be complex oriented and let $G$ be $\mathrm{MU}$ or $\mathrm{BP}$ at a prime $p$. As in the [Ravenel–Wilson presentation](#reference/bordism-hopf-rings?at=mu-hopf-ring), write $b(t)=\sum b_nt^n$, where $b_n$ is the image under the orientation $x_G$ of the class dual to $x_E^n$. If $[p]_G(t)=\sum_{i\ge1}c_i^Gt^i$, then the $p$th tensor power of a line gives the relation

$$
b([p]_E(t))=b(t)^{*p}*
\biggl(\mathop{\large *}_{i\ge2}
\left([c_i^G]\circ b(t)^{\circ i}\right)\biggr).
$$ {.primary}

Here $b(t)^{*p}=[p]\circ b(t)$, where $[p]$ denotes a component class even when the scalar $p$ vanishes in $E_*$.

## Details

### Explanation {.explanation}

Iterating the two-variable relation with $p$ copies of the same line gives $b([p]_E(t))$ on the left. On the right the linear term $pt$ of $[p]_G(t)$ contributes $[p]\circ b(t)$. Since $[p]=[1]^{*p}$ and $b(t)$ is grouplike, this is $b(t)^{*p}$ by distributivity.

### Passing to indecomposables {.paragraph}

For even $q$, let $I_q$ be the kernel of the counit on $E_*(\underline G_q)$, where $\underline G_q=\Omega^\infty\Sigma^qG$. The quotients $Q_q=I_q/(I_q*I_q)$ are the additive unstable cooperations. Together they form a ring under $\circ$, and when $E=G$ they pair with additive unstable operations.

Write $\eta_R(a)$ for the image of $[a]-[0]_q$ in $Q_q$ for $a\in\pi_{-q}G$, and put $\bar b(t)=\sum_{n\ge1}\bar b_nt^n$, where $\bar b_n$ is the image of $b_n$ in $Q_2$. For $s+_G t=\sum a^G_{ij}s^it^j$, the two-variable relation in indecomposables becomes the formal group homomorphism equation

$$
\bar b(s+_E t)=\sum_{i+j\ge1}
\eta_R(a^G_{ij})\circ\bar b(s)^{\circ i}\circ\bar b(t)^{\circ j}.
$$

Here $\eta_R(1)$ is the unit for $\circ$, and the linear coefficient $\bar b_1$ represents double suspension.

### Explanation {.explanation}

Each factor has constant term $[0]_2$ and all other coefficients in $I_2$, since both products preserve the counit. Modulo $I_2*I_2$ their $*$-product is $[0]_2$ plus the sum of their nonconstant parts. Distributivity ensures that $\circ$ descends to indecomposables, and we can replace each $[a]$ by $[a]-[0]_q$ in a circle product with $u\in I_r$ since $[0]_q\circ u=0$.

An additive operation represents a primitive cohomology class. Its pairing with $u*v$ therefore vanishes when $u$ and $v$ both have zero counit.

### Example. A primitive that is decomposable

For the Hazewinkel generator $v_1$, comparison of the coefficients of $t^p$ in $H_*(\underline{\mathrm{BP}}_2;\mathbb F_p)$ gives

$$
[v_1]\circ b_1^{\circ p}=-b_1^{*p}.
$$

Indeed, $[p]_E(t)=0$ in ordinary mod-$p$ homology, while the first nonlinear term of $[p]_{\mathrm{BP}}(t)$ is $(1-p^{p-1})v_1t^p$. Since $b_1^{\circ p}$ is primitive, the integer $1-p^{p-1}$ acts on it as $1$ modulo $p$. The only other contribution to the coefficient of $t^p$ comes from $b(t)^{*p}$, whose coefficient in this degree is $b_1^{*p}$. In particular, $[v_1]\circ b_1^{\circ p}$ is a nonzero primitive in the [polynomial algebra](#reference/bordism-hopf-rings?at=bp-hopf-ring-basis), although its image in $Q_2$ is zero.

## Sources

- [Ravenel and Wilson · The Hopf ring for complex cobordism (1977)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hopfring.pdf#page=17) — Theorems 3.8 and 3.10–3.11, Corollary 3.9, and the discussion before Lemma 4.13. The example extracts the first nonlinear coefficient.
- [Strong and Whitehouse · Infinite sums of additive unstable Adams operations and cobordism (2008)](https://arxiv.org/pdf/0812.1481#page=2) — Preprint, §2, pp. 2–3, for the pairing in bidegree $(0,0)$, and Examples 14 on p. 9.
- [Chatham, Hahn, and Yuan · Wilson spaces, Snaith constructions, and elliptic orientations (2024)](https://arxiv.org/pdf/1910.04616#page=38) — Definition 8.10 and the formulas on pp. 38–39. Lemmas 8.4–8.7 apply these relations to the $K(n)$-homology of truncated $\mathrm{BP}$ spaces.
