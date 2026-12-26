---
kind: Homology
objects: [bsu, ku-periodic]
aliases:
  - '$\mathrm{KU}_0(BSU(n))$ and $\mathrm{KU}_0(BSp(n))$ · Exterior-power coordinates'
  - 'KU_0(BSU(n))'
  - 'KU homology of BSU(n) BSp(n)'
  - 'dual reduced exterior powers'
related:
  - ku-bsu-bsp-exterior-powers
  - bsp-characteristic-pairing
  - ku-unitary-finite-duals
  - ku-special-unitary-pushforward
names:
  - Basis dual to exterior power monomials in KU-homology of BSU(n)
  - KU-homology of BSU(n)
index:
  - continuous dual
  - exterior powers
  - determinant line bundle
---

# The basis of $\mathrm{KU}_0(BSU(n))$

## Result

Let $\bar t_i=[\Lambda^i V]-\binom ni$ for the universal $n$-plane $V$ on $BSU(n)$. Write $[\bar t^I]$ for coefficient extraction in the [completed representation ring](#reference/cohomology-bsu?at=ku-bsu-bsp-exterior-powers). Then
$$\mathrm{KU}_0(BSU(n))=\mathbb Z\{[\bar t^I]\mid I\in\mathbb N^{n-1}\},\qquad \mathrm{KU}_1(BSU(n))=0.$$ {.primary}

## Details

### Explanation {.explanation}

The [Chern monomial basis](#reference/homology-bsu?at=bsu-finite-rank-homology) identifies degree-zero homology with the continuous dual of $\mathrm{KU}^0(BSU(n))$. Changing to reduced exterior powers preserves the augmentation topology, so every functional is a finite sum of coefficient functionals in the $\bar t_i$.

## Sources

- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — Theorem 2.1 and Proposition 4.2 for the skeletal and augmentation topologies; Proposition 6.1(ii) for exterior powers before restriction.
- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4 before Proposition 4.1 and Propositions 4.1–4.2: determinant restriction and the quaternionic line basis. The displayed basis follows by duality.
