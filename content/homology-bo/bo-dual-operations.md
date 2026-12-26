---
kind: Homology
objects:
  - bo
  - bso
  - hf
index:
  - Milnor primitives
  - Steenrod squares
names:
  - dual Steenrod squares on BO
  - name: Milnor primitives on the homology of BO
    heading: Milnor primitives
title: Steenrod operations on the homology of $BO$
---

# Dual Steenrod squares and Milnor primitives

## Result

Write $b_i\in H_i(BO;\mathbb F_2)$ for the class of $\mathbb{RP}^i$ with its tautological line. On these classes and their Whitney products, the operations dual to the Steenrod squares satisfy

$$
\begin{aligned}
\mathrm{Sq}^a_* b_i&=\binom{i-a}{a}b_{i-a}\qquad(i\geq 2a),\\
\mathrm{Sq}^a_*(uv)&=\sum_{r+s=a}(\mathrm{Sq}^r_*u)(\mathrm{Sq}^s_*v).
\end{aligned}
$$ {.primary}

Here $\mathrm{Sq}^a_* b_i=0$ for $i<2a$. Thus whenever a factor of positive index contributes a nonzero term, its new index is still positive. In particular, every term in the result has the same length as the original monomial. The formulas apply in finite ranks and restrict to the [oriented image](#reference/homology-bo?at=bso-mod-two-homology).

## Details

### Milnor primitives {.paragraph}

For $h\geq0$, the operation dual to the Milnor primitive $Q_h$ is a derivation of degree $1-2^{h+1}$ given by

$$
Q_{h*} b_i=\begin{cases}
b_{i+1-2^{h+1}} & i\text{ even and }i\geq 2^{h+1},\\
0 & \text{otherwise}.
\end{cases}
$$

In particular, $Q_{0*}=\mathrm{Sq}^1_*$ lowers only positive even indices, whereas cap product with $w_1$ lowers every positive index.

### Explanation {.explanation}

Let $x$ generate $H^1(\mathbb{RP}^\infty;\mathbb F_2)$. For $i\geq a$, the total square of $x^{i-a}$ is $(x+x^2)^{i-a}$. The coefficient of $x^i$ is $\binom{i-a}{a}$, giving the formula for $\mathrm{Sq}^a_* b_i$.

Similarly, $Q_h x=x^{2^{h+1}}$ by induction from $Q_0=\mathrm{Sq}^1$ and $Q_{h+1}=\mathrm{Sq}^{2^{h+1}}Q_h+Q_h\mathrm{Sq}^{2^{h+1}}$. Since $Q_h$ is a derivation, $Q_h(x^k)=k x^{k-1+2^{h+1}}$, so only odd $k$ contribute. Dualizing gives the formula for $Q_{h*}$ on a line. The product rules follow by naturality under block sum.

### Example. A square and its square root

Although $Q_{1*} b_4=b_1$, the two terms in $Q_{1*}(b_4^2)$ cancel. The cycle $b_4^2$ occurs already in rank $2$ and cannot be a boundary even in $H_*(BO;\mathbb F_2)$, since every monomial in the image of $Q_{1*}$ contains a factor of odd index.

## Sources

- [Asadi-Golmankhaneh and Eccles · Double point self-intersection surfaces of immersions (2000)](https://msp.org/gt/2000/4-1/gt-v4-n1-p04-p.pdf) — proof of Lemma 3.2 for the dual squares on a line.
- [Kitchloo and Wilson · The Morava $K$-theory of $BO(q)$ and $MO(q)$ (2015)](https://msp.org/agt/2015/15-5/agt-v15-n5-p18-p.pdf#page=3) — §2, equations (2-2)–(2-3), and §3 through Remark 3-2, for preservation of length and the Milnor primitive calculation.
