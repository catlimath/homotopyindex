---
title: 'The Hopkins–Kuhn–Ravenel character of the Euler class of a faithful character of $C_p$'
group: 'Characters, transfers and change of height'
keywords: HKR generalized character map cyclic group Euler class Morava E theory
objects: [en, bcp]
alsoIn: [homology]
legacy: proposal
names:
  - HKR cyclic
  - HKR characters of C_p
  - HKR characters on BCp
  - Euler class character value for a cyclic group
  - HKR character of the Euler class of C_p
index:
  - level structure
  - term: generalized characters
    principal: true
  - p-power torsion of a formal group
---

# Characters on $BC_p$

## Result

Let $E=E_n$ at $p$. Regard $C_p$ as the group of $p$th roots of unity, and let $z$ be the restriction of the degree-zero coordinate on $\mathbb{CP}^\infty$ along $BC_p\to BS^1$. Each $\alpha\colon\mathbb Z_p^n\to C_p$ induces a map $\alpha_1\colon(\mathbb Z/p)^n\to C_p$. Write $t_\alpha$ for the image of $(B\alpha_1)^*z$ in the [character ring](#reference/morava-e-characters?at=hkr-general). Then
$$\begin{aligned}
\chi_{C_p}\colon E^0(BC_p)&\longrightarrow\prod_{\alpha\in C_p^n} L(E_0)\\
E_0[[z]]/([p]_E(z))&\longrightarrow\prod_{\alpha\in C_p^n} L(E_0)\\
z&\longmapsto(t_\alpha)_\alpha.
\end{aligned}$$ {.primary}
To evaluate an arbitrary class, take its polynomial representative of degree less than $p^n$ and substitute $t_\alpha$ for $z$.

## Details

### Prescribing character values

Here $t_\alpha=e(\alpha)$, where we regard $C_p$ as a subgroup of $S^1$. The value at the trivial homomorphism is $0$, and the other $p^n-1$ values are units. For $\alpha\ne\beta$ the difference $t_\alpha-t_\beta$ is a unit multiple of $e(\alpha\beta^{-1})$, hence itself a unit in $L(E_0)$.

In $L(E_0)\otimes_{E_0} E^0(BC_p)$ we can therefore write down a class whose character is $1$ at $\alpha$ and $0$ at every other tuple. Writing $z$ for $1\otimes z$, we have
$$\chi_{C_p}\left(\prod_{\beta\ne\alpha}\frac{z-t_\beta}{t_\alpha-t_\beta}\right)(\gamma)
=\begin{cases}1&\gamma=\alpha,\\0&\gamma\ne\alpha.\end{cases}$$ {.computation}
These classes are the idempotents corresponding to the factors in the HKR character theorem.

### Explanation {.explanation}

In $E^0(B(\mathbb Z/p)^n)$, write $z_\alpha=(B\alpha_1)^*z$. The tensor product of the line for $\alpha$ with the dual of the line for $\beta$ gives
$$z_{\alpha\beta^{-1}}=z_\alpha-_E z_\beta=(z_\alpha-z_\beta)\,u(z_\alpha,z_\beta),$$
where $x-_E y$ is subtraction in the formal group law of $E$ and $u(x,y)$ is a power series with constant term $1$. Passing to $L(E_0)$ gives the asserted relation between $e(\alpha\beta^{-1})$ and $t_\alpha-t_\beta$.

### Example. $C_2$ at height two

Identify $C_2$ with $\mathbb Z/2$ and let $z_1,z_2\in E_2^0(BC_2^2)$ come from the two projections. In the order $(0,0),(1,0),(0,1),(1,1)$, the four values of $z$ are the images in $L(E_0)$ of
$$\bigl(0,\ z_1,\ z_2,\ z_1+_E z_2\bigr).$$
The last entry comes from the tensor product of the two lines. Interchanging the basis vectors interchanges the middle entries. The idempotent for $(1,0)$ has character $(0,1,0,0)$. This function does not satisfy the [change of basis condition](#reference/morava-e-characters?at=hkr-general&heading=Characters+after+inverting+%24p%24), so it does not come from $E^0(BC_2)[1/2]$.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §1.3 and Proposition 5.12 for pullback of Euler classes, Proposition 5.2 and Lemma 5.7 for the finite free presentation, Corollary 6.8 and §6.4 for the cyclic character map. The idempotent formula is interpolation using Proposition 6.2 and Lemma 6.3, pp. 579–580. The four values and the change of basis follow by restriction and Theorem C.
