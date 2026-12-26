---
title: THH(BP) · p-local homotopy ring
kind: Homotopy groups
browse: trace
objects:
  - thh-bp
  - bp
related:
  - thh-mu-integral-coefficients
  - bp-hazewinkel
aliases:
  - THH(BP)
  - THH_*(BP)
  - pi_* THH(BP)
  - π_* THH(BP)
  - homotopy of THH(BP)
  - topological Hochschild homology of BP
  - THH of Brown-Peterson
  - lambda_n generators THH(BP)
  - $\pi_*\mathrm{THH}(\mathrm{BP})$ · $p$-local exterior algebra over $\mathrm{BP}_*$
names:
  - degrees of the exterior generators of THH(BP)
  - homotopy ring of THH(BP)
  - p-local coefficients of Brown–Peterson topological Hochschild homology
  - name: Quillen map on THH of complex bordism
    heading: The Quillen map
index:
  - circle operator
  - cyclic bar construction
  - bar spectral sequence
  - Hazewinkel generators
crossReferenceTitle: THH(BP) · p-local homotopy ring
---

# Homotopy groups of $\mathrm{THH}(\mathrm{BP})$

## Result

Let $\mathrm{BP}$ be the $p$-local Brown–Peterson spectrum at any prime $p$. As a graded $\mathrm{BP}_*$-algebra,

$$
\begin{gathered}
\pi_*\mathrm{THH}(\mathrm{BP})
\cong \Lambda_{\mathrm{BP}_*}(\lambda_n\mid n\ge1),\\
|\lambda_n|=2p^n-1.
\end{gathered}
$$ {.primary}

Here $\mathrm{BP}_*=\mathbb Z_{(p)}[v_1,v_2,\ldots]$ with $|v_n|=2p^n-2$. The multiplication on $\mathrm{THH}(\mathrm{BP})$ is $E_3$ since $\mathrm{BP}$ is an $E_4$ ring spectrum.

## Details

### Generators {.paragraph}

Let $F$ denote the universal $p$-typical formal group law. Over $\mathrm{BP}_*\mathrm{BP}$ we write the strict isomorphism from the right law to the left law as

$$
\phi(z)=z+_F t_1z^p+_F t_2z^{p^2}+_F\cdots.
$$

We take $\lambda_n$ to be the class detected by $[t_n]$ in filtration one of the skeletal spectral sequence. If $\ell_n$ is the coefficient of $z^{p^n}$ in $\log_F(z)$, then the [circle operator](#reference/thh-brown-peterson?at=thh-bp-circle) on rational homotopy satisfies $\sigma(\ell_n)=\lambda_n$.

### Explanation {.explanation}

In the cyclic bar construction we can describe a chain of strict isomorphisms by giving the composite from each formal group law to the first. In these coordinates the simplicial homotopy groups are the bar construction of $\mathbb Z_{(p)}[t_1,t_2,\ldots]$ tensored with $\mathrm{BP}_*$. The resulting Tor algebra is exterior over $\mathrm{BP}_*$ on the classes $[t_n]$ in filtration one, so the skeletal spectral sequence collapses by multiplicativity.

Each $[t_n]$ lifts uniquely to homotopy since filtration zero is concentrated in even degrees. The homotopy groups are torsion free, so graded commutativity implies $\lambda_n^2=0$ even at $p=2$.

### The Quillen map {.paragraph}

For the [exterior generators](#reference/thh-complex-bordism?at=thh-mu-integral-coefficients) of $\pi_*\mathrm{THH}(\mathrm{MU})$ defined using formal group sums, the Quillen map $q\colon\mathrm{MU}\to\mathrm{BP}$ induces

$$
\begin{aligned}
\mathrm{THH}(\mathrm{MU})&\xrightarrow{\mathrm{THH}(q)}\mathrm{THH}(\mathrm{BP})\\
\Lambda_{\mathrm{MU}_*}(\lambda'_i)&\longrightarrow\Lambda_{\mathrm{BP}_*}(\lambda_n)\\
\lambda'_{p^n-1}&\longmapsto\lambda_n \quad(n\ge1)\\
\lambda'_i&\longmapsto 0 \quad(i+1\notin\{p,p^2,\ldots\}).
\end{aligned}
$$

On coefficients $q_*\colon\mathrm{MU}_*\to\mathrm{BP}_*$ classifies $F$.

### Explanation {.explanation}

Choose an $E_2$ lift of $q$. Under $q$ the universal strict isomorphism specializes to the one displayed above, so $c_{p^n-1}$ maps to $t_n$ and all other $c_i$ map to zero. By naturality of the skeletal spectral sequence the same formula holds for the bar classes, hence also for their unique lifts to homotopy.

## Sources

- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (2020)](https://arxiv.org/pdf/1905.06698#page=16) — §3 and Propositions 4.3–4.6 and 5.5. The formula for the Quillen map follows from the change of coordinates in §3.
- [Basterra and Mandell · The multiplication on BP (2013)](https://arxiv.org/pdf/1101.0023#page=1) — Theorem 1.1.
- [Chadwick and Mandell · $E_n$ genera (2015)](https://arxiv.org/pdf/1310.3336#page=2) — Corollary 1.3.
