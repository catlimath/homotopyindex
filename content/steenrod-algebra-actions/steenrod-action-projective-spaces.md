---
title: 'Steenrod operations on RP^infinity, CP^infinity and BZ/p: Sq^i x^n and P^i y^n by binomial coefficients'
kind: Cohomology
browse: operations
objects: [hf, steenrod-algebra, real-projective, cp, finite-abelian]
aliases:
  - 'Steenrod squares on RP^infinity'
  - 'Sq^i x^n = binom(n,i) x^(n+i)'
  - 'Steenrod squares on CP^infinity'
  - 'reduced powers on CP^infinity'
  - 'P^i y^n = binom(n,i) y^(n+i(p-1))'
  - 'Steenrod operations on lens spaces'
  - 'Steenrod operations on BZ/p'
  - 'Sq^2 on CP^2 detects eta'
  - 'Hopf invariant one and Steenrod squares'
related:
  - steenrod-squares-adem
  - steenrod-reduced-powers-adem
names:
  - Steenrod squares on RP^n
  - Steenrod squares on CP^n
  - name: Steenrod operations on BC_p
    heading: Cyclic groups of prime order
  - name: Bockstein on H^*(BC_p)
    heading: Cyclic groups of prime order
  - name: reduced powers on H^*(BZ/p;F_p)
    heading: Cyclic groups of prime order
  - Steenrod operations on RP infinity
  - Steenrod squares on complex projective space
index:
  - term: Steenrod squares
    principal: true
  - term: Steenrod reduced powers
    principal: true
  - Cartan formula
  - Hopf invariant one elements
  - binomial coefficients
  - Bockstein homomorphism
  - instability condition
---

# Projective spaces and cyclic groups

## Result

Let $x=w_1(L_{\mathbb R})$ and $y=c_1(L_{\mathbb C})\bmod p$ for the tautological lines on $\mathbb{RP}^\infty$ and $\mathbb{CP}^\infty$, respectively. For $i,n\ge0$ at $p=2$,
$$\begin{aligned}
H^*(\mathbb{RP}^\infty;\mathbb F_2)&=\mathbb F_2[x],&\mathrm{Sq}^ix^n&=\binom ni x^{n+i},\\
H^*(\mathbb{CP}^\infty;\mathbb F_2)&=\mathbb F_2[y],&\mathrm{Sq}^{2i}y^n&=\binom ni y^{n+i},\qquad\mathrm{Sq}^{2i+1}y^n=0.
\end{aligned}$$ {.primary}
At odd primes,
$$H^*(\mathbb{CP}^\infty;\mathbb F_p)=\mathbb F_p[y],\qquad P^iy^n=\binom ni y^{n+i(p-1)},\qquad\beta y^n=0.$$ {.computation}
The formulas restrict to finite projective spaces by setting $x^{m+1}=0$ on $\mathbb{RP}^m$ and $y^{m+1}=0$ on $\mathbb{CP}^m$.

## Details

### Explanation {.explanation}

The total square sends $x$ to $x+x^2$ and $y$ to $y+y^2$. At odd primes the total reduced power sends $y$ to $y+y^p$. The Cartan formula gives the binomial coefficients.

### Example. The Hopf map

In the cofiber $\mathbb{CP}^2=S^2\cup_\eta e^4$ of the Hopf map $\eta\colon S^3\to S^2$, the nonzero square $\mathrm{Sq}^2y=y^2$ detects the attaching map stably.

### Cyclic groups of prime order

Under $BC_2\simeq\mathbb{RP}^\infty$, the degree-one generator $x$ satisfies $\mathrm{Sq}^i x^n=\binom ni x^{n+i}$.

For odd $p$, let $s$ generate $H^1(BC_p;\mathbb F_p)$ and let $z=\beta s$ for the mod-$p$ Bockstein. Then $H^*(BC_p;\mathbb F_p)=\Lambda(s)\otimes\mathbb F_p[z]$. For $\varepsilon\in\{0,1\}$,
$$P^i(s^\varepsilon z^n)=\binom ni s^\varepsilon z^{n+i(p-1)},\qquad
\beta(sz^n)=z^{n+1},\qquad\beta(z^n)=0.$$ {.computation}

## Sources

- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, properties (1)–(7) of the squares, properties (1)–(6) of the reduced powers, and formula $(*)$ before Example 4L.3 (pp. 487–489 in the 2001 text). See also §4.B, the attaching map of the four-cell of $\mathbb{CP}^2$, and Theorem 4L.2 for the Hopf example.
- [Milnor · The Steenrod Algebra and Its Dual (1958)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — §5, p. 158, and Appendix 1, p. 171, for the cyclic generators.
- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — II, Lemma 2.5(ii), and III, §12, p. 328, for the projective spaces.
