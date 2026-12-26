---
kind: Homology
objects:
  - bp
names:
  - Coproduct and conjugation on BP homology cooperations
  - Coproduct of the strict isomorphism in E homology of BP
title: Coproduct, counit, and conjugation in $\mathrm{BP}_*\mathrm{BP}$
---

# Coproduct, counit, and conjugation in $\mathrm{BP}_*\mathrm{BP}$

## Result

Let $V=\pi_*\mathrm{BP}$ and $\Gamma=\mathrm{BP}_*(\mathrm{BP})=V[t_1,t_2,\ldots]$. Over $\Gamma\otimes_V\Gamma$ the two copies of the [universal strict isomorphism](#reference/brown-peterson-homology?at=bp-oriented-homology) are composable, $F_0\xleftarrow{\phi_{01}} F_1\xleftarrow{\phi_{12}} F_2$. The coproduct classifies their composite,

$$
\begin{aligned}
\Delta &: \Gamma\longrightarrow\Gamma\otimes_{V}\Gamma,\\
\Delta(\phi)(x)&=\phi_{01}(\phi_{12}(x)),\\
\Delta(t_1)&=t_1\otimes1+1\otimes t_1,\\
\Delta(t_2)&=t_2\otimes1+t_1\otimes t_1^p+1\otimes t_2\\
&\quad-\frac{v_1}{p}\sum_{i=1}^{p-1}\binom pi t_1^i\otimes t_1^{p-i}.
\end{aligned}
$$ {.primary}

Here $\phi_{01}$ comes from the first factor and $\phi_{12}$ from the second. The two copies of $F_1$ agree because the tensor product is taken over $\eta_R$ on the first factor and $\eta_L$ on the second. In $\Delta(t_2)$, $v_1$ is Hazewinkel’s generator in the leftmost copy of $V$.

## Details

### Recursion {.paragraph}

For the higher generators we can compute in the rationalized tensor product with the [logarithm coefficients](#reference/brown-peterson-homology?at=bp-homology-units) $\ell_i$. With $t_0=\ell_0=1$ we have

$$
\sum_{a+b=n}\ell_a\Delta(t_b)^{p^a}
=\sum_{a+i+j=n}\ell_a t_i^{p^a}\otimes t_j^{p^{a+i}}.
$$

The term with $a=0$ on the left is $\Delta(t_n)$, and the other terms involve only lower coproducts. The result lies in $\Gamma\otimes_V\Gamma$. By duality this recursion also computes [composition of stable operations](#reference/brown-peterson-cohomology?at=bp-stable-cohomology-operations).

### Explanation {.explanation}

The recursion is the identity $\Delta(\eta_R(\ell_n))=1\otimes\eta_R(\ell_n)$ written out on both sides. In expanding the right side we move each $\ell_b$ to the first factor by the relation $1\otimes\ell_b=\eta_R(\ell_b)\otimes1$. For $n=2$ the mixed terms in $\ell_1\Delta(t_1)^p$ account for the sum with coefficient $-v_1/p$.

### Counit and conjugation {.paragraph}

The counit $\epsilon:\Gamma\to V$ classifies the identity, and conjugation $c:\Gamma\to\Gamma$ classifies the inverse series.

$$
\begin{aligned}
\epsilon\eta_L&=\epsilon\eta_R=\mathrm{id}, & \epsilon(t_n)&=0\quad(n>0),\\
c\eta_L&=\eta_R, & c(\phi)(x)&=\phi^{-1}(x).
\end{aligned}
$$

In particular, $c(t_1)=-t_1$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf#page=151) — Part II, Theorem 16.1(iii)–(v) and its proof.
- [Ravenel · A novice’s guide to the Adams–Novikov spectral sequence (1978)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/Novice.pdf#page=18) — Theorem 3.12 and the following example.
