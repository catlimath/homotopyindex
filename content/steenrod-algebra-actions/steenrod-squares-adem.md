---
kind: Operations
objects: [hf, steenrod-algebra]
related: [steenrod-algebra-two, steenrod-action-projective-spaces, steenrod-thom]
names:
  - Steenrod squares
  - Sq^i
  - Cartan formula for Steenrod squares
  - name: excess of Sq^I
    heading: Excess and squaring
  - name: excess criterion for an admissible Steenrod square to be zero or a square on a class
    heading: Excess and squaring
index:
  - Steenrod squares
  - excess
  - Cartan formula
  - instability condition
---

# Steenrod squares

## Result

For a space $X$ and $i\ge0$, the operations $\mathrm{Sq}^i\colon H^d(X;\mathbb F_2)\to H^{d+i}(X;\mathbb F_2)$ satisfy $\mathrm{Sq}^0=1$ and $\mathrm{Sq}^1=\beta$, the mod-$2$ Bockstein. For $x\in H^d(X;\mathbb F_2)$ and $y\in H^*(X;\mathbb F_2)$,
$$\mathrm{Sq}^i x=\begin{cases}x^2&i=d,\\0&i>d,\end{cases}
\qquad\mathrm{Sq}^i(xy)=\sum_{a+b=i}\mathrm{Sq}^a(x)\mathrm{Sq}^b(y).$$ {.primary}
For composites, see the [Adem relations at $p=2$](#reference/steenrod-algebra?at=steenrod-algebra-two).

## Details

### Excess and squaring

For a nonempty [admissible monomial](#reference/steenrod-algebra?at=steenrod-algebra-two) $\mathrm{Sq}^I=\mathrm{Sq}^{i_1}\cdots\mathrm{Sq}^{i_k}$, let $e(I)=i_1-i_2-\cdots-i_k$. For $x\in H^d(X;\mathbb F_2)$,
$$\mathrm{Sq}^I x=\begin{cases}
0 & e(I)>d,\\
(\mathrm{Sq}^{i_2}\cdots\mathrm{Sq}^{i_k}x)^2 & e(I)=d.
\end{cases}$$ {.computation}

## Sources

- [Hatcher · Algebraic Topology, Additional Topics for Chapter 4 (2002)](https://pi.math.cornell.edu/~hatcher/AT/ATch4.4.pdf) — §4.L, properties (1)–(7) of the squares, properties (1)–(6) of the reduced powers, and formula $(*)$ before Example 4L.3 (pp. 487–489 in the 2001 text). For excess see the discussion following the admissible basis theorem in §4.L (pp. 498–499 in the 2001 text).
