---
title: 'Chromatic type of geometric fixed points of finite $C_p$-spectra: bounds and sharp examples'
group: 'Characters, transfers and change of height'
keywords: blue shift blueshift Balmer spectrum equivariant stable homotopy type cyclic group geometric fixed points
objects: [kn, sphere]
legacy: proposal
names:
  - chromatic blueshift for cyclic group geometric fixed points
  - chromatic type of C_p geometric fixed points
  - name: Chromatic type of the transfer cofiber
    heading: Example. The transfer cofiber
index:
  - transfer cofiber
  - term: chromatic Smith theorem
    principal: true
  - chromatic blueshift
  - transfer homomorphism
---

# Chromatic type of finite $C_p$-spectra

## Result

Taking geometric fixed points of a finite $p$-local genuine $C_p$-spectrum can lower chromatic type by at most one. It can raise type arbitrarily.

For a finite $p$-local spectrum $Y$, let $\operatorname{type}(Y)$ be the least $n\ge0$ such that $K(n)_*Y\ne0$, with $K(0)=\mathbb Q$ and $\operatorname{type}(0)=\infty$. Write $i^*X$ for the underlying spectrum of $X$.

As $X$ ranges over finite $p$-local genuine $C_p$-spectra, the pairs
$$(a,b)=\bigl(\operatorname{type}(i^*X),\operatorname{type}(\Phi^{C_p}X)\bigr)$$
are precisely those in $(\mathbb Z_{\ge0}\cup\{\infty\})^2$ satisfying
$$a\le b+1.$$ {.primary}

## Details

### Example. The transfer cofiber

Working $p$-locally, let $T$ be the cofiber of the composite
$$\mathbb S\xrightarrow{\mathrm{tr}}\Sigma^\infty_{C_p,+}C_p
\xrightarrow{\mathrm{collapse}}\mathbb S.$$
The underlying map has degree $p$, while on geometric fixed points it factors through zero. Hence
$$i^*T\simeq\mathbb S/p,\qquad
\Phi^{C_p}T\simeq\mathbb S\oplus\Sigma\mathbb S.$$
The pair $(a,b)=(1,0)$ realizes equality in the bound.

## Sources

- [Barthel–Hausmann–Naumann–Nikolaus–Noel–Stapleton · The Balmer spectrum of the equivariant homotopy category of a finite abelian group (2019)](https://arxiv.org/pdf/1709.04828v3#page=3) — Theorem 1.3 for the possible type functions, and Remark 4.5 for the transfer cofiber.
