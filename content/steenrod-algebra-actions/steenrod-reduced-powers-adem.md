---
kind: Operations
objects: [hf, steenrod-algebra]
related: [steenrod-algebra-odd, steenrod-action-projective-spaces, steenrod-thom]
names:
  - odd primary instability
  - Bockstein derivation
  - Steenrod reduced powers
  - Steenrod powers
  - P^i
  - Cartan formula for reduced powers
  - Bockstein product rule
index:
  - Steenrod reduced powers
  - Cartan formula
  - Bockstein homomorphism
  - instability condition
---

# Reduced powers and the Bockstein at odd primes

## Result

Let $X$ be a space and $p$ an odd prime. Let $\beta\colon H^d(X;\mathbb F_p)\to H^{d+1}(X;\mathbb F_p)$ denote the Bockstein associated to $0\to\mathbb Z/p\to\mathbb Z/p^2\to\mathbb Z/p\to0$. For $i\ge0$, the reduced powers $P^i\colon H^d(X;\mathbb F_p)\to H^{d+2i(p-1)}(X;\mathbb F_p)$ satisfy $P^0=1$. For $x\in H^d(X;\mathbb F_p)$ and $y\in H^*(X;\mathbb F_p)$,
$$\begin{aligned}
P^ix&=\begin{cases}x^p&2i=d,\\0&2i>d,\end{cases}&
P^i(xy)&=\sum_{a+b=i}P^a(x)P^b(y),\\
\beta^2x&=0,&\beta(xy)&=\beta(x)y+(-1)^dx\beta(y).
\end{aligned}$$ {.primary}
For composites, see the [odd-primary Adem relations](#reference/steenrod-algebra?at=steenrod-algebra-odd).

## Sources

- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, properties (1)–(7) of the squares, properties (1)–(6) of the reduced powers, and formula $(*)$ before Example 4L.3 (pp. 487–489 in the 2001 text).
- [Milnor · The Steenrod Algebra and Its Dual (1958)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Milnor-A.pdf) — §2, p. 153, (2.3)–(2.7), for the reduced powers and the Bockstein.
