---
title: E_*(BSp)
kind: Homology
browse: homology
objects:
  - bsp
  - e-bsp
  - hp
aliases:
  - E_*(BSp)
  - E_*BSp
  - homology of BSp
  - BSp homology ring
  - BSp Pontryagin ring
  - homology of BSp(n)
  - $E_*(BSp)$
related:
  - bsp-general-cohomology
  - hp-general-homology
  - bsp-bu-homology
family:
  space: bsp
  theory: general
  variance: Homology
  degrees: all
  primes: all
names:
  - E-homology ring of BSp
  - E_*(BSp)
  - Whitney sum on symplectic bundle homology
  - Image of BSp(n) in stable BSp homology for a complex orientation
index:
  - term: Whitney sum
    principal: true
  - coproduct
  - monomial symmetric functions
  - Kronecker pairing
---

# $E_*(B\mathrm{Sp})$ and $E_*(B\mathrm{Sp}(n))$

## Result

Let $E$ be a complex-oriented homotopy commutative ring spectrum, with $E_*=\pi_*E$. For the tautological quaternionic line $\mathcal H$ on $\mathbb{HP}^\infty=B\mathrm{Sp}(1)$, regarded as a complex two-plane, put $q_E=-c_2^E(\mathcal H)$. Let $\gamma_i$ be the class dual to $q_E^i$ and $a_i$ its image under stabilization, so $a_0=1$. With multiplication given by Whitney sum, we have

$$
\begin{aligned}
E_*(B\mathrm{Sp})&=E_*[a_1,a_2,\ldots],\qquad |a_i|=4i,\\
E_*(B\mathrm{Sp}(n))&\cong E_*\{a_\lambda\mid\ell(\lambda)\le n\}.
\end{aligned}
$$ {.primary}

Here $a_\lambda=a_{\lambda_1}\cdots a_{\lambda_r}$ for a partition $\lambda$ of length $r$, with $a_\varnothing=1$. Under stabilization the homology in rank $n$ is the subcoalgebra spanned by monomials with at most $n$ factors. Block sum from ranks $m$ and $n$ to rank $m+n$ sends $a_\lambda\otimes a_\mu$ to $a_\lambda a_\mu$.

With $E_*(X)=\pi_*(E\otimes\Sigma^\infty_+X)$, every class is a finite linear combination of basis elements, even for periodic $E$.

## Details

### Diagonal {.paragraph}

In each positive rank the diagonal gives

$$
\Delta a_i=\sum_{j+k=i}a_j\otimes a_k.
$$

To compute $\Delta a_\lambda$ in rank $n$ we can multiply the $\Delta a_{\lambda_i}$ in the stable ring.

For ordinary homology with coefficients in any commutative ring $A$, the same formulas give the polynomial $A$-algebra and its finite-rank subcoalgebras, with $q_E=-c_2(\mathcal H)$.

The ring, basis, and diagonal require only a quaternionic orientation, a class $q_E\in\widetilde E^4(\mathbb{HP}^\infty)$ restricting to the suspended unit on $\mathbb{HP}^1$.

### Explanation {.explanation}

To see why products of the line classes span in rank $n$, consider the sum map $(\mathbb{HP}^\infty)^n\to B\mathrm{Sp}(n)$. By choosing one line at a time we can factor it into projections of quaternionic projective bundles. For such a projection $\pi$ with fiber $\mathbb{HP}^{m-1}$, write $v$ for the class of the tautological line. Then the map

$$
z\longmapsto\bigl(\pi_*(v^j\frown z)\bigr)_{0\le j<m}
$$

is an isomorphism onto the direct sum of the corresponding shifts of the homology of the base. Over a point it gives the coordinates in the basis dual to $1,v,\ldots,v^{m-1}$, since these powers form a basis in cohomology and the fiber is finite. The same argument applies over each cell relative to its boundary, so the isomorphism follows by cellular induction and passage to the colimit. In particular $\pi_*$, the component with $j=0$, is surjective.

Applying the same argument to products of finite projective spaces and passing to the colimit, we obtain a basis of $E_*((\mathbb{HP}^\infty)^n)$ consisting of external products of the $\gamma_i$. Their images under block sum therefore span $E_*(B\mathrm{Sp}(n))$. Permuting the factors does not change the image, and the resulting classes indexed by partitions are independent since the [monomial symmetric functions](#reference/homology-bsp?at=bsp-characteristic-pairing) in the line classes are dual to them.

Stabilization appends a zero index, so in the colimit we obtain all monomials with no relations. The formula for the diagonal on a line is dual to $q_E^j q_E^k=q_E^{j+k}$ and extends to products because the diagonal commutes with block sum.

### Example. Degree twelve over $\mathbb Z$

The partitions of $3$ give the following bases for integral homology in degree twelve as the rank increases.

$$
\begin{aligned}
B\mathrm{Sp}(1)&:\quad a_3,\\
B\mathrm{Sp}(2)&:\quad a_3,\ a_2 a_1,\\
B\mathrm{Sp}(n),\ n\ge 3&:\quad a_3,\ a_2 a_1,\ a_1^3 .
\end{aligned}
$$

## Sources

- [Laures · Characteristic numbers from 2-cocycles on formal groups (2002)](https://www.ruhr-uni-bochum.de/imperia/md/content/mathematik/lehrstuhlxiii/2str.pdf#page=8) — §4, Propositions 4.1–4.2, p. 8 of this version, for the complex-oriented stable ring. Here $a_i=(-1)^i z_i$.
- [Connell · Characteristic classes (1970)](https://projecteuclid.org/journals/illinois-journal-of-mathematics/volume-14/issue-3/Characteristic-classes/10.1215/ijm/1256053086.pdf#page=11) — Theorems 4.5–4.6 and 5.1, pp. 505–506, for projective spaces and splitting. The finite-rank basis follows from the homology argument above.
- [Noel · Nilpotence in the Symplectic Bordism Ring (2015)](https://www.nullplug.org/publications/symplectic.pdf#page=2) — Proposition 2(1), pp. 2–3, for the integral stable ring.
- [Kochman · Homology of the classical groups over the Dyer–Lashof algebra (1973)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kochman-DL.pdf#page=15) — §4, p. 97, before Theorem 24, for the mod-$p$ generators and diagonal.
