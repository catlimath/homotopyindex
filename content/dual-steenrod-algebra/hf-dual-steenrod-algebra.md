---
title: 'The dual Steenrod algebra: Milnor generators and coproduct'
kind: Cooperations
browse: operations
objects: [hf]
aliases:
  - 'dual Steenrod algebra'
  - 'Milnor monomials in the dual Steenrod algebra'
  - 'dual Steenrod coproduct'
  - 'Steenrod coproduct'
  - 'HFp cooperations'
  - 'HF_p smash HF_p'
  - 'Milnor conjugation'
  - 'Steenrod antipode'
related: [steenrod-algebra-milnor, steenrod-finite-subalgebras, bp-truncated-mod-p]
names:
  - H_*(F_p; F_p)
  - F_p tensor F_p
  - name: A(m)_*
    heading: Finite quotients
  - name: E(m)_*
    heading: Finite quotients
  - name: antipode dual Steenrod algebra
    heading: Coproduct in conjugate generators
  - name: duals of finite Steenrod subalgebras
    heading: Finite quotients
  - H_*(HF_p; F_p)
  - Milnor coproduct formula in the dual Steenrod algebra
  - conjugate Milnor generators
  - name: Dual Steenrod coproduct on zeta_n and conjugate tau_n
    heading: Coproduct in conjugate generators
  - name: Antipode on xi2 and tau1 in the dual Steenrod algebra
    heading: Examples. Low-degree changes of generators
index:
  - Milnor basis
  - term: conjugate Milnor generators
    principal: true
  - term: coproduct
    principal: true
  - antipode
---

# Milnor generators and coproduct

## Result

