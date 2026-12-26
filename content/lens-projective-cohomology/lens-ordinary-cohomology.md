---
kind: Cohomology
objects:
  - lens-spaces
  - hz
  - real-projective
  - hf
  - bcp
related:
  - bcp-hz-cohomology
  - lens-oriented-cohomology
  - lens-integral-homology
  - elementary-abelian-two-integral
  - real-projective-ko-groups
aliases:
  - integral cohomology of a lens space
  - mod m cup products in lens spaces
  - H^*(L^{2d-1}(m);Z/m)
  - Cup products in $L^{2d-1}(m)$ over $\mathbb Z$ and $\mathbb Z/m$
  - $H^*(\mathbb{RP}^n;\mathbb Z)$ and $H^*(\mathbb{RP}^n;\mathbb F_2)$
  - H^*(RP^n;F_2)
  - H^*(RP^n;Z)
  - ordinary integral cohomology of RP^n
  - mod 2 cohomology of real projective space
names:
  - Integral cohomology ring of a lens space
  - Lens space cup product
  - name: Integral cohomology of RP^n
    heading: Real projective spaces
  - name: Mod 2 cohomology of real projective space
    heading: Real projective spaces
index:
  - integral Bockstein
  - fundamental class
  - covering space
  - first Stiefel–Whitney class
  - Bockstein homomorphism
title: Ordinary cohomology of finite lens spaces and $\mathbb{RP}^n$
---

# Ordinary cohomology of finite lens spaces and $\mathbb{RP}^n$

## Result

On the scalar lens space $L=L^{2d-1}(m)$, $m\ge2$ and $d\ge1$, put $z=c_1(\pi^*\lambda)$ for the projection $\pi\colon L\to\mathbb{CP}^{d-1}$ and the tautological line $\lambda$. Write $w$ for an integral generator in degree $2d-1$. Modulo $m$, choose a generator $a\in H^1(L;\mathbb Z/m)$ with integral Bockstein $z$ and put $y=z\bmod m$. Then

$$
\begin{aligned}
H^*(L;\mathbb Z)&\cong \mathbb Z[z,w]/(mz,z^d,zw,w^2),\\
H^*(L;\mathbb Z/m)&\cong
(\mathbb Z/m)[a,y]/(y^d,a^2-\epsilon_m y),\\
\epsilon_m&=
\begin{cases}
0 & m\text{ odd},\\
m/2 & m\text{ even}.
\end{cases}
\end{aligned}
$$ {.primary}

Both $z$ and $y$ have degree two, and $ay^{d-1}$ generates the top cohomology modulo $m$. We can also obtain $y$ as the Bockstein of $a$ for the coefficient sequence with middle term $\mathbb Z/m^2$.

## Details

### Prime coefficients and operations {.paragraph}

For $p\mid m$ we get the mod-$p$ ring by reducing $a,y$ and $\epsilon_m$ modulo $p$. On these generators the mod-$p$ Bockstein and total Steenrod operations are

$$
\begin{aligned}
\beta_p(a)&=(m/p)y,\qquad \beta_p(y)=0,\\
\mathrm{Sq}(a)&=a+a^2,\qquad \mathrm{Sq}(y)=y+y^2 &&(p=2),\\
\mathcal P(a)&=a,\qquad \mathcal P(y)=y+y^p &&(p\text{ odd}).
\end{aligned}
$$

If $p\nmid m$, only the unit and a top class survive over $\mathbb F_p$.

### Real projective spaces {.paragraph}

Let $x=w_1(\gamma)$ for the tautological real line $\gamma$ on $\mathbb{RP}^n$, $n\ge0$. Then

$$
H^*(\mathbb{RP}^n;\mathbb F_2)=\mathbb F_2[x]/(x^{n+1}),
\qquad \mathrm{Sq}^i(x^j)=\binom ji x^{j+i}.
$$

For $\mathbb{RP}^{2d-1}$ this is the case $m=2$ with $a=x$ and $y=x^2$. The integral Bockstein of $x$ is $z=c_1(\gamma\otimes\mathbb C)$, and restricting to $\mathbb{RP}^{2d-2}$ gives $\mathbb Z[z]/(2z,z^d)$ in integral cohomology.

### Explanation {.explanation}

Taking the additive formal group law in the [circle bundle calculation](#reference/lens-projective-cohomology?at=lens-oriented-cohomology) gives the integral ring. For the mod-$m$ ring we use the cyclic cup product calculation cited below. Since the cellular differential alternates between $m$ and zero, it vanishes both modulo $m$ and modulo any prime $p$ dividing $m$. Thus a basis modulo $m$ reduces to a basis modulo $p$.

An integral lift of a cocycle representing $a$ has coboundary $m$ times a representative of $z$. Dividing this coboundary by $p$ and reducing modulo $p$ gives $\beta_p(a)=(m/p)y$, whereas $\beta_p(y)=0$ since $y$ lifts integrally. The other operations follow from instability and the Cartan formula. For $m=2$ the mod-two ring is polynomial in $x$ up to the last cell, so restriction to a skeleton just truncates the powers of $x$.

### Example. Lens spaces of orders two and four

For $d\ge2$ the degree-one generator in mod-two cohomology squares to $y\ne0$ on $L^{2d-1}(2)$. On $L^{2d-1}(4)$ its square vanishes, although $y$ still generates degree two.

## Sources

- [Farber and Grant · Robot motion planning, weights of cohomology classes, and cohomology operations (2007)](https://arxiv.org/pdf/0706.2497) — preprint, §5, p. 7, proof of Theorem 11, (11) and the following paragraph, for the mod-$m$ algebra and Bockstein.
- [Kuhn and Lloyd · Chromatic fixed point theory and the Balmer spectrum for extraspecial 2-groups (2022)](https://arxiv.org/pdf/2008.00330) — preprint, proof of Propositions 7.6 and 7.7, for the prime-order cases. The operations above follow from the cellular calculation and instability.
