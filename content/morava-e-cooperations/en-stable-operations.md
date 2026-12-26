---
title: Continuous functions and degree-zero operations in Morava $E$-theory
kind: Cooperations
browse: operations
objects:
  - en
  - ku-periodic
aliases:
  - Stable Morava E-theory operations under composition
  - E_n^*E_n
  - Morava E stable operations
  - completed twisted group ring
  - Morava E Iwasawa algebra
  - stable Morava E operations composition
  - Commutator of a stable Adams operation with Bott multiplication in p-complete KU
  - Stable operations on $E_n$ under composition
names:
  - Continuous functions on the extended Morava stabilizer group
  - Completed Morava E cooperations
  - name: E_n^* E_n
    heading: Operations
  - name: Morava E completed twisted group ring
    heading: Operations
  - name: Morava E Iwasawa algebra
    heading: Operations
  - name: Morava E stable operations and the extended stabilizer group ring
    heading: Operations
  - name: Stable operations in Morava E-theory
    heading: Operations
  - name: Bott class and Adams operations in height one cooperations
    heading: Example. Height one
index:
  - Morava stabilizer group
  - term: stable cohomology operations
    principal: true
  - Adams operations
  - continuous dual
---

# Continuous functions on the stabilizer group

## Result

Fix a prime $p$ and a height $n\geq 1$. Let $E=E_n$ be Morava $E$-theory for the Honda formal group $\Gamma_n$ over $k=\mathbb F_{p^n}$. The extended stabilizer group $G=\operatorname{Aut}_k(\Gamma_n)\rtimes\operatorname{Gal}(k/\mathbb F_p)$ acts on $E$ on the left, with $gh=g\circ h$.

Write $E_*^\vee E=\pi_*L_{K(n)}(E\otimes E)$. With $\mu$ the multiplication on $E$, evaluation gives an isomorphism of graded $E_*$-algebras

$$
\begin{aligned}
\Phi\colon E_*^\vee E&\xrightarrow{\cong} C(G,E_*)\\
\Phi(z)(g)&=(\mu\circ(1\otimes g))_*z .
\end{aligned}
$$ {.primary}

Multiplication is pointwise. The coefficient ring is $E_*=W(k)[[u_1,\ldots,u_{n-1}]][u^{\pm1}]$ with $|u|=2$ and $|u_i|=0$. The functions in degree $t$ are continuous for the profinite topology on $G$ and the $\mathfrak m$-adic topology on $E_t$, where $\mathfrak m=(p,u_1,\ldots,u_{n-1})$.

## Details

### Completion {.paragraph}

The completed cooperations are pro-free over $E_*$, meaning the $\mathfrak m$-adic completion of a free module. For the ordinary cooperations $E_tE=\pi_t(E\otimes E)$,

$$
\begin{aligned}
E_t^\vee E&\cong(E_tE)^\wedge_{\mathfrak m}\\
 &\cong \varprojlim_r\,\varinjlim_U
 \operatorname{Map}(G/U,E_t/\mathfrak m^r E_t).
\end{aligned}
$$

Here $U$ ranges over open normal subgroups of $G$. The finite quotient needed modulo $\mathfrak m^r$ can depend on $r$.

### Explanation {.explanation}

Both sides of $\Phi$ are pro-free, so it suffices to compare their reductions modulo $\mathfrak m$. Both vanish in odd degrees, and multiplication by $u$ is invertible, leaving just the degree-zero map $(E_0^\vee E)/\mathfrak m\to C(G,k)$. Hovey identifies these ind-étale $k$-algebras on geometric points. The two copies of $k$ record the Galois component, and the coefficients of the Honda automorphism record the remaining component of $g$.

Each reduction of a continuous function is locally constant. Compactness gives a finite cover by cosets on which it is constant. Intersecting the corresponding open normal subgroups gives a single $U$ at this precision. Compatible reductions recover a continuous function because $E_t$ is complete.

### Operations {.paragraph}

Dually, the degree-zero operations form the twisted completed group ring $E^0(E)\cong E_0[[G]]$. Its element $[g]$ pairs with a degree-zero cooperation by evaluation at $g$, and $[g]a=g(a)[g]$ for $a\in E_0$.

### Example. Height one

For $E_1\simeq\mathrm{KU}^\wedge_p$, the element $a\in G=\mathbb Z_p^\times$ acts by $\psi^a$. On the Bott class $\beta$ this gives $\psi^a(\beta)=a\beta$, so

$$
\Phi\left(\frac{1\otimes\beta}{\beta\otimes 1}\right)(a)=a .
$$

This is the function $w$ in the [$p$-adic completion of $\mathrm{KU}_0\mathrm{KU}$](#reference/ku-cooperations?at=ku-completed-cooperations). Its reduction modulo $p^r$ factors through $(\mathbb Z/p^r)^\times$, while the function itself has infinite image.

## Sources

- [Hovey · Operations and co-operations in Morava $E$-theory (2004)](https://emis.de/ft/51790#page=4) — pp. 201–204, §2, Theorems 4.9, 4.11, 5.5, and A.2.
- [Goerss, Henn, Mahowald, and Rezk · A resolution of the $K(2)$-local sphere at the prime 3 (2005)](https://arxiv.org/pdf/0706.2175#page=14) — Proposition 2.2 and (2.4).
- [Rognes · Galois extensions of structured ring spectra (preprint, 2005)](https://arxiv.org/pdf/math/0502183#page=32) — §5.5.1, the stabilizer action at height one.
