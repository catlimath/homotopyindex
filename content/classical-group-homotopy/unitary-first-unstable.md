---
kind: Homotopy groups
objects:
  - u-group
  - su-group
related:
  - classical-group-stabilization
  - v1-su3-two
aliases:
  - pi_2n U(n)
  - pi_{2n} U(n) = Z/n!
  - pi_2n SU(n)
  - Z/n! homotopy group
  - unstable homotopy groups of U(n)
  - unstable homotopy groups of SU(n)
  - pi_6 SU(3)
  - Kervaire nonstable homotopy groups
  - $\pi_{2n}$, $\pi_{2n+1}$ and $\pi_{2n+2}$ of $U(n)$ and $SU(n)$
  - First unstable homotopy groups $\pi_{2n}$, $\pi_{2n+1}$ and $\pi_{2n+2}$ of $U(n)$ and $SU(n)$
names:
  - first unstable homotopy groups of the unitary group
  - pi_2n SU(n)
  - pi_2n U(n)
  - name: π_{2n}SU(n)
    column: $\pi_{2n}U(n)$
  - name: π_{2n+1}SU(n)
    column: $\pi_{2n+1}U(n)$
  - name: π_{2n+2}SU(n)
    column: $\pi_{2n+2}U(n)$
  - Image of pi_(2n+1) U(n+1) in pi_(2n+1) of the sphere S^(2n+1)
  - Homotopy groups pi_6 through pi_8 of SU(3)
  - Projection of pi_(2n) U(n) to pi_(2n) S^(2n-1)
index:
  - Bott integrality theorem
  - stable range
title: The next two unstable degrees of $U(n)$ and $\mathrm{SU}(n)$
---

# The next two unstable degrees of $U(n)$ and $\mathrm{SU}(n)$

## Result

After [the cyclic group of order $n!$](#reference/classical-group-homotopy?at=classical-group-stabilization) in degree $2n$, the next two groups depend on the parity of $n$. For $n\ge1$ we have
$$
\begin{aligned}
\pi_{2n+1}U(n)&\cong
\begin{cases}
0 & n\text{ odd},\\
\mathbb Z/2 & n\text{ even},
\end{cases}\\[5pt]
\pi_{2n+2}U(n)&\cong
\begin{cases}
\mathbb Z/\bigl((n+1)!/2\bigr) & n\text{ odd},\\
\mathbb Z/12 & n=2,\\
\mathbb Z/2\oplus\mathbb Z/\bigl((n+1)!\bigr) & n\ge4\text{ even}.
\end{cases}
\end{aligned}
$$ {.primary}

The determinant fibration identifies these groups with those of $\mathrm{SU}(n)$.

## Table

The first three unstable groups in ranks one through six.

Data: [unitary-first-unstable.csv](unitary-first-unstable.csv)

## Details

### Projection to the sphere {.paragraph}

For $n\ge2$ the last column map induces
$$
\pi_{2n}U(n)\longrightarrow\pi_{2n}S^{2n-1}\cong\mathbb Z/2.
$$
This map is onto for even $n$ and zero for odd $n$.

## Sources

- [Kervaire · Some nonstable homotopy groups of Lie groups (1960)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kervnon.pdf) — table on p. 161 and Lemmas I.1, I.4 and I.6 on pp. 163–165.
