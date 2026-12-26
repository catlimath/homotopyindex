---
title: Bocksteins and the Morava $K$-theory coaction on a skeleton of $B\mathbb Z/p$
kind: Cooperations
objects:
  - kn
names:
  - Morava K-theory Bocksteins
  - name: right coaction on Morava K-theory of a skeleton of BZ/p
    heading: Right coaction
index:
  - Bockstein operations
  - Morava stabilizer algebra
---

# Bocksteins on a skeleton of $B\mathbb Z/p$

## Result

Let $n\ge1$, $q=p^n$, and $0\le i<n$. The stable operations $Q_i$ dual to the $a_i$ in the [monomial basis of cooperations](#reference/morava-k-cooperations?at=kn-kn-odd) vanish on the first Chern class $x\in K(n)^2(\mathbb{CP}^\infty)$ of the Hopf line. The $(2q-2)$-skeleton $L$ of $B\mathbb Z/p$ distinguishes them.

Let $t\in K(n)^2(L)$ be the pullback of $x$ along the standard character $\mathbb Z/p\to S^1$. The class $z\in K(n)^1(L)$ restricts to a generator on the bottom circle. The condition $\beta(\bar z)=\bar t$ normalizes $z$, where $\bar z,\bar t$ are the ordinary mod $p$ classes representing $z,t$ on the Atiyah–Hirzebruch $E_2$-page and $\beta$ is the ordinary Bockstein.

$$
\begin{aligned}
Q_i&\colon K(n)^d(X)\longrightarrow K(n)^{d+2p^i-1}(X),\\
Q_i(x)&=0,\qquad Q_i(t)=0,\qquad Q_i(z)=t^{p^i}.
\end{aligned}
$$ {.primary}

A $K(n)^*$-basis of $K(n)^*(L)$ consists of $1,t,\ldots,t^{q-1}$ and $z,zt,\ldots,zt^{q-2}$. At $p=2$, $L=\mathbb{RP}^{2q-2}$ and $t=z^2$. The class $z$ cannot extend to $B\mathbb Z/p$, since $K(n)^*(B\mathbb Z/p)=K(n)^*[t]/(t^q)$ is concentrated in even degrees.

At odd primes the $Q_i$ are the Bockstein derivations from $E(n)/I_n^2\to K(n)$, where $E(n)$ is Johnson–Wilson theory and $I_n=(p,v_1,\ldots,v_{n-1})$. They correspond in order to the classes of $p,v_1,\ldots,v_{n-1}$ in $I_n/I_n^2$.

## Details

### Right coaction {.paragraph}

The right coaction has coefficients in $\Gamma=K(n)_*(K(n)^{\mathrm{op}})$, with [antipode](#reference/morava-k-cooperations?at=kn-stable-operations) $\chi$. For $\mathbb{CP}^\infty$ the target is the $x$-adic completion $\Gamma[[x]]$. Let $F$ be the formal group law of the standard $\mathrm{BP}$-orientation and $f(X)=\sum_{j\ge0}^F t_jX^{p^j}$ the universal strict automorphism, with $t_0=1$. Then

$$
\begin{aligned}
\rho(x)&=f^{-1}(x),\\
\rho(t)&=f^{-1}(t)\pmod{t^q},\\
\rho(z)&=z\otimes1-\sum_{i=0}^{n-1}t^{p^i}\otimes\chi(a_i).
\end{aligned}
$$ {.computation}

Here $f^{-1}$ is the compositional inverse. The last formula fixes the signs of the $a_i$. In the monomial basis of $\Gamma$, the coefficient of $a_i$ alone in $\rho(z)$ is $Q_i(z)$.

### Explanation {.explanation}

Boardman and Wilson compute the coaction on $P(n)^*(L)$. For either theory the ordinary classes generate the Atiyah–Hirzebruch spectral sequence over the coefficients. The first possible differential on them has length $2q-1$, beyond the dimension of $L$. Thus the same monomials give bases in both theories, and naturality carries the coaction across. For the cooperations the extension of scalars is on both sides.

The two orientations satisfy $x_L=f(x_R)$ in the $\mathrm{BP}$ convention, so the right coaction sends $x$ to $f^{-1}(x)$. Since $F$ agrees with ordinary addition below degree $q$, the inverse on $L$ is $f^{-1}(t)=\sum_{j<n}\chi(t_j)t^{p^j}$.

Let $\alpha_i$ be the coefficient of $t^{p^i}$ in $\rho(z)$. Comparing coefficients of $t^{p^k}$ in $(1\otimes\Delta)\rho(z)=(\rho\otimes1)\rho(z)$ gives

$$
\Delta(\alpha_k)=\alpha_k\otimes1+
   \sum_{i=0}^k \chi(t_{k-i})^{p^i}\otimes\alpha_i.
$$

Conjugating and interchanging tensor factors gives the stated coproduct for $a_k=-\chi(\alpha_k)$. By the antipode identity,

$$
\alpha_k=a_k+\sum_{i<k}a_i\chi(t_{k-i})^{p^i}.
$$

For $j>0$ the polynomial $\chi(t_j)$ has zero constant term. Thus the monomial $a_i$ occurs alone only in $\alpha_i$, giving $Q_i(z)=t^{p^i}$.

## Sources

- [J. M. Boardman and W. S. Wilson · k(n)-torsion-free H-spaces and P(n)-cohomology (2007)](https://math.jhu.edu/~jmb/paper/cms4509.pdf#page=25) — (6.6) and §§6.7–6.9, especially (6.13)–(6.16), for the skeleton and conjugate generators. The change of coefficients and conversion to $a_i$ are given above.
- [J. M. Boardman · Stable operations in generalized cohomology (1995)](https://ncatlab.org/nlab/files/Boardman-StableOperations.pdf#page=87) — (11.18)–(11.19) and (14.26)–(14.32) for odd primes, with the top cell of the lens space retained
- [A. Baker and U. Würgler · Bockstein operations in Morava K-theories (1991)](https://www.maths.gla.ac.uk/~ajb/dvi-ps/bockst.pdf#page=8) — Theorems 2.1–2.2 and Proposition 2.3, restricted here to the next smaller skeleton
- [C. Nassau · On the structure of P(n)∗P((n)) for p = 2 (2002)](https://www.jstor.org/stable/2693716) — pp. 1755–56, base change and Lemmas 8–9
