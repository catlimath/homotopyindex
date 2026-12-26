---
kind: Coefficients
crossReferenceTitle: '$K(m)$-localization of Morava $E$-theory'
objects: [en, kn]
related: [chromatic-scalar-extension, bp-to-en, morava-e-coefficients, telescopic-localization]
names:
  - $K(m)$-localization of $E_n$ below, at, and above height $n$
  - K(m) E_n
  - K(m) localization of E_n
  - K(m) localization of Morava E theory
  - L_K(m) E_n
  - K(m)_* E_n vanishing
  - K(t) localization of Morava E theory
  - L_K(t) E_n
  - K(t)_* E_n vanishing
---

# Example. Morava $E$-theory

## Result

Let $E=E_n$ be the Morava $E$-theory of the height $n$ Honda formal group over $k=\mathbb F_{p^n}$. Then the $\mathrm{MU}_{(p)}$-module structure on $E_n$ is given by the [$p$-typical orientation](#reference/morava-e-theory?at=bp-to-en)
$$\begin{aligned}
\mathrm{BP}_*&\longrightarrow E_*\\
\mathbb Z_{(p)}[v_1,v_2,\ldots]&\longrightarrow W(k)[[u_1,\ldots,u_{n-1}]][u^{\pm1}]\\
v_i&\longmapsto
\begin{cases}
u_i u^{1-p^i}&1\le i<n,\\
u^{1-p^n}&i=n,\\
0&i>n,
\end{cases}
\end{aligned}$$
where $|u|=-2$ and $|u_i|=0$. Hence
$$\pi_*L_{K(m)}E\cong
\begin{cases}
E_*[1/p]&m=0,\\
\bigl(E_*[u_m^{-1}]\bigr)^\wedge_{(p,u_1,\ldots,u_{m-1})}&0<m<n,\\
E_*&m=n,\\
0&m>n.
\end{cases}$$

Let $\mathbb G$ be the formal group of $L_{K(m)}E_n$ and $x$ the coordinate induced from $E_n$. For $1\le m<n$, $\mathbb G$ has height $m$ modulo $(p,u_1,\ldots,u_{m-1})$, since
$$[p]_{\mathbb G}(x)\equiv u_m x^{p^m}+\cdots\pmod{(p,u_1,\ldots,u_{m-1})}$$
and $u_m$ is invertible in $\pi_0L_{K(m)}E_n$.

## Sources

- [Stapleton · Transchromatic generalized character maps (preprint, 2011)](https://arxiv.org/pdf/1110.3346) — §2.1, pp. 5–7, for the coefficients, the leading term of the p-series, and Proposition 2.3 on height.
- [Barthel–Stapleton · Centralizers in good groups are good (preprint, 2014)](https://arxiv.org/pdf/1406.3272) — Corollary 3.10.

- [Jeanneret–Wüthrich · Quadratic forms classify products on quotient ring spectra](https://arxiv.org/pdf/1004.0964) — §§8.1 and 8.5, using the inverse periodicity unit here.
