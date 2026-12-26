---
title: 'Mod p Steenrod algebra at odd primes as an algebra: [F_p, Sigma^* F_p], minimal generators beta and P^(p^k), admissible basis and Cartan coproduct with signs'
kind: Operations
browse: operations
objects: [hf, steenrod-algebra]
aliases:
  - 'odd primary Steenrod algebra presentation'
  - 'generators of the mod p Steenrod algebra'
  - 'beta and P^(p^k) generate the Steenrod algebra'
  - 'Steenrod algebra coproduct odd p'
  - 'Cartan formula with Bockstein sign'
  - 'HF_p cohomology of HF_p'
  - '[HF_p, HF_p]'
related:
  - steenrod-reduced-powers-adem
  - steenrod-algebra-milnor
  - hf-dual-steenrod-algebra
names:
  - HF_p cohomology of HF_p
  - F_p cohomology of F_p
  - name: Adem relations for Steenrod reduced powers
    heading: Adem relations
  - name: Bockstein Adem relations
    heading: Adem relations
  - name: odd-primary Adem relations
    heading: Adem relations
  - name: low-degree products of Steenrod reduced powers and the Bockstein at 3
    heading: Examples. Low-degree Adem relations
  - name: admissible monomials in the Bockstein and reduced powers
    heading: Admissible basis
  - generators of the Steenrod algebra at odd primes
  - odd-primary Steenrod algebra
  - name: primitive commutator of the Bockstein and P^1 in the odd-primary Steenrod algebra
    heading: Example. The commutator $P^1\beta-\beta P^1$ is primitive
index:
  - term: Steenrod reduced powers
    principal: true
  - term: admissible monomials
    principal: true
  - term: Adem relations
    principal: true
  - Bockstein homomorphism
  - Milnor primitive
---

# The Steenrod algebra at odd primes

## Result

For $p$ odd, the Steenrod algebra $\mathcal A_p^*=[\mathbb F_p,\Sigma^*\mathbb F_p]$ is generated over $\mathbb F_p$ by the Bockstein $\beta$ and the reduced powers $P^i$, with $|\beta|=1$, $|P^i|=2i(p-1)$, and $P^0=1$. The product is composition, with the rightmost operation acting first.

## Details

### Admissible basis

As a graded vector space,
$$\mathcal A_p^*=\mathbb F_p\{1,\ \beta,\ \beta^{\varepsilon_0}P^{s_1}\beta^{\varepsilon_1}\cdots P^{s_k}\beta^{\varepsilon_k}\},$$ {.primary}
where $k\ge1$, $\varepsilon_j\in\{0,1\}$, $s_i\ge ps_{i+1}+\varepsilon_i$ for $i<k$, and $s_k\ge1$.

### Adem relations

The defining relations are $\beta^2=0$ and the following Adem relations, with $\binom mn=0$ unless $0\le n\le m$.
$$\begin{aligned}
P^aP^b&=\sum_{j=0}^{\lfloor a/p\rfloor}(-1)^{a+j}\binom{(p-1)(b-j)-1}{a-pj}P^{a+b-j}P^j &&(a<pb),\\
P^a\beta P^b&=\sum_{j=0}^{\lfloor a/p\rfloor}(-1)^{a+j}\binom{(p-1)(b-j)}{a-pj}\beta P^{a+b-j}P^j\\
&\quad-\sum_{j=0}^{\lfloor (a-1)/p\rfloor}(-1)^{a+j}\binom{(p-1)(b-j)-1}{a-pj-1}P^{a+b-j}\beta P^j &&(a\le pb).
\end{aligned}$$ {.computation}

A minimal set of algebra generators is $\{\beta\}\cup\{P^{p^k}\mid k\ge0\}$.

### Examples. Low-degree Adem relations

At every odd prime,
$$P^1P^1=2P^2,\qquad P^1\beta P^1=\beta P^2+P^2\beta.$$
At $p=3$,
$$P^1\beta P^2=2\beta P^3+P^3\beta,\qquad P^2\beta P^1=\beta P^3+2P^3\beta.$$

### Coproduct and antipode at odd primes

For $n>0$, the [Cartan formula](#reference/steenrod-algebra-actions?at=steenrod-reduced-powers-adem) and the antipode identity give
$$\begin{aligned}
\Delta(\beta)&=\beta\otimes1+1\otimes\beta,&\chi(\beta)&=-\beta,\\
\Delta(P^n)&=\sum_{i=0}^n P^i\otimes P^{n-i},&
\chi(P^n)&=-\sum_{i=1}^n P^i\chi(P^{n-i}).
\end{aligned}$$ {.computation}
Here $\chi(1)=1$, and multiplication in the tensor product uses the Koszul sign rule.

### Example. The commutator $P^1\beta-\beta P^1$ is primitive

The [Milnor primitive](#reference/steenrod-algebra?at=steenrod-algebra-milnor) $Q_1=P^1\beta-\beta P^1$ satisfies
$$\Delta(Q_1)=Q_1\otimes1+1\otimes Q_1.$$

## Sources

- [Milnor · The Steenrod Algebra and Its Dual](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — Ann. of Math. 67 (1958). §2, pp. 153–154: properties 2.3–2.7, definition of the algebra with composition as product, and the basic monomials of Adem and Cartan with their inequalities (Cartan's basis), p. 154; Lemma 1 (coproduct, with the sign $(-1)^{\dim\theta_i''\dim\alpha}$ in the Cartan formula), p. 154; $\psi(\delta)$, $\psi(P^n)$ and Theorem 1, p. 155; antipode, $c(P^1)=-P^1$ and Thom's identity, pp. 166–167. Milnor writes $\delta$ for $\beta$.
- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, “Adém Relations and the Steenrod Algebra,” opening formulas, Proposition 4L.8 and the paragraph following its proof, and the admissible basis discussion (pp. 494–498 in the 2001 text). See Theorem 4L.16 for the proof of the relations.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part III, §12, opening example, pp. 325–326, for the spectrum interpretation and graded duality.
