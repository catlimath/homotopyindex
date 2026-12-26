---
kind: Power operations
objects:
  - mp
  - mu
  - cp
  - bcp
aliases:
  - MP_0 power operations
  - power operations on MP^0
  - MP power operations
  - MUP power operations
  - total C2 power on periodic complex bordism
  - MP · Total C2 power operation on the Thom-model coordinate
  - The total $C_2$ power operation on the coordinate of $\mathrm{MP}$
  - The total $C_2$ power operation on periodic complex bordism
  - Thom and Snaith $E_\infty$-ring models of $\mathrm{MP}$
  - Thom and Snaith E_infty-ring models of MP
  - Thom versus Snaith E-infinity structures on periodic complex bordism
  - Thom versus Snaith $E_\infty$-structures on periodic complex bordism
  - Multiplications on periodic complex bordism
  - MUP
  - MP multiplications
  - periodic complex cobordism
  - MP · Thom versus Snaith multiplication
  - MUP multiplicative structures
  - MP E_infty
  - Snaith vs Thom
  - Hahn Yuan MP
  - exotic multiplications on periodic complex bordism
  - Cyclic power operations on $\mathrm{MP}_0$
  - Cyclic power operations on MP₀
related:
  - mu-cyclic-power
  - mu-cyclic-power-thom-classes
names:
  - cyclic power operations on periodic complex bordism
  - power operation on MP_0
  - total C2 power of the orientation coordinate in MP
index:
  - term: total power operation
    principal: true
  - Thom spectrum
  - divided p-series
  - transfer homomorphism
title: Periodic complex bordism
---

# Periodic complex bordism

## Result

Give $\mathrm{MUP}$ its Thom $E_\infty$ structure, with canonical periodicity unit $u\in\pi_2\mathrm{MUP}$. For $q\in\mathbb Z$ and $f\in\mathrm{MU}^{2q}(X)$,
$$
P_{C_n}^{\mathrm{MUP}}(u^q f)=u^{nq}P_{C_n}^{\mathrm{MU}}(f)
\in\mathrm{MUP}^0(BC_n\times X).
$$ {.primary}

In particular, for $a\in\mathrm{MU}_{2d}$ we have
$$
P_{C_n}^{\mathrm{MUP}}(u^{-d}a)=u^{-nd}P_{C_n}^{\mathrm{MU}}(a).
$$

## Details

### Explanation {.explanation}

The class $u^q f$ factors through the summand $\Sigma^{2q}\mathrm{MU}$ of virtual rank $q$. Direct sum takes its $n$th extended power to the summand of rank $nq$ by the even-degree power operation on $\mathrm{MU}$. The inclusion of this summand contributes $u^{nq}$.

### Example. The degree-zero coordinate

For the [universal coordinate](#reference/mu-power-operations?at=mu-cyclic-power) $x$,
$$
P_{C_2}^{\mathrm{MUP}}(ux)=u^2x(x+_{\mathrm{MU}}z).
$$

## Sources

- [Hahn and Yuan · Exotic multiplications on periodic complex bordism (2020)](https://arxiv.org/pdf/1905.00072#page=6) — Definition 2.1, Proposition 2.8, and Remark 2.9. The general formula follows from their proof for the square by taking the direct sum of $n$ virtual bundles of rank $q$.
- [Johnson and Noel · For complex orientations preserving power operations, $p$-typicality is atypical (2010)](https://www.nullplug.org/publications/H-infty-BP.pdf#page=7) — §§3.1–3.2, especially (3.12) and Figure 3.1, for the even-degree operation.
