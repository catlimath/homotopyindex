---
kind: Group actions
browse: trace
title: Circle operator on THH of BP
crossReferenceTitle: Circle operator on THH of BP
objects:
  - thh-bp
  - bp
index:
  - circle action
  - Tate spectral sequence
names:
  - circle action on THH(BP)
  - circle operator on THH(BP)
  - first circle Tate differential for THH(BP)
  - circle operator on Hazewinkel generators in THH(BP)
---

# Circle action on the homotopy groups of $\mathrm{THH}(\mathrm{BP})$

## Result

Let $\sigma$ be the degree-one operator induced by the right circle action on $\mathrm{THH}(\mathrm{BP})$. At any prime $p$, its values on the first two Hazewinkel generators and on the [exterior generators](#reference/thh-brown-peterson?at=thh-bp-coefficients) detected by $[t_n]$ are

$$
\begin{aligned}
\sigma(v_1)&=p\lambda_1,\\
\sigma(v_2)&=p\lambda_2-(p+1)v_1^p\lambda_1,\\
\sigma(\lambda_n)&=0\qquad(n\ge1).
\end{aligned}
$$ {.primary}

On products we use the right Leibniz rule $\sigma(xy)=x\sigma(y)+(-1)^{|y|}\sigma(x)y$.

## Details

### All heights {.paragraph}

Write $\ell_n$ for the coefficient of $z^{p^n}$ in the $p$-typical logarithm, so that $\ell_0=1$. The Hazewinkel generators are defined recursively for $n\ge1$ by

$$
p\ell_n=\sum_{i=0}^{n-1}\ell_i v_{n-i}^{p^i}.
$$

Applying $\sigma$ to this identity and using $\sigma(\ell_n)=\lambda_n$ in rational homotopy gives

$$
\begin{aligned}
\sigma(v_n)={}&p\lambda_n-\sum_{i=1}^{n-1}v_{n-i}^{p^i}\lambda_i\\
&-\sum_{i=1}^{n-1}(p^i\ell_i)v_{n-i}^{p^i-1}\sigma(v_{n-i}).
\end{aligned}
$$

Although the $\ell_i$ are defined rationally, each $p^i\ell_i$ belongs to $\mathrm{BP}_*$, so the recursion is integral.

For any $a\in\mathrm{BP}_*$ one can also compute $\sigma(a)$ directly from the right unit $\eta_R(a)\in\mathrm{BP}_*\mathrm{BP}$. Modulo $(t_1,t_2,\ldots)^2$, the coefficient of $t_i$ in $\eta_R(a)$ is the coefficient of $\lambda_i$ in $\sigma(a)$.

### Explanation {.explanation}

The circle orbit of a zero-simplex $a$ traces the one-simplex $\eta_R(a)$. In the normalized bar complex the constant term disappears and products of two or more $t_i$ are boundaries. In particular, when we apply this to the formula $\eta_R(\ell_n)=\sum_{i=0}^n\ell_i t_{n-i}^{p^i}$ with $t_0=1$, only $t_n$ remains, giving $\sigma(\ell_n)=\lambda_n$.

Since the Hopf element $\eta$ acts trivially, $\sigma^2=0$. Thus $\sigma(\lambda_n)=0$ rationally, and hence integrally since $\pi_*\mathrm{THH}(\mathrm{BP})$ is torsion free.

### Example. The first circle Tate differential

In the circle Tate spectral sequence we have $d^2(t^r x)=t^{r+1}\sigma(x)$ with $|t|=-2$. The same formula holds for $r\ge0$ in the circle homotopy fixed point spectral sequence.

In the Tate spectral sequence, $d^2(t^{-1}v_1)=p\lambda_1$, so $\lambda_1$ has order $p$ on $E^3$. In both spectral sequences, reducing the differential modulo $p$ gives $d^2(v_1)=0$ and $d^2(v_2)=-t v_1^p\lambda_1$.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://arxiv.org/pdf/1905.06698#page=19) — equation (1.1), Lemma 3.1, Propositions 5.1 and 5.5, Theorem 5.6, equation (5.1), and Theorem 6.6. The homotopy fixed point formula follows by comparison with the Tate spectral sequence, which inverts $t$ on $E^2$.
- [Angelini-Knoll, Ausoni, Culver, Höning, and Rognes · Algebraic $K$-theory of elliptic cohomology (2025)](https://arxiv.org/pdf/2204.05890#page=9) — Proposition 3.2 for odd primes. See also the approximate homotopy fixed point differentials in the proofs of Propositions 7.3–7.4.
