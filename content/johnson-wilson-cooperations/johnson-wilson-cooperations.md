---
title: Johnson–Wilson cooperations by base change
kind: Cooperations
browse: homology
objects:
  - johnson-wilson
  - bp
aliases:
  - E(n)_*E(n)
  - E(n)_*BP
  - Johnson Wilson cooperations
  - Johnson Wilson Hopf algebroid
  - Johnson Wilson homology of BP
  - Landweber exact base change
names:
  - name: E(n)_*BP
    heading: Two-sided change of coefficients
  - name: Johnson–Wilson cooperation structure maps
    heading: Hopf algebroid maps
  - E(n)_*E(n)
  - Johnson–Wilson cooperations
  - name: First Hazewinkel relation in E(1) cooperations modulo p
    heading: Example. Height one
index:
  - Landweber exact functor theorem
  - term: Hopf algebroid
    principal: true
  - right unit
  - strict isomorphism of formal group laws
---

# Generators and relations for $E(n)_*E(n)$

## Result

Fix a prime $p$ and $n\ge1$. Let $R=E(n)_*=\mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}]$, with Hazewinkel generators. Let $w_i\in R[t_1,t_2,\ldots]$ be the polynomial obtained from the [Brown–Peterson right unit](#reference/brown-peterson-cooperations?at=bp-right-unit) $\eta_R(v_i)$ by setting $v_j=0$ for $j>n$ on the left. As a graded left $R$-algebra,
$$
E(n)_*E(n)\cong
\left(\frac{R[t_1,t_2,\ldots]}{(w_{n+1},w_{n+2},\ldots)}\right)[w_n^{-1}].
$$ {.primary}

Here $|t_i|=|w_i|=2(p^i-1)$. These are the ordinary cooperations $\pi_*(E(n)\otimes E(n))$, without completion.

## Details

### Two-sided change of coefficients {.paragraph}

Let $A=\mathrm{BP}_*$ and $\Gamma=\mathrm{BP}_*\mathrm{BP}$. The left and right $A$-actions on $\Gamma$ are through $\eta_L$ and $\eta_R$, respectively.
$$
\begin{aligned}
E(n)_*\mathrm{BP}&\cong R\otimes_A\Gamma
  \cong R[t_1,t_2,\ldots],\\
E(n)_*E(n)&\cong R\otimes_A\Gamma\otimes_A R .
\end{aligned}
$$ {.computation}

### Explanation {.explanation}

Landweber exactness gives $E(n)_*(X)\cong R\otimes_A\mathrm{BP}_*(X)$. Applying this first to $\mathrm{BP}$ leaves every polynomial generator $t_i$. Applying it to the other factor kills $w_i$ for $i>n$ and inverts $w_n$.

Even rationally, the localization is necessary. The [logarithm recursion](#reference/brown-peterson-cooperations?at=bp-right-unit) gives $w_i-pt_i\in(R\otimes\mathbb Q)[t_1,\ldots,t_{i-1}]$, so the $w_i$ are independent polynomial generators over $R\otimes\mathbb Q$. After killing $w_i$ for $i>n$, one could still set $w_n=0$. Inverting $w_n$ gives
$$
E(n)_*E(n)\otimes\mathbb Q
  \cong (R\otimes\mathbb Q)[w_1,\ldots,w_{n-1},w_n^{\pm1}].
$$

### Hopf algebroid maps {.paragraph}

The Hopf algebroid is flat over $R$. For $1\le i\le n$ the units are
$$
\begin{aligned}
\eta_L\colon R&\longrightarrow E(n)_*E(n),&v_i&\longmapsto v_i,\\
\eta_R\colon R&\longrightarrow E(n)_*E(n),&v_i&\longmapsto w_i .
\end{aligned}
$$
Let $F_L$ and $F_R$ be the images of the $E(n)$ formal group law under $\eta_L$ and $\eta_R$. The $t_i$ describe the strict isomorphism
$$
\begin{aligned}
f\colon F_R&\longrightarrow F_L,\\
x&\longmapsto x+_{F_L}t_1x^p+_{F_L}t_2x^{p^2}+_{F_L}\cdots .
\end{aligned}
$$
The [coproduct](#reference/brown-peterson-cooperations?at=bp-coproduct) represents $f\circ g$ with $f$ in the first tensor factor and $g$ in the second, so $w_i\otimes1=1\otimes v_i$. Conjugation represents $f^{-1}$ and exchanges $v_i$ and $w_i$. The counit kills every $t_j$ for $j>0$.

### Example. Height one

For $E(1)$ the ratio $u=w_1/v_1$ is a unit of degree zero. Setting $v_2=w_2=0$ in the right unit formulas gives
$$
\begin{aligned}
u&=1+p\,t_1/v_1,\\
pt_2&=\frac{w_1^{p+1}-v_1^{p+1}}p-v_1t_1^p .
\end{aligned}
$$
After substitution of $w_1=v_1+pt_1$, the quotient in the second line reduces to $v_1^pt_1$ modulo $p$. Dividing by $v_1^{p+1}$ gives $(t_1/v_1)^p=t_1/v_1$ modulo $p$.

### Height zero {.paragraph}

With $E(0)=\mathbb Q$, both the coefficients and the cooperations are $\mathbb Q$.

## Sources

- [Shimomura and Yabe · The homotopy groups $\pi_*(L_2S^0)$ (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/shimomura-yabe.pdf#page=5) — §3, (3.1)–(3.4), for the Hazewinkel convention, two-sided tensor product, and first right units. The localized presentation and height-one calculation follow by substitution.
- [Hovey and Strickland · Comodules and Landweber exact homology theories (preprint, 2003)](https://arxiv.org/pdf/math/0301232#page=7) — Example 0.1(d) and §2 through Corollary 2.3 for Landweber exactness, the Hopf algebroid maps, and flatness.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2#page=10) — §3, pp. 10–11, for the strict isomorphism and order of composition before base change.
- [Baker and Richter · $\Gamma$-cohomology of rings of numerical polynomials and $E_\infty$ structures on $K$-theory (preprint, 2005)](https://arxiv.org/pdf/math/0304473#page=14) — proof of Proposition 6.1, for the ratio of the two images of $v_1$.
