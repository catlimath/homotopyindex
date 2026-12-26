---
kind: Group actions
browse: trace
title: Circle operator on THH of MU
crossReferenceTitle: Circle operator on THH of MU
objects:
  - thh-mu
  - mu
index:
  - circle action
  - Tate spectral sequence
names:
  - circle action on THH(MU)
  - circle operator on THH(MU)
  - first circle Tate differential for THH(MU)
  - circle operator on the homotopy of THH(MU)
---

# Circle action on the homotopy groups of $\mathrm{THH}(\mathrm{MU})$

## Result

For the right circle action on $\mathrm{THH}(\mathrm{MU})$, the degree-one operator $\sigma$ satisfies

$$
\begin{aligned}
\sigma[\mathbb{CP}^n]&=(n+1)\lambda'_n,\\
\sigma(\lambda'_n)&=0
\end{aligned}
\qquad(n\ge1).
$$ {.primary}

Here $\lambda'_n$ is the [exterior generator](#reference/thh-complex-bordism?at=thh-mu-integral-coefficients) detected by $[c_n]$. On products we use the right Leibniz rule $\sigma(xy)=x\sigma(y)+(-1)^{|y|}\sigma(x)y$.

## Details

### Arbitrary bordism classes {.paragraph}

Write $I=(c_1,c_2,\ldots)\subset\mathrm{MU}_*\mathrm{MU}$, where the $c_i$ are the coefficients of the strict isomorphism from the right law to the left law in formal group sum coordinates. For $a\in\mathrm{MU}_*$ the formula for $\sigma(a)$ in terms of the right unit $\eta_R$ is

$$
\begin{aligned}
\eta_R(a)&\equiv a+\sum_{i\ge1} a_i c_i\pmod{I^2},\\
\sigma(a)&=\sum_{i\ge1}a_i\lambda'_i .
\end{aligned}
$$

Equivalently, if we write $a$ as a rational polynomial in the logarithm coefficients $m_i=[\mathbb{CP}^i]/(i+1)$, then $a_i=\partial a/\partial m_i$. In particular, each of these partial derivatives belongs to $\mathrm{MU}_*$.

### Explanation {.explanation}

The circle orbit of a zero-simplex $a$ traces the one-simplex $\eta_R(a)$. Its constant term disappears on normalization, and terms in $I^2$ are boundaries in the bar construction. Thus the class of the orbit is $\sum_i a_i[c_i]$.

To see why the $a_i$ are partial derivatives, work rationally and apply $\log_F$ to $\phi(z)=z+_F c_1z^2+_F\cdots$. The resulting series is the logarithm of the right law. Since $\log_F(c_i z^{i+1})\equiv c_i z^{i+1}\pmod{I^2}$, we have $\eta_R(m_i)\equiv m_i+c_i\pmod{I^2}$. Substituting in the polynomial for $a$ gives the derivative formula.

In particular $\sigma(m_n)=\lambda'_n$, so $\sigma[\mathbb{CP}^n]=(n+1)\lambda'_n$. We also have $\sigma(\lambda'_n)=\sigma^2(m_n)=0$ since the Hopf element $\eta$ acts trivially. The formulas for $[\mathbb{CP}^n]$ and $\lambda'_n$ hold integrally because $\pi_*\mathrm{THH}(\mathrm{MU})$ is torsion free.

### Example. The first two Lazard generators

Let $F$ be the universal formal group law for the standard orientation of $\mathrm{MU}$. Writing $a_{ij}=[x^iy^j](x+_F y)$, we have $a_{11}=-2m_1$ and $a_{12}=4m_1^2-3m_2$. Differentiating gives

$$
\begin{aligned}
\sigma(a_{11})&=-2\lambda'_1,\\
\sigma(a_{12})&=-4a_{11}\lambda'_1-3\lambda'_2.
\end{aligned}
$$

### Ordinary power series coordinates {.paragraph}

One can also use the coefficients of the inverse isomorphism $\phi^{-1}(z)=z+\sum_{i\ge1} b_i z^{i+1}$. If $e_i$ is detected by $[b_i]$, then $\lambda'_1=-e_1$ and $\lambda'_2=a_{11}e_1-e_2$. In this basis the circle operator can be nonzero even on an exterior generator, as in $\sigma(e_3)=e_1e_2$.

### Example. The first circle Tate differential

In the circle Tate spectral sequence we have $d^2(t^r x)=t^{r+1}\sigma(x)$ with $|t|=-2$. In particular $d^2(t^{-1}[\mathbb{CP}^1])=2\lambda'_1$, so $\lambda'_1$ has order two on $E^3$.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://arxiv.org/pdf/1905.06698#page=17) — equation (1.1), §§2.4–2.5, Propositions 4.4–4.5 and 5.1–5.2, and Theorems 5.3, 5.4, and 6.2.
- [Buchstaber and Veselov · Chern–Dold character in complex cobordisms and theta divisors (2024)](https://arxiv.org/pdf/2007.05782#page=2) — equation (4), Mishchenko’s formula for $m_n$. The projective space formula follows by applying $\sigma$.
