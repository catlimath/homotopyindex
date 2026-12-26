---
kind: Group actions
objects:
  - morava-stabilizer
  - en
aliases:
  - Teichmuller action on Lubin-Tate ring
  - action of roots of unity on E_n coefficients
  - F_{p^n}^x action on u_i
  - omega_*(u) = omega u
  - action of W(F_{p^2})^x on u_1
  - Teichmüller units acting on $(E_n)_*$
  - 'Teichmüller roots of unity in $\mathbb S_n$ acting on $(E_n)_*$: weights on $u_i$ and $u$'
  - Central units acting on $(E_n)_*$
  - 'Central $p$-adic units $\mathbb Z_p^\times\subset\mathbb S_n$ acting on $(E_n)_*$: the character $a^{-t}$ on degree $2t$'
  - center of Morava stabilizer group acting on E-theory
  - central units action on E_n
  - Z_p^x action on pi_* E_n
  - a_*(u) = a u
  - Frobenius acting on $(E_n)_*$
  - 'Frobenius in the extended stabilizer group $\mathbb G_n$ acting on $(E_n)_*$: semilinear on Witt coefficients'
  - Galois action on E_n coefficients
  - Frobenius action on Lubin-Tate ring
  - extended Morava stabilizer group Galois action
  - psi = omega phi action
  - group cohomology of a Galois subgroup acting on Morava E-theory
  - cyclic Galois descent for Morava E-theory
related: [morava-e-coefficients, bp-to-en, honda-stabilizer-units]
names:
  - Teichmüller action on Morava E-theory
  - roots of unity on the Lubin–Tate parameters
  - leading terms of the Witt unit action on height two Lubin–Tate parameters
  - central character of the Morava stabilizer on E_n
  - central p-adic units on Morava E-theory
  - Galois action on Morava E-theory
  - Witt Frobenius on E_n coefficients
  - group cohomology of cyclic Galois subgroups with Honda E_n coefficients
index:
  - term: Teichmüller character
    principal: true
  - invariant ring
  - Lubin–Tate deformation
  - cyclic group cohomology
  - term: homothety
    principal: true
  - Morava stabilizer group
  - term: Witt Frobenius
    principal: true
  - Galois cohomology
title: Frobenius, Teichmüller units, and central units
---

# Frobenius, Teichmüller units, and central units

## Result

For $E=E_n$ in [Araki coordinates](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle), write $k=\mathbb F_{p^n}$ and $|u|=-2$. The left actions of arithmetic Frobenius $\sigma$, a Teichmüller unit $\omega\in W(k)^\times$, and a central unit $z\in\mathbb Z_p^\times$ are given, for $c\in W(k)$ and $1\le i<n$, by
$$
\begin{aligned}
\sigma_*(c)&=\sigma(c),& \sigma_*(u_i)&=u_i,& \sigma_*(u)&=u,\\
\omega_*(c)&=c,& \omega_*(u_i)&=\omega^{p^i-1}u_i,&\omega_*(u)&=\omega u,\\
z_*(c)&=c,& z_*(u_i)&=u_i,& z_*(u)&=zu .
\end{aligned}
$$ {.primary}

Here $\sigma([a])=[a^p]$ on Teichmüller lifts, and $z$ denotes the automorphism $[z]_{\Gamma_n}$ of the Honda law.

## Details

### Explanation {.explanation}

Since $F$ is defined over $\mathbb Z_p[[u_1,\ldots,u_{n-1}]]$, Frobenius acts on the Witt coefficients with the identity change of coordinate. A central unit $z$ also fixes all the parameters, since $[z]_F$ is already a lift of $[z]_{\Gamma_n}$ to an automorphism of $F$. Its derivative at zero is $z$.

For a Teichmüller unit $\omega$ the change of coordinate $x\mapsto\omega x$ is an isomorphism from $\omega^{-1}(\omega x+_F\omega y)$ to $F$. The $p$-series of the source is $\omega^{-1}[p]_F(\omega x)$, so the new parameters are $\omega^{p^i-1}u_i$ and the coefficient of $x^{p^n}$ in the formal sum is still $1$, since $\omega^{p^n-1}=1$.

### Invariant monomials {.paragraph}

A monomial $u_1^{e_1}\cdots u_{n-1}^{e_{n-1}}u^{-d}$ is fixed by every Teichmüller unit exactly when
$$
\sum_{i=1}^{n-1}e_i(p^i-1)\equiv d\pmod{p^n-1}.
$$

### Sparseness {.paragraph}

The Teichmüller lifts of $\mathbb F_p^\times$ are central and act on all of $E_{2d}$ by $z\mapsto z^{-d}$. Consequently
$$
H^s_{\mathrm{cts}}(\mathbb G_n,E_t)=0
\qquad\text{unless } 2(p-1)\mid t .
$$

### Explanation {.explanation}

Since the subgroup has order $p-1$, we can take its invariants by averaging. Thus to compute the cohomology of $\mathbb G_n$ we may take these invariants first and then compute the cohomology of the quotient. The invariants in $E_{2d}$ vanish unless $p-1\mid d$, and the odd coefficient groups are already zero.

### Example. Height one and Adams operations

At height one $E\simeq\mathrm{KU}_p^\wedge$. With our convention for the left action, $z$ sends the Bott class $\beta=u^{-1}\in\pi_2 E$ to $z^{-1}\beta$, so it corresponds to the Adams operation $\psi^{z^{-1}}$.

### Example. Height two at $p=3$

Since a primitive eighth root $\omega$ multiplies $u_1$ by $\omega^2$, it fixes $u_1^a u^{-d}$ precisely when $2a\equiv d\pmod8$. For example, it fixes both $u_1u^{-2}$ and $u^{-8}$.

## Sources

- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004) — §3.2.2, cases (a)–(c), and §4.1, (4.1) and the following paragraph
- [Lader · Une résolution projective pour le second groupe de Morava pour $p\ge 5$ et applications (2013)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Lader.pdf) — Proposition 1.4 and its proof
- [Goerss–Hopkins · Comparing dualities in the $K(n)$-local category (2020)](https://arxiv.org/pdf/2011.02011) — Remark 1.8(1)
