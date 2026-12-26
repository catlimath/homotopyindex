---
kind: Homology
objects:
  - bp
names:
  - E_*(BP)
  - complex oriented homology of BP
aliases:
  - Complex-oriented homology of $\mathrm{BP}$
title: Homology in a complex-oriented theory
---

# Homology in a complex-oriented theory

## Result

Let $E$ be a $p$-local homotopy commutative ring spectrum with a chosen $p$-typical orientation $\mathrm{BP}\to E$. Then $E_*(\mathrm{BP})$ is a polynomial algebra over $E_*$,

$$
E_*(\mathrm{BP})\cong E_*[t_1,t_2,\ldots],
\qquad |t_i|=2(p^i-1).
$$ {.primary}

In particular, for $\mathrm{BP}$ with its standard orientation, we write the algebra of cooperations over the left unit $\eta_L$ as

$$
\begin{aligned}
V&=\pi_*\mathrm{BP}=\mathbb Z_{(p)}[v_1,v_2,\ldots],\\
\Gamma&=\mathrm{BP}_*(\mathrm{BP})=V[t_1,t_2,\ldots],
\qquad |v_i|=|t_i|.
\end{aligned}
$$

## Details

### The strict isomorphism {.paragraph}

On $\mathbb{CP}^{\infty}$ the orientations of $E$ and $\mathrm{BP}$ give two coordinates $x_L$ and $x_R$ in $(E\otimes\mathrm{BP})$-cohomology. The generators $t_i$ are defined by expressing $x_L$ in terms of $x_R$ using the formal group law $F_L$,

$$
\begin{aligned}
x_L&=\phi(x_R),\qquad\phi:F_R\longrightarrow F_L,\\
\phi(x)&=x+_{F_L}t_1x^p+_{F_L}t_2x^{p^2}+_{F_L}\cdots .
\end{aligned}
$$

Here $t_0=1$. Over $\Gamma$ this is the universal strict isomorphism between $p$-typical formal group laws, with $F_L$ and $F_R$ obtained from the universal law over $V$ by the [two units](#reference/brown-peterson-homology?at=bp-homology-units).

### Change of coefficients {.paragraph}

Applying the orientation $\mathrm{BP}\to E$ to the left factor of $\mathrm{BP}\otimes\mathrm{BP}$ preserves the $t_i$ and induces an isomorphism

$$
E_*\otimes_{V,\eta_L}\Gamma\xrightarrow{\ \cong\ } E_*(\mathrm{BP}).
$$

The tensor product is ordinary, without completion, even when $E_*$ is not flat over $V$. Evaluation on the monomials $t^R$ gives the [dual description of cohomology](#reference/brown-peterson-cohomology?at=bp-oriented-cohomology).

### Explanation {.explanation}

Since the monomials $t^R$ form a basis of $\Gamma$ over $V$ on the left, the map of left $\mathrm{BP}$-modules they represent is an isomorphism on homotopy groups and hence an equivalence

$$
\bigoplus_R\Sigma^{|t^R|}\mathrm{BP}
\xrightarrow{\ \simeq\ }\mathrm{BP}\otimes\mathrm{BP}.
$$

More generally, for a right $\mathrm{BP}$-module $M$ we have a map $\bigoplus_R\Sigma^{|t^R|}M\to M\otimes\mathrm{BP}$ whose $R$th component is $1\otimes t^R$ followed by the action on $M$. For a free module $M=X\otimes\mathrm{BP}$ this is the equivalence above tensored with $X$.

For $M=E$, the action on $E$ and multiplication in $\mathrm{BP}$ are the parallel arrows in the diagram

$$
E\otimes\mathrm{BP}\otimes\mathrm{BP}\rightrightarrows E\otimes\mathrm{BP}\longrightarrow E.
$$

In the stable homotopy category this is a split coequalizer, with splittings given by inserting the unit on the right. Both functors of $M$ preserve this split coequalizer. Since the comparison is natural for module maps and an equivalence on the two free modules, it is an equivalence on $E$ as well. The resulting $E_*$-basis consists of monomials in the images of the $t_i$ since the orientation preserves products.

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf#page=151) — Part II, Theorem 16.1 and (16.4)–(16.5). The change of coefficients follows from the free module splitting of Part II, Lemma 11.1.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Rog20.pdf#page=11) — §3, pp. 948–949, for the strict isomorphism and the two units.
