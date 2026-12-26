---
title: 'H_*(BC_{p^r};\mathbb Z)'
display: '$H_*(BC_{p^r};\mathbb Z)$'
kind: Homology
objects: [bcp, e-bcp, hz]
aliases:
  - 'integral homology of BCp'
  - 'H_*(BC_p;Z)'
  - 'Integral Pontryagin algebra of BCp'
  - 'integral homology BCp multiplication'
  - 'integral Pontryagin product of cyclic group'
family: {space: bcp, theory: hz, variance: Homology, primes: all, degrees: all}
names:
  - 'H_*(BC_p;\mathbb Z)'
  - 'Integral homology $H_*(BC_p;\mathbb Z)$ and its Pontryagin product'
  - 'integral Pontryagin product on H_*(BC_{p^r})'
  - 'integral homology of BC_p'
  - 'integral homology of BC_{p^r}'
  - integral Pontryagin product on H_*(BC_p)
  - integral homology of the cyclic group of order p
index:
  - square-zero ideal
  - periodic resolution
---

# Integral homology $H_*(BC_{p^r};\mathbb Z)$ and its Pontryagin product

## Answer

The augmentation ideal is square-zero and has one copy of $\mathbb Z/p^r$ in each positive odd degree.

## Result

With the Pontryagin product induced by addition on $C_{p^r}$, integral homology is the square-zero extension
$$\begin{gathered}
H_*(BC_{p^r};\mathbb Z)\cong\mathbb Z\cdot1\oplus\bigoplus_{i\ge0}\mathbb Z/p^r\cdot e_{2i+1},\\
|e_{2i+1}|=2i+1,\qquad e_{2i+1}e_{2j+1}=0.
\end{gathered}$$ {.primary}

## Details

### Explanation {.explanation}

After tensoring the periodic resolution of $C_{p^r}$ with the trivial module $\mathbb Z$, each chain group in nonnegative degree is $\mathbb Z$. The differentials out of positive even degrees are multiplication by $p^r$, and those out of odd degrees vanish. Products of positive-degree classes vanish because they land in positive even degree.

The diagonal requires separate treatment because the integral Künneth sequence for $BC_{p^r}\times BC_{p^r}$ has $\operatorname{Tor}$ terms.

## Sources

- [Weibel · Group Homology and Cohomology](https://math.mit.edu/~hrm/palestine/weibel/06-group_homology_and_cohomology.pdf) — §6.2, Calculation 6.2.1, Theorem 6.2.2 and Example 6.2.3, pp. 167–168: the periodic resolution and integral homology of a cyclic group; Proposition 6.1.13, p. 165: the integral Künneth sequence.
