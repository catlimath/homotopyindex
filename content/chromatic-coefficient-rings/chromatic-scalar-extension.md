---
kind: Coefficients
objects: [johnson-wilson, en, bp]
related: [johnson-wilson-coefficients, bp-to-en]
names:
  - E(n) versus E_n
  - E(n) to Morava E-theory
  - E(n) to E_n
  - Morava E extension of scalars
  - Periodicity of completed Johnson–Wilson theory
---

# From Johnson–Wilson theory to Morava $E$-theory

## Result

Let $n\ge1$ and $I_n=(p,v_1,\ldots,v_{n-1})$ in $E(n)_*$, with $v_i$ the Hazewinkel generators. Write $\widehat{E(n)}=L_{K(n)}E(n)$, so that $\pi_*\widehat{E(n)}$ is the [degreewise $I_n$-adic completion](#reference/johnson-wilson-theory?at=johnson-wilson-coefficients) of $E(n)_*$.

The coefficients of $E_n$ are obtained by extending scalars to the Witt vectors $W(\mathbb F_{p^n})$ and adjoining a unit $u$ of degree $-2$.
$$(E_n)_*\cong
\frac{\bigl(\pi_*\widehat{E(n)}\otimes_{\mathbb Z_p}W(\mathbb F_{p^n})\bigr)[u^{\pm1}]}
{(u^{p^n-1}-v_n^{-1})}.$$ {.primary}

In [Hazewinkel coordinates](#reference/morava-e-theory?at=bp-to-en), the map is
$$\begin{aligned}
\pi_*\widehat{E(n)}&\longrightarrow (E_n)_*\\
\bigl(\mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}]\bigr)^\wedge_{I_n}
&\longrightarrow W(\mathbb F_{p^n})[[u_1,\ldots,u_{n-1}]][u^{\pm1}]\\
v_i&\longmapsto u_i u^{1-p^i}\quad(1\le i<n),\\
v_n&\longmapsto u^{1-p^n}.
\end{aligned}$$ {.computation}
The extension is finite free of rank $n(p^n-1)$. The least positive periods of $\widehat{E(n)}$ and $E_n$ are $2(p^n-1)$ and $2$, respectively.

## Details

### Explanation {.explanation}

After adjoining $u$, the elements $u_i=v_i u^{p^i-1}$ have degree zero and $I_n$ extends to $(p,u_1,\ldots,u_{n-1})$. The Witt vectors are free of rank $n$ over $\mathbb Z_p$, and $1,u,\ldots,u^{p^n-2}$ form a basis for the root extension. Both finite free extensions commute with degreewise completion. Reduction modulo $I_n$ sends homogeneous units to units of $\mathbb F_p[v_n^{\pm1}]$, so the degree of any homogeneous unit before extension is divisible by $2(p^n-1)$.

## Sources

- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.4.7 and proof of Proposition 5.4.9(a), pp. 29–30, for the completion, images, and rank. The presentation follows by the indicated change of variables.
- [Jeanneret–Wüthrich · Quadratic forms classify products on quotient ring spectra](https://arxiv.org/pdf/1004.0964) — §§8.1 and 8.5, with their degree-two unit written $u^{-1}$.
