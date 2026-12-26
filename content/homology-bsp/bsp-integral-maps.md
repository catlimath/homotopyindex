---
kind: Homology
objects:
  - bsp
  - bu
  - bo
index:
  - realification
  - quaternionification
names:
  - BSp to BO on homology mod 2
  - BSp to BU in integral homology
  - name: fourth powers in the homology of BO
    heading: Squares and fourth powers
title: Integral and mod-$2$ homology maps from $B\mathrm{Sp}$
---

# Integral maps and the images at $p=2$

## Result

For the tautological lines $L$ on $\mathbb{CP}^\infty$ and $\mathcal H$ on $\mathbb{HP}^\infty$, put $x=c_1(L)$ and $v=-c_2(\mathcal H)$, regarding $\mathcal H$ as a complex two-plane. Let $b_i$ and $a_i$ be the stabilized images of the classes dual to $x^i$ and $v^i$, respectively, with $b_0=a_0=1$. Quaternionification $h$ induces a surjection of integral Pontryagin rings, and the forgetful map $f$ induces an injection.

$$
\begin{aligned}
h\colon BU&\longrightarrow B\mathrm{Sp}\\
h_*\colon\mathbb Z[b_1,b_2,\ldots]&\longrightarrow\mathbb Z[a_1,a_2,\ldots]\\
b_{2i}&\longmapsto a_i\\
b_{2i+1}&\longmapsto 0,\\[4pt]
f\colon B\mathrm{Sp}&\longrightarrow BU\\
f_*\colon\mathbb Z[a_1,a_2,\ldots]&\longrightarrow\mathbb Z[b_1,b_2,\ldots]\\
a_i&\longmapsto\sum_{j+k=2i}(-1)^k b_j b_k.
\end{aligned}
$$ {.primary}

These generator formulas hold in any [complex-oriented theory](#reference/homology-bsp?at=bsp-bu-homology) with $[-1]_F(x)=-x$.

## Details

### Squares and fourth powers {.paragraph}

Modulo $2$ the image of $f_*$ consists precisely of the squares in $H_*(BU;\mathbb F_2)$. The image under the composite $B\mathrm{Sp}\to BU\to BO$ consists of the fourth powers in $H_*(BO;\mathbb F_2)$. With $b_i^{\mathbb R}$ the stabilized image of the class dual to $w_1^i$ on $\mathbb{RP}^\infty$, we have

$$
\begin{aligned}
B\mathrm{Sp}&\longrightarrow BU\\
\mathbb F_2[a_1,a_2,\ldots]&\longrightarrow\mathbb F_2[b_1,b_2,\ldots]\\
a_i&\longmapsto b_i^2,\\[4pt]
B\mathrm{Sp}&\longrightarrow BO\\
\mathbb F_2[a_1,a_2,\ldots]&\longrightarrow\mathbb F_2[b_1^{\mathbb R},b_2^{\mathbb R},\ldots]\\
a_i&\longmapsto (b_i^{\mathbb R})^4.
\end{aligned}
$$ {.computation}

### Explanation {.explanation}

With $y=-x$ the two series formulas become $h_*B(x)=A(x^2)$ and $f_*A(x^2)=B(x)B(-x)$, where $B(x)=\sum_i b_i x^i$ and $A(v)=\sum_i a_i v^i$. Comparing coefficients gives the integral maps.

Modulo $2$ the terms with $j\ne k$ in $f_*a_i$ cancel in pairs, leaving $b_i^2$. To compute the image in $BO$ we can express $b_i$ as the image of $b_{2i}^{\mathbb R}$ under complexification, since the complexification of a real line has $c_1\bmod 2=w_1^2$. Its underlying real bundle is the sum of two copies of the original line. Thus realification sends $b_i$ to $\sum_{j+k=2i}b_j^{\mathbb R} b_k^{\mathbb R}=(b_i^{\mathbb R})^2$ and hence sends $b_i^2$ to $(b_i^{\mathbb R})^4$.

### Example. Degree four

$$
f_*(a_1)=2b_2-b_1^2,\qquad h_*f_*(a_1)=2a_1 .
$$

## Sources

- [Kochman · Homology of the classical groups over the Dyer–Lashof algebra (1973)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kochman-DL.pdf#page=15) — §3, p. 87, for the $BU$ generators, and §4, pp. 97 and 101, for quaternionification modulo $p$ and realification modulo $2$, respectively. The integral formulas follow from the line calculation above.
- [Strickland · Bott Periodicity and Hopf Rings (1992)](https://strickland1.org/research/thesis.pdf#page=57) — Equations (5.5.6)–(5.5.9), p. 57, for the squares in mod-$2$ homology. The fourth-power formula follows by restriction to real lines.
