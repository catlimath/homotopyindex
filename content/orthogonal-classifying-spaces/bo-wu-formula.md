---
kind: Cohomology
objects:
  - bo
  - bso
  - hf
index:
  - Wu formula
  - Steenrod squares
  - Thom class
names:
  - Wu formula for Stiefel Whitney classes
  - Steenrod squares on BSO
  - name: Steenrod operations on real Thom classes
    heading: Thom classes
  - Wu formula for Steenrod squares on Stiefel–Whitney classes
  - first Steenrod square of Stiefel–Whitney classes on BSO(n)
title: Steenrod squares on $BO$ and $BSO$
---

# Steenrod squares of Stiefel–Whitney classes

## Result

For $0\leq a<b$ the Wu formula for the universal Stiefel–Whitney classes is

$$
\mathrm{Sq}^{a}w_b
=\sum_{j=0}^{a}\binom{b-a+j-1}{j}\,w_{a-j}w_{b+j}.
$$ {.primary}

Here $w_0=1$. In rank $n$ set $w_i=0$ for $i>n$, and on $BSO(n)$ or $BSO$ set $w_1=0$. By instability $\mathrm{Sq}^bw_b=w_b^2$ and $\mathrm{Sq}^aw_b=0$ for $a>b$.

Since the total square is multiplicative, one can also compute it after splitting into lines by substituting $x+x^2$ for the first Stiefel–Whitney class $x$ of each line.

## Details

### The first two squares {.paragraph}

$$
\begin{aligned}
\mathrm{Sq}^1 w_b &= w_1w_b+(b-1)w_{b+1} &&(b\geq 1),\\
\mathrm{Sq}^2 w_b &= w_2w_b+(b-2)w_1w_{b+1}
                    +\binom{b-1}{2}w_{b+2} &&(b\geq 2).
\end{aligned}
$$

The first formula extends by the derivation rule to all Stiefel–Whitney polynomials, since $\mathrm{Sq}^1$ is the [integral Bockstein followed by reduction](#reference/orthogonal-classifying-spaces?at=bo-bso-integral-cohomology).

### Thom classes {.paragraph}

If $U$ is the mod $2$ Thom class of a real bundle $\xi$, then $\mathrm{Sq}^j U=w_j(\xi)U$, so by the Cartan formula

$$
\mathrm{Sq}^a(yU)=\sum_{i+j=a}(\mathrm{Sq}^i y)\,w_j(\xi)U.
$$

For the Thom class of $-\xi$, the coefficients in this formula are the components of $w(-\xi)=w(\xi)^{-1}$.

### Example. The rank cutoff in $\mathrm{Sq}^2 w_3$

In $H^*(BSO;\mathbb F_2)$ we have $\mathrm{Sq}^2w_3=w_2w_3+w_5$, which restricts to $w_2w_3$ in rank $4$. If $U$ is the Thom class of the universal oriented $4$-plane bundle, this leaves two equal terms in the Cartan formula, so $\mathrm{Sq}^2(w_3U)=w_2w_3U+w_3w_2U=0$.

## Sources

- [Beaudry and Campbell · A guide for computing stable homotopy groups (2018)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Beaudry-Campbell.pdf) — §3.3, items 3.3.2–3.3.5. The rank $4$ example follows by Cartan.
- [Milnor and Stasheff · Characteristic Classes (1974)](https://www.math.auckland.ac.nz/~hekmati/Books/MS.pdf) — §7 for splitting and Problem 15-C for the Bockstein.
