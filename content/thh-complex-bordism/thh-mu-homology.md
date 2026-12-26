---
kind: Homology
browse: trace
title: Mod p homology of THH of MU
crossReferenceTitle: Mod p homology of THH of MU
objects:
  - thh-mu
  - mu
index:
  - Steenrod coaction
names:
  - H_*(THH(MU);F_p)
  - mod p homology of THH(MU)
  - THH(MU;F_p)
---

# Mod $p$ homology of $\mathrm{THH}(\mathrm{MU})$

## Result

For any prime $p$, write $H_*(-)=H_*(-;\mathbb F_p)$. Then as a comodule algebra over the dual Steenrod algebra,

$$
H_*(\mathrm{THH}(\mathrm{MU}))
\cong H_*(\mathrm{MU})\otimes
\Lambda_{\mathbb F_p}(\sigma m_i\mid i\ge1).
$$ {.primary}

Here $H_*(\mathrm{MU})=\mathbb F_p[m_1,m_2,\ldots]$ with $|m_i|=2i$. For the choice of $m_i$ below, the circle operator on homology takes each $m_i$ to a primitive class $\sigma m_i$ of degree $2i+1$.

## Details

### Choice of homology generators {.paragraph}

When $i+1=p^j$ we take $m_i$ from the $\mathrm{BP}$ summand. It corresponds to the conjugate Milnor generator $\bar\xi_j$ at odd primes and to $\bar\xi_j^2$ at $p=2$. For all other $i$ we choose $m_i$ primitive.

We use $m_i$ here for a mod $p$ homology class, whereas in the [circle calculation](#reference/thh-complex-bordism?at=thh-mu-circle) it denotes a logarithm coefficient in $\mathrm{MU}_*\otimes\mathbb Q$.

### Explanation {.explanation}

Since $H_*(\mathrm{MU})$ is polynomial, its Hochschild homology is exterior over $H_*(\mathrm{MU})$ on the classes $\sigma m_i$ in filtration one. The Bökstedt spectral sequence therefore collapses by multiplicativity. At $p=2$ there could still be a hidden square, but $(\sigma m_i)^2=Q^{2i+1}(\sigma m_i)=\sigma Q^{2i+1}(m_i)=0$ since $H_*(\mathrm{MU})$ is concentrated in even degrees.

The coaction on $\sigma m_i$ is obtained by applying $1\otimes\sigma$ to the coaction on $m_i$. Even when $i+1=p^j$, all terms other than $1\otimes m_i$ have $p$th powers in the right factor, so only $1\otimes\sigma m_i$ remains.

### THH with field coefficients {.paragraph}

If we use the ordinary orientation to make $\mathbb F_p$ an $\mathrm{MU}$-bimodule, we obtain

$$
\pi_*\mathrm{THH}(\mathrm{MU};\mathbb F_p)
\cong \Lambda_{\mathbb F_p}(\lambda'_i\mid i\ge1).
$$

Here the $\lambda'_i$ are the images of the [homotopy generators](#reference/thh-complex-bordism?at=thh-mu-integral-coefficients) under base change along $\mathrm{MU}\to\mathbb F_p$. Simply reducing $\pi_*\mathrm{THH}(\mathrm{MU})$ modulo $p$ would leave the factor $\mathrm{MU}_*/p$.

## Sources

- [Lunøe-Nielsen and Rognes · The Segal conjecture for topological Hochschild homology of complex cobordism (2011)](https://arxiv.org/pdf/1010.5635#page=16) — Definition 6.1 and Lemma 6.2.
- [Lunøe-Nielsen and Rognes · Continuous homology of topological periodic homology of complex cobordism (preprint, 2026)](https://arxiv.org/pdf/2606.30240#page=82) — equations (10.5)–(10.8), including the convention at $p=2$.
- [Angelini-Knoll, Hahn, and Wilson · Syntomic cohomology of Morava $K$-theory (preprint, 2024)](https://arxiv.org/pdf/2410.07048#page=9) — Recollection 2.2.1 and the beginning of §2.3.
