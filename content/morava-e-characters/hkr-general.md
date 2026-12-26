---
kind: Cohomology
objects: [en]
related: [hkr-finite-abelian, hkr-induction, transchromatic-symmetric]
names:
  - HKR scalar extension
  - E_n^0(BG) after scalar extension
  - name: Characters after inverting p
    heading: Characters after inverting $p$
  - name: GL_n(Z_p) equivariance of HKR characters after inverting p
    heading: Characters after inverting $p$
  - Hopkins Kuhn Ravenel character theorem
  - HKR character ring
  - Generalized characters of finite groups
index:
  - generalized characters
  - commuting elements
---

# The Hopkins–Kuhn–Ravenel character map

## Result

Let $G$ be a finite group and $E=E_n$ Morava $E$-theory at $p$. A commuting $n$-tuple $(g_1,\ldots,g_n)$ of elements of $p$-power order determines a continuous homomorphism
$$\alpha\colon\mathbb Z_p^n\longrightarrow G,\qquad e_i\longmapsto g_i.$$

Choose $r$ such that each $g_i^{p^r}=1$, and write $\alpha_r\colon(\mathbb Z/p^r)^n\to G$ for the induced homomorphism.

The **HKR character** of $x\in E^0(BG)$ is the class function $\chi_G(x)$ on these tuples whose value at $\alpha$ is given by the composite
$$\begin{matrix}
E^0(BG)&\!\!\!\xrightarrow{(B\alpha_r)^*}\!\!\!&E^0(B(\mathbb Z/p^r)^n)&\!\!\!\longrightarrow\!\!\!&L(E_0)\\
x&\!\!\!\longmapsto\!\!\!&(B\alpha_r)^*x&\!\!\!\longmapsto\!\!\!&\chi_G(x)(\alpha).
\end{matrix}$$

## Details

### The character ring

The restrictions for different $r$ are compared in the character ring
$$L(E_0)=\left(\varinjlim_r E^0(B(\mathbb Z/p^r)^n)\right)
[e(\lambda)^{-1}\mid\lambda\ne1].$$
The transition maps are pullbacks along reduction modulo $p^r$, so the character value is independent of $r$.

Fix a degree-zero coordinate $z\in E^0(\mathbb{CP}^\infty)$. For a continuous homomorphism $\lambda\colon\mathbb Z_p^n\to S^1$ factoring through $\lambda_r\colon(\mathbb Z/p^r)^n\to S^1$, the class $e(\lambda)$ is represented by
$$(B\lambda_r)^*z\in E^0(B(\mathbb Z/p^r)^n).$$
For $G=C_p\subset S^1$, the character of $z|_{BC_p}$ takes the values $e(\lambda)$ with $\lambda^p=1$. Inverting the nonzero ones makes the differences between distinct values invertible, allowing us to [recover a class from its character by interpolation](#reference/morava-e-characters?at=hkr-cyclic).

### The HKR character theorem

After extending scalars to $L(E_0)$, every $L(E_0)$-valued class function on these tuples is the character of a unique cohomology class. Sums and products are computed pointwise. More precisely, the character map induces an isomorphism of $L(E_0)$-algebras
$$\begin{aligned}
L(E_0)\otimes_{E_0}E^0(BG)&\xrightarrow{\sim}\prod_{[\alpha]} L(E_0)\\
c\otimes x&\longmapsto \bigl(c\,\chi_G(x)(\alpha)\bigr)_{[\alpha]},
\end{aligned}$$ {.primary}
where $[\alpha]$ runs over conjugacy classes of continuous homomorphisms $\mathbb Z_p^n\to G$.

### Characters after inverting $p$

Over $E_0[1/p]$ the values on tuples related by a change of basis are constrained. In fact $L(E_0)$ is faithfully flat over $E_0[1/p]$, and
$$E^0(BG)[1/p]\cong\left(\prod_{[\alpha]}L(E_0)\right)^{\mathrm{GL}_n(\mathbb Z_p)}.$$ {.computation}
Explicitly, the functions in the image are those satisfying
$$f(\alpha\circ\phi)=(B\phi)^*f(\alpha)\qquad(\phi\in\mathrm{GL}_n(\mathbb Z_p)),$$
where $(B\phi)^*$ is pullback along the reductions of $\phi$ modulo $p^r$.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §1.3 and Theorem C, pp. 556–558, for the localization, evaluation, scalar extension, and invariants.
