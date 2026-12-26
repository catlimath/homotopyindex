---
kind: Cohomology
objects:
  - bsp
  - hf
index:
  - Steenrod operations
names:
  - Steenrod squares on BSp
  - Steenrod operations on symplectic Pontryagin classes
title: Steenrod operations on symplectic classes
---

# Steenrod operations on $B\mathrm{Sp}(n)$

## Result

To compute the total Steenrod operation on a class in $H^*(B\mathrm{Sp}(n);\mathbb F_p)$, write $q_j=e_j(v_1,\ldots,v_n)$, where $v_i=-c_2(\mathcal H_i)$ is the degree-four class of the $i$th quaternionic line. In the resulting symmetric polynomial, replace each $v=v_i$ by

$$
\begin{aligned}
\mathrm{Sq}(v)&=v+v^2 &&(p=2),\\
P(v)&=v\bigl(1+v^{(p-1)/2}\bigr)^2 &&(p\text{ odd}).
\end{aligned}
$$ {.primary}

Since Steenrod operations commute with restriction to finite rank, the same rule determines their action on $H^*(B\mathrm{Sp};\mathbb F_p)$. All Bocksteins vanish because every class lifts integrally.

## Details

### Steenrod squares on the generators {.paragraph}

At $p=2$, with $q_0=1$ and $q_k=0$ for $k>n$ in rank $n$, the Wu formula becomes

$$
\mathrm{Sq}^{4r}q_j
=\sum_{t=0}^{r}\binom{j-r+t-1}{t}q_{r-t}q_{j+t}
\qquad(0\le r<j).
$$ {.computation}

For $r=j$ we have the top square $\mathrm{Sq}^{4j}q_j=q_j^2$, and all remaining squares on $q_j$ vanish.

### Explanation {.explanation}

On [restriction to the torus](#reference/cohomology-bsp?at=bsp-general-cohomology) we have $v=x^2$ with $|x|=2$. By the Cartan formula it therefore suffices to square $\mathrm{Sq}(x)=x+x^2$ or $P(x)=x+x^p$, according to the prime.

At $p=2$ the substitution $v\mapsto v+v^2$ is the same one that occurs in the Wu formula for the Stiefel–Whitney classes, except that the variables now have degree four. Thus the degree-$4(j+r)$ part of $e_j(v_1+v_1^2,\ldots,v_n+v_n^2)$ is given by the formula for $\mathrm{Sq}^r w_j$ with each $w_k$ replaced by $q_k$.

### Example. The effect of rank

At $p=2$ we have $\mathrm{Sq}^4 q_2=q_1q_2+q_3$ stably. In rank two the $q_3$ term drops out, leaving $\mathrm{Sq}^4 q_2=q_1q_2$.

At $p=3$ we have $P^1 q_1=2\sum_i v_i^2=2(q_1^2-2q_2)$. In rank one this gives $P^1 v=2v^2$.

## Sources

- [Bruner, Catanzaro, and May · Characteristic classes (n.d.)](https://math.uchicago.edu/~may/REU2020/charclasses.pdf#page=52) — Chapter IV, Lemma 4.1, Theorem 4.3, and the displayed formula for $B\mathrm{Sp}(n)$ in Remark 4.4, pp. 52–53. The vanishing condition in the last sentence of that remark should read $i\not\equiv 0\pmod 4$. The substitutions follow from the degree-two formula and torus restriction.
