---
title: THH(ℓ) · Mod p homology as an A_*-comodule algebra
kind: Homology
browse: trace
objects:
  - thh-ell
  - ell
  - ku-connective
  - hf
related:
  - thh-ell-hfp-coefficients
  - thh-bp-coefficients
  - connective-k-steenrod-comodules
aliases:
  - H_*(THH(ell);F_p)
  - H_*(THH(l);F_p)
  - mod p homology of THH(ell)
  - H_*(THH(ku);F_2)
  - H_*(THH(ku_(2));F_2)
  - mod 2 homology of THH(ku)
  - Bokstedt spectral sequence THH(ell)
  - sigma xi_1 sigma xi_2 sigma tau_2
  - $H_*(\mathrm{THH}(\ell);\mathbb F_p)$ · Free over $H_*(\ell;\mathbb F_p)$ on $E(\sigma\bar\xi_1,\sigma\bar\xi_2)\otimes P(\sigma\bar\tau_2)$
names:
  - H_*(THH(ℓ);F_p)
  - mod 2 homology of THH(ku)
  - mod p homology of THH of the Adams summand
  - Bökstedt differentials and multiplicative extensions in mod p homology of THH of the Adams summand
  - name: Hurewicz image of mu in V(1)-homotopy of THH of the connective Adams summand for p at least 5
    heading: Hurewicz images
index:
  - Bökstedt spectral sequence
  - primitive elements
  - Dyer–Lashof operations
  - conjugate Milnor generators
crossReferenceTitle: THH(ℓ) · Mod p homology as an A_*-comodule algebra
---

# Mod-$p$ homology and the Steenrod coaction

## Result

Write $H_*$ for ordinary homology with $\mathbb F_p$ coefficients. For $\ell=BP\langle1\rangle$ at $p$ and $X=\mathrm{THH}(\ell)$ we have an isomorphism of $H_*(\ell)$-algebras

$$
H_*(X)\cong H_*(\ell)\otimes
 \Lambda(x_1,x_2)\otimes\mathbb F_p[y].
$$ {.primary}

The generators $x_i$ and $y$ have degrees $2p^i-1$ and $2p^2$, respectively. In terms of the conjugate Milnor generators and the degree-one circle operator $\sigma$, they are given by

$$
(x_i,y)=
\begin{cases}
(\sigma\bar\xi_i,\sigma\bar\tau_2)&p>2,\\
(\sigma(\bar\xi_i^2),\sigma\bar\xi_3)&p=2.
\end{cases}
$$

We view $H_*(\ell)$ as the subalgebra of $\mathcal A_*$ given by $\mathbb F_p[\bar\xi_1,\bar\xi_2,\ldots]\otimes\Lambda(\bar\tau_2,\bar\tau_3,\ldots)$ at odd primes and by $\mathbb F_2[\bar\xi_1^2,\bar\xi_2^2,\bar\xi_3,\ldots]$ at $p=2$.

## Details

### Passage to residue field coefficients {.paragraph}

At every prime the map $\mathbb F_p\otimes X\to\mathbb F_p\otimes_\ell X$ kills the positive-degree classes of $H_*(\ell)$ and induces an isomorphism of algebras

$$
\begin{aligned}
\mathbb F_p\otimes_{H_*(\ell)} H_*(X)
 &\xrightarrow{\cong}\pi_*\mathrm{THH}(\ell;\mathbb F_p)\\
1\otimes x_i&\longmapsto\lambda_i\\
1\otimes y&\longmapsto\mu .
\end{aligned}
$$ {.computation}

This fixes the [residue field generators](#reference/thh-adams-summand?at=thh-ell-hfp-coefficients). In particular $\sigma\bar\xi_3$ maps to $\mu$ at $p=2$.

### Explanation {.explanation}

We can form $\mathbb F_p\otimes_\ell X$ by base change from $\mathbb F_p\otimes X$ along the augmentation $\mathbb F_p\otimes\ell\to\mathbb F_p$. The Künneth spectral sequence has no higher $\mathrm{Tor}$ terms because $H_*(X)$ is free over $H_*(\ell)$.

### Two coproducts {.paragraph}

All three generators $x_1,x_2,y$ are primitive for the $\mathrm{THH}$ coproduct over $H_*(\ell)$. For the left dual Steenrod coaction $\psi$, only $x_1$ and $x_2$ are primitive. Indeed, $\psi$ restricts to the usual coproduct on $H_*(\ell)$ and satisfies

$$
\begin{aligned}
\psi(x_i)&=1\otimes x_i,\\
\psi(y)&=1\otimes y+c\otimes x_2,
\end{aligned}
$$

where $c=\bar\tau_0$ for odd $p$ and $c=\bar\xi_1$ at $p=2$.

### Hurewicz images {.paragraph}

For $p\ge5$ the mod-$p$ Hurewicz images of $\lambda_i$ and $\mu$ in $H_*(V(1))\otimes H_*(X)$ are

$$
\begin{aligned}
h(\lambda_i)&=1\otimes x_i,\\
h(\mu)&=1\otimes y-\bar\tau_0\otimes x_2 .
\end{aligned}
$$

Here $\bar\tau_0$ in the first factor is the degree-one class of $H_*(V(1))$.

### Explanation {.explanation}

Since $V(1)\otimes X$ is an $\mathbb F_p$-module, the Hurewicz map identifies its homotopy with the comodule primitives in homology. The classes $1\otimes y$ and $\bar\tau_0\otimes x_2$ have the same reduced coaction, $\bar\tau_0\otimes 1\otimes x_2$, so their difference is primitive.

### Powers and Dyer–Lashof operations {.paragraph}

The truncated polynomial factors in the Bökstedt spectral sequence combine into one polynomial algebra on $y$ through the following multiplicative extensions in $H_*(X)$.

$$
\begin{aligned}
(\sigma\bar\tau_k)^p&=\sigma\bar\tau_{k+1}
 &&(p>2,\ k\ge2),\\
(\sigma\bar\xi_k)^2&=\sigma\bar\xi_{k+1}
 &&(p=2,\ k\ge3).
\end{aligned}
$$

At odd primes the two exterior generators are related by $Q^p(x_1)=x_2$. For $p\ge5$ Ausoni and Rognes use this operation to show that the Bökstedt trace of the mod-$p$ class $\lambda_2^K$ in [algebraic $K$-theory](#reference/algebraic-k-traces-connective-k?at=tc-ell-v1) reduces to $\lambda_2$ in $V(1)$-homotopy.

## Sources

- [McClure and Staffeldt · On the topological Hochschild homology of $bu$, I (1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/McClure-Staff.pdf) — Proposition 4.2 at odd primes.
- [Angeltveit and Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195#page=31) — Proposition 5.3, Theorem 5.12 and its proof with $m=2$, and Corollary 5.14.
- [Angeltveit, Hill, and Lawson · Topological Hochschild homology of $\ell$ and $ko$ (2010)](https://arxiv.org/pdf/0710.4368#page=3) — Lemma 2.1 and the opening of §3. The quotient description follows by base change.
- [Ausoni and Rognes · Algebraic $K$-theory of topological $K$-theory (2002)](https://www.math.univ-paris13.fr/~ausoni/papers/tcl.pdf#page=12) — Equation (2.3) and the following paragraph, and Propositions 2.6 and 2.8 with their proofs.
