---
kind: Operations
objects: [ku-periodic, ko-periodic]
related: [ku-line-power, ku-stable-classifying, ku-adams-thom]
names:
  - name: Adams operations on complex vector bundles
    heading: Complex vector bundles
  - name: Adams operations on the reduced tautological line on CP2
    heading: Example. Complex projective space
  - name: Adams operations on real vector bundles
    heading: Real vector bundles
  - Adams operations on vector bundles
  - Adams operations on line bundles
  - Adams operations on virtual bundles
  - Adams operations on KU^0(X)
index:
  - term: Adams operations
    principal: true
  - splitting principle
---

# Adams operations on vector bundles

## Details

### Complex vector bundles

For a finite CW complex $X$ and $k\ge 1$, the Adams operation $\psi^k\colon\mathrm{KU}^0(X)\to\mathrm{KU}^0(X)$ is a ring homomorphism. For every complex line bundle $L$ on $X$,
$$\psi^k([L])=[L^{\otimes k}].$$

By the splitting principle, this determines $\psi^k([V])$ for every complex vector bundle $V$. Let $\pi\colon\mathrm{Fl}(V)\to X$ be its flag bundle and write $\pi^*V\cong L_1\oplus\cdots\oplus L_r$. Then
$$\pi^*\psi^k([V])=[L_1^{\otimes k}]+\cdots+[L_r^{\otimes k}].$$ {.primary}
For a virtual bundle, $\psi^k([V]-[W])=\psi^k([V])-\psi^k([W])$.

### Explanation {.explanation}

The pullback $\pi^*$ is injective. By naturality $\pi^*\psi^k([V])=\psi^k([\pi^*V])$, so the formula follows from additivity and the formula for lines.

### Example. Complex projective space

Let $L$ be the tautological line on $\mathbb{CP}^m$ and $x=[L]-1$. Then
$$\begin{aligned}
\psi^k\colon\mathrm{KU}^0(\mathbb{CP}^m)&\longrightarrow\mathrm{KU}^0(\mathbb{CP}^m)\\
\mathbb Z[x]/(x^{m+1})&\longrightarrow\mathbb Z[x]/(x^{m+1})\\
x&\longmapsto(1+x)^k-1.
\end{aligned}$$
In particular $\psi^k(x)=kx$ on $\mathbb{CP}^1$, whereas on $\mathbb{CP}^2$ we have
$$\psi^k(x)=kx+\binom{k}{2}x^2,\qquad\psi^k(x^2)=k^2x^2.$$

### Real vector bundles

For a finite CW complex $X$ and $k\ge 1$, the Adams operation $\psi^k\colon\mathrm{KO}^0(X)\to\mathrm{KO}^0(X)$ is a ring homomorphism. For a real line bundle $\lambda$, we have $\lambda^{\otimes 2}\cong 1$, so
$$\psi^k([\lambda])=[\lambda^{\otimes k}]=
\begin{cases}
[\lambda]&k\text{ odd},\\
1&k\text{ even}.
\end{cases}$$ {.computation}

The values on real lines do not determine $\psi^k$. For instance, $\psi^1$ and $\psi^3$ agree on every real line bundle, whereas $\psi^3$ acts by $9$ on $\widetilde{\mathrm{KO}}^0(S^4)$. Indeed, [complexification](#reference/periodic-topological-k-theory?at=ku-ko-coefficients) embeds this group in $\widetilde{\mathrm{KU}}^0(S^4)$, sending a generator $\alpha$ to $2u^{\boxtimes 2}$, where $u$ is the Bott class on $S^2$. Hence
$$c(\psi^3\alpha)=\psi^3(2u^{\boxtimes 2})=18u^{\boxtimes 2}=9c(\alpha).$$

For a general real vector bundle $V$, the Newton polynomials express $\psi^k([V])$ in terms of exterior powers, just as in $\mathrm{KU}$. For example,
$$\psi^2([V])=[V\otimes V]-2[\Lambda^2 V].$$

### Example. The Möbius line

For the Möbius line $\lambda$ over $S^1$, the class $\eta=[\lambda]-1$ generates $\widetilde{\mathrm{KO}}^0(S^1)\cong\mathbb Z/2$. Thus
$$\psi^k(\eta)=\begin{cases}\eta&k\text{ odd},\\0&k\text{ even}.\end{cases}$$

## Sources

- [Adams · Vector fields on spheres (1962)](https://www.math.ens.psl.eu/~benoist/refs/Adams.pdf) — Theorem 5.1 and Corollaries 5.2–5.3 for the operations in both theories, Theorem 7.2 for projective spaces.
- [Fok · Adams operations on the twisted K-theory of compact Lie groups (preprint, 2024)](https://arxiv.org/pdf/2110.09644v3#page=11) — §3, opening paragraph on p. 11, for the splitting formula on complex vector bundles, forgetting the group action.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Remark 4.6: complexification; §5, opening paragraph and Proposition 5.10, and §7: Adams operations.