Let $\mathcal A_*=\pi_*(\mathbb F_p\otimes_{\mathbb S}\mathbb F_p)$ be the graded dual of the [Steenrod algebra](#reference/steenrod-algebra). We normalize the Milnor generators by $\langle\mathrm{Sq}^1,\xi_1\rangle=1$ at $p=2$ and $\langle P^1,\xi_1\rangle=\langle\beta,\tau_0\rangle=1$ at odd primes. Then
$$\mathcal A_*\cong\begin{cases}
\mathbb F_2[\xi_1,\xi_2,\ldots],\qquad |\xi_i|=2^i-1&p=2,\\
\mathbb F_p[\xi_1,\xi_2,\ldots]\otimes\Lambda(\tau_0,\tau_1,\ldots),\qquad |\xi_i|=2(p^i-1),\quad|\tau_i|=2p^i-1&p\text{ odd}.
\end{cases}$$ {.primary}

With $\xi_0=1$, the coproduct $\Delta\colon\mathcal A_*\to\mathcal A_*\otimes_{\mathbb F_p}\mathcal A_*$ is given by
$$\begin{aligned}
\Delta(\xi_n)&=\sum_{i+j=n}\xi_i^{p^j}\otimes\xi_j,\\
\Delta(\tau_n)&=\tau_n\otimes1+\sum_{i+j=n}\xi_i^{p^j}\otimes\tau_j &&(p\text{ odd}).
\end{aligned}$$ {.computation}
The counit kills all positive-degree generators.

## Details

### Coproduct in conjugate generators

Let $\chi$ be the antipode of $\mathcal A_*$. Write $\zeta_i=\chi(\xi_i)$ and, for odd $p$, $\bar\tau_i=\chi(\tau_i)$, with $\xi_0=\zeta_0=1$. Then
$$\begin{aligned}
\Delta(\zeta_n)&=\sum_{i+j=n}\zeta_i\otimes\zeta_j^{p^i},\\
\Delta(\bar\tau_n)&=1\otimes\bar\tau_n+\sum_{i+j=n}\bar\tau_i\otimes\zeta_j^{p^i} &&(p\text{ odd}).
\end{aligned}$$ {.computation}
The antipode identity gives the change of generators
$$\begin{aligned}
\zeta_n&=-\xi_n-\sum_{j=1}^{n-1}\xi_{n-j}^{p^j}\zeta_j &&(n\ge1),\\
\bar\tau_n&=-\tau_n-\sum_{j=0}^{n-1}\xi_{n-j}^{p^j}\bar\tau_j &&(n\ge0,\ p\text{ odd}).
\end{aligned}$$ {.computation}

### Examples. Low-degree changes of generators

$$\begin{aligned}
\zeta_1&=-\xi_1,&\zeta_2&=-\xi_2+\xi_1^{p+1},\\
\bar\tau_0&=-\tau_0,&\bar\tau_1&=-\tau_1+\xi_1\tau_0 &&(p\text{ odd}).
\end{aligned}$$

### Finite quotients

For $m\ge0$, the graded duals of the [finite subalgebras](#reference/steenrod-algebra?at=steenrod-finite-subalgebras) are Hopf algebra quotients of $\mathcal A_*$.
$$\mathcal A_*\twoheadrightarrow\mathcal A(m)_*\cong\begin{cases}
\mathbb F_2[\xi_1,\ldots,\xi_{m+1}]/(\xi_i^{2^{m+2-i}}\mid 1\le i\le m+1)&p=2,\\
\mathbb F_p[\xi_1,\ldots,\xi_m]/(\xi_i^{p^{m+1-i}}\mid 1\le i\le m)\otimes\Lambda(\tau_0,\ldots,\tau_m)&p\text{ odd},
\end{cases}$$ {.computation}
$$\mathcal A_*\twoheadrightarrow E(m)_*\cong\begin{cases}
\mathbb F_2[\xi_1,\ldots,\xi_{m+1}]/(\xi_1^2,\ldots,\xi_{m+1}^2)&p=2,\\
\Lambda(\tau_0,\ldots,\tau_m)&p\text{ odd}.
\end{cases}$$ {.computation}
For $B=\mathcal A(m)$ or $E(m)$, let $\pi\colon\mathcal A_*\to B_*$ be dual to $B\hookrightarrow\mathcal A^*$. Then $\pi$ sends each displayed generator to its residue class and every omitted generator to zero. With the right coaction $(1\otimes\pi)\Delta$,
$$\bigl(\mathcal A^*\otimes_B\mathbb F_p\bigr)^\vee
\cong\mathcal A_*\mathbin{\square}_{B_*}\mathbb F_p
=\{x\in\mathcal A_*\mid(1\otimes\pi)\Delta(x)=x\otimes1\},$$ {.computation}
where $(-)^\vee$ denotes the graded dual. For $B=E(m)$ this gives the [mod-$p$ homology of $\mathrm{BP}\langle m\rangle$](#reference/steenrod-comodule-homology?at=bp-truncated-mod-p).

## Sources

- [Milnor · The Steenrod Algebra and Its Dual](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — Theorems 2–3, §7 and Lemma 10, and Appendices 1–2, pp. 159–171. The appendix for p = 2 uses ζ for the unconjugated generators here called ξ.
- [Culver · The BP⟨2⟩-cooperations algebra at odd primes](https://arxiv.org/html/1809.06898) — Equations (2.1)–(2.6), Definition 2.8, and Theorem 2.10 for the finite exterior quotient, its cotensor product, and coproducts and conjugation in the conventions used here.
- [Culver · On BP⟨2⟩-cooperations](https://arxiv.org/html/1708.03001) — §2.1, (2.4)–(2.5), and Theorem 2.6 for the finite exterior quotient, its cotensor product, and the prime-2 coproduct and the ξ and ζ conventions.
- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel3rd.pdf) — §3.4, p. 89, paragraph between (3.4.8) and Lemma 3.4.9: the algebra generators and the truncated polynomial exponents in the graded dual at both primes. Dualizing the monomial basis gives the bounds above.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, §12, opening example, pp. 325–326, for the spectrum interpretation and graded duality.
