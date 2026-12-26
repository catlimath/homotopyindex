---
kind: Cohomology
objects: [en, finite-gl]
aliases: ['Morava E cohomology of finite general linear groups', 'E_n^0(BGL_d(F_q))', 'Tanabe theorem BGL']
related: [en-finite-gl-transfer, bcp-en-cohomology]
names:
  - name: GL block sum in Morava E theory
    heading: Block sum
  - name: extension of finite fields in Morava E theory
    heading: Extension of the field
  - Chern classes in E^0(BGL_d(F_q)) for odd p dividing q-1
  - Frobenius relations for Morava E-cohomology of GL_d(F_q)
  - name: GL1 of a finite field in Morava E cohomology at an odd prime dividing q-1
    heading: Example. One-dimensional matrices
index:
  - Frobenius
  - term: Chern class
    principal: true
  - regular sequence
  - restriction to a maximal torus
---

# Frobenius relations in $E_n^0(B\mathrm{GL}_d(\mathbb F_q))$

## Result

Let $q$ be a prime power, $p$ an odd prime dividing $q-1$, and $G_d=\mathrm{GL}_d(\mathbb F_q)$. Let $E=E_n$ be Morava $E$-theory at $p$ with $E_0=\mathbb Z_p[[u_1,\ldots,u_{n-1}]]$.

Fix an embedding $\overline{\mathbb F}_q^\times\hookrightarrow S^1$ for the Brauer lift. Let $x_j$ be the Euler class of the $j$th coordinate character of $(\overline{\mathbb F}_q^\times)^d$ in the degree-zero coordinate of Hutchinson, Marsh, and Strickland. For the $i$th elementary symmetric polynomial $\sigma_i$, write
$$\begin{aligned}
c_i&=(-1)^i\sigma_i(x_1,\ldots,x_d),\\
c'_i&=(-1)^i\sigma_i([q]_E(x_1),\ldots,[q]_E(x_d)).
\end{aligned}$$
Then
$$E^*(BG_d)\cong E_*[[c_1,\ldots,c_d]]/(c'_1-c_1,\ldots,c'_d-c_d),\qquad |c_i|=0.$$ {.primary}
The relations form a regular sequence. The ring is finite free over $E_*$ with [rank given by the transfer basis](#reference/morava-e-finite-general-linear?at=en-finite-gl-transfer).

## Details

### Example. One-dimensional matrices

For $G_1=\mathbb F_q^\times\cong C_{q-1}$, the relation $[q]_E(z)=z$ on the Euler class $z=-c_1$ gives
$$E^0(BG_1)\cong E_0[[z]]/([q-1]_E(z)).$$
This [cyclic ring](#reference/cohomology-bcp?at=bcp-en-cohomology) has rank $p^{nv_p(q-1)}$ over $E_0$.

### Block sum

Let $E=E_n$ at an odd prime $p\mid q-1$, and let $G_d=\mathrm{GL}_d(\mathbb F_q)$. Write $J_d(q)=(c'_i-c_i\mid 1\le i\le d)$ for the ideal of [Frobenius relations](#reference/morava-e-finite-general-linear?at=en-finite-gl-cohomology). The block inclusion $\beta\colon G_a\times G_b\to G_{a+b}$ induces
$$\begin{aligned}
(B\beta)^*\colon E^0(BG_{a+b})&\longrightarrow E^0(B(G_a\times G_b))\\
\frac{E_0[[c_1,\ldots,c_{a+b}]]}{J_{a+b}(q)}&\longrightarrow \frac{E_0[[c_1,\ldots,c_a]]}{J_a(q)}\otimes_{E_0}\frac{E_0[[c_1,\ldots,c_b]]}{J_b(q)}\\
c_i&\longmapsto\sum_{j+k=i}c_j\otimes c_k.
\end{aligned}$$ {.computation}
Here $c_0=1$ and $c_i=0$ for $i$ greater than the rank of the corresponding block.

### Extension of the field

Let $E=E_n$ at an odd prime $p\mid q-1$, and let $j\colon\mathrm{GL}_d(\mathbb F_q)\hookrightarrow\mathrm{GL}_d(\mathbb F_{q^m})$ be the inclusion. For a common choice of embedding $\overline{\mathbb F}_q^\times\hookrightarrow S^1$, the ideals of [Frobenius relations](#reference/morava-e-finite-general-linear?at=en-finite-gl-cohomology) satisfy $J_d(q^m)\subseteq J_d(q)$. The induced map is
$$\begin{aligned}
(Bj)^*\colon E^0(B\mathrm{GL}_d(\mathbb F_{q^m}))&\longrightarrow E^0(B\mathrm{GL}_d(\mathbb F_q))\\
E_0[[c_1,\ldots,c_d]]/J_d(q^m)&\longrightarrow E_0[[c_1,\ldots,c_d]]/J_d(q)\\
c_i&\longmapsto c_i.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

Both sets of classes restrict from $\mathrm{GL}_d(\overline{\mathbb F}_q)$. The $q^m$-power Frobenius is the $m$th iterate of the $q$-power Frobenius, so $J_d(q^m)\subseteq J_d(q)$.

## Sources

- [Hutchinson–Marsh–Strickland · Chromatic (co)homology of finite general linear groups (2022)](https://arxiv.org/abs/1907.04970v2) — Theorem 1.1 (Tanabe); Definitions 5.1, 5.14 and 5.16, Proposition 5.17, Remark 5.23, and Remark 11.2 for the classes and the action of Frobenius; Proposition 5.6(a) for the one-variable rank.
