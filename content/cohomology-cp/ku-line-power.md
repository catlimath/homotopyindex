---
title: 'Complex $K$-theory of $\mathbb{CP}^\infty$ and $\mathbb{CP}^n$'
crossReferenceTitle: 'Adams operations and exterior powers in $\mathrm{KU}^0(\mathbb{CP}^\infty)$ and $\mathrm{KU}^0(\mathbb{CP}^n)$'
kind: Cohomology
objects: [ku-periodic, cp]
related: [ku-adams-bundles, cp-general-cohomology, cp-tensor-power-homology]
alsoIn: [operations]
names:
  - Adams operations on CP infinity
  - Adams operations on CP^n
  - Adams operations on complex projective space
  - Adams operations on KU^0(CP^infty)
  - Adams operations and exterior powers in $\mathrm{KU}^0(\mathbb{CP}^m)$
  - KU^0(CP^infty)
  - KU^0(CP^n)
  - Adams operations in K theory of complex projective space
  - KU cohomology of CP^m
  - lambda operations on the tautological line minus one
index:
  - term: Adams operations
    principal: true
  - term: lambda operations
    principal: true
  - virtual line bundle
---

# Complex $K$-theory

## Result

Let $x=[L]-1$ for the tautological line bundle $L$ on $\mathbb{CP}^\infty$ or its restriction to $\mathbb{CP}^n$. For the Bott unit $u\in\pi_2\mathrm{KU}$ our orientation is $c_1^{\mathrm{KU}}(L)=u^{-1}x$. For $n\ge 0$,
$$\begin{aligned}
\mathrm{KU}^0(\mathbb{CP}^\infty)&=\mathbb Z[[x]],\\
\mathrm{KU}^0(\mathbb{CP}^n)&=\mathbb Z[x]/(x^{n+1}).
\end{aligned}$$ {.primary}
In both rings the Adams operations and exterior powers satisfy, for $k,j\ge 1$,
$$\psi^k(x)=(1+x)^k-1,\qquad \lambda^j(x)=(-1)^{j-1}x.$$ {.computation}

## Details

### Explanation {.explanation}

The formulas for the operations follow from
$$\psi^k([L])=[L]^k,\qquad
\lambda_t([L]-1)=\frac{1+[L]t}{1+t}=1+x\frac{t}{1+t}.$$

## Sources

- [Chan · Topological K-Theory of Complex Projective Spaces (preprint, 2013)](https://arxiv.org/pdf/1303.3959v1) — Theorem 1.1 for the finite rings and the vanishing in odd degrees.
- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, Proposition 8.1, applied to the finite skeleta.
- [Adams operations and K-theory of projective spaces](https://sites.math.duke.edu/~kgw/8803_Stable/L16_Adams_operations.pdf) — Lecture 16, Theorem 1.1(2) and Theorem 2.1 for Adams operations and the ring; the exterior-power formula uses the defining exterior-power series.
