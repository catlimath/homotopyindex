---
kind: Homotopy groups
browse: trace
title: Circle operator on THH of polynomial rings in characteristic p
aliases:
  - Circle operator
crossReferenceTitle: Circle operator on THH of polynomial rings in characteristic p
objects:
  - thh-fp
  - hf
index:
  - de Rham differential
names:
  - Connes operator on THH of polynomial rings
  - circle action on THH(F_p[t])
---

# Circle operator

## Result

Let $A=k[t_1,\ldots,t_d]$, where $k$ is a perfect field of characteristic $p>0$. On $\pi_*\mathrm{THH}(A)=\Omega^*_{A/k}[\sigma]$, the circle operator $B$ is the degree-one graded derivation

$$
B(\sigma^j\omega)=\sigma^j d_{\mathrm{dR}}\omega
\qquad (j\ge 0,\ \omega\in\Omega^*_{A/k}).
$$ {.primary}

In particular, $B(t_i)=dt_i$, $B(dt_i)=0$, and $B(\sigma)=0$. In the Tate spectral sequence for the circle action, the first differential is $d_2(\alpha)=zB(\alpha)$, where $z$ has bidegree $(-2,0)$.

## Details

### Explanation {.explanation}

Under linearization, $B$ agrees with Connes' operator on Hochschild homology, which sends $t_i$ to the class of $1\otimes t_i$. Thus $B(t_i)=dt_i$. The general identity $B^2=\eta B$ gives $B(dt_i)=0$ here because the Hopf element $\eta$ acts trivially on an $\mathbb F_p$-module spectrum. As $\sigma$ comes from $\mathrm{THH}(\mathbb F_p)$, where $\pi_3=0$, we also have $B(\sigma)=0$ by naturality.

For $k[t]$ we can read off the coefficient in $B(t^m)=m t^{m-1}dt$ directly from the circle action. The free additive monoid $\mathbb N=\{0,1,\ldots\}$ gives $k[t]=k[\mathbb N]$ and a circle-equivariant equivalence

$$
\mathrm{THH}(k[t])\simeq
\mathrm{THH}(k)\otimes\Sigma^\infty_+ B^{\mathrm{cy}}\mathbb N.
$$

The cyclic bar construction $B^{\mathrm{cy}}\mathbb N$ splits according to the total exponent $m$. The component of weight zero is a point, while for $m>0$ the component of weight $m$ retracts equivariantly onto a circle on which $w$ acts by $v\mapsto w^m v$. The two homology generators of this circle correspond to $t^m$ and $t^{m-1}dt$, so the coefficient of $t^{m-1}dt$ in $B(t^m)$ is the degree $m$ of the orbit map. For several variables we take products of these spaces with the diagonal circle action.

### Example. Weight $p$

For $A=k[t]$, the classes $t$ and $dt$ have weight one and $\sigma$ has weight zero. The generators of weight $p$ in degrees zero and one satisfy

$$
B(t^p)=0,\qquad t^{p-1}dt\ne 0.
$$

In fact $t^{p-1}dt$ lies outside the image of $B$, since the coefficient of $t^{p-1}$ in the derivative of any polynomial is zero.

### Example. A mixed monomial

For $A=k[x,y]$, only the $x\,dy$ term of $d(xy)$ survives multiplication on the right by $dx$, giving

$$
B(\sigma xy\,dx)=\sigma x\,dy\,dx=-\sigma x\,dx\,dy.
$$

## Sources

- [Lars Hesselholt · On the $p$-typical curves in Quillen's $K$-theory (1996)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hesselholt96a.pdf#page=13) — (1.4.4), Proposition 1.4.6, and (2.2.1)–(2.2.4).
- [Martin Speirs · On the $K$-theory of truncated polynomial algebras, revisited (2020)](https://arxiv.org/pdf/1901.10602#page=11) — §5, Lemma 10, for the Tate differential.
