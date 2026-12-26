---
title: 'The right unit on bordism classes'
kind: Cooperations
objects: [mu, cp]
names:
  - right unit on [CP^n] in MU_*MU
  - right unit on the coefficients of the logarithm
index:
  - formal group logarithm
  - right unit
---

# The right unit on bordism classes

## Result

Let $z_R=f(z_L)$, where $f(t)=t+\sum_{i\ge1}b_i t^{i+1}$, and write $g=f^{-1}$. For the usual complex structure on $\mathbb{CP}^n$,
$$\eta_R[\mathbb{CP}^n]=(n+1)[t^{n+1}]\,\log_{\mathrm{MU}}(g(t)),\qquad
\log_{\mathrm{MU}}(t)=\sum_{j\ge0}\frac{[\mathbb{CP}^j]}{j+1}t^{j+1}.$$ {.primary}

For the coefficient of each monomial in the $b_i$, see [Landweber–Novikov operations](#reference/complex-bordism-cooperations?at=mu-landweber-novikov-operations) on $[\mathbb{CP}^n]$.

## Details

### Explanation {.explanation}

The normalized logarithms satisfy $\log_R(f(t))=\log_L(t)$. Comparing coefficients in $\log_R(t)=\log_L(g(t))$ gives the formula.

### Example. The first four polynomial generators

Write $a_{ij}=[s^it^j](s+_{\mathrm{MU}}t)$. For Rognes’s generators $x_1=a_{11}=-[\mathbb{CP}^1]$, $x_2=a_{12}$, $x_3=a_{22}-a_{13}$, and $x_4=a_{14}$, the [right unit on the coefficients of the formal group law](#reference/complex-bordism-cooperations?at=mu-mu-hopf-algebroid) gives
$$\begin{aligned}
\eta_R(x_1)&=x_1+2b_1,\\
\eta_R(x_2)&=x_2+x_1b_1-2b_1^2+3b_2,\\
\eta_R(x_3)&=x_3+(x_1^2+2x_2)b_1+x_1(4b_2-b_1^2)-2b_1^3+2b_1b_2+2b_3,\\
\eta_R(x_4)&=x_4+2(x_1x_2-x_3)b_1+x_2(b_2-b_1^2)+x_1(5b_1^3-8b_1b_2+3b_3)\\
&\qquad-10b_1^4+25b_1^2b_2-14b_1b_3-6b_2^2+5b_4.
\end{aligned}$$

When the change of coordinate goes from right to left, substitute the coefficients of $g(t)=t-b_1t^2+(2b_1^2-b_2)t^3+\cdots$ for those of $f$. In particular, with $c_i=[t^{i+1}]g(t)$ the first two images are $x_1-2c_1$ and $x_2-x_1c_1+4c_1^2-3c_2$.

### Explanation {.explanation}

Expand $f(g(s)+_{\mathrm{MU}}g(t))$ through total degree five. To eliminate $a_{13}$, compare the coefficient of $s^2tu$ in $(s+_{\mathrm{MU}}t)+_{\mathrm{MU}}u=s+_{\mathrm{MU}}(t+_{\mathrm{MU}}u)$. This gives $2a_{22}=2a_{11}a_{12}+3a_{13}$, hence $a_{13}=2(x_3-x_1x_2)$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.5(ii) and Corollary 6.5: polynomial generators and orientations; Corollary 9.2, Proposition 9.4 and (9.5): change of logarithm; Theorem 11.3(ii)–(iv): structure maps.
- [Peterson · Formal Geometry and Bordism Operations (corrected notes)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf) — Lemma 2.6.7 and Corollary 2.6.11, pp. 112–114: the two orientations and the universal strict isomorphism.
- [Rognes · The circle action on topological Hochschild homology of complex cobordism and the Brown–Peterson spectrum (preprint, 2019)](https://arxiv.org/pdf/1905.06698v2) — §2.1 for the generators, §2.2, (2.1), p. 5, for their images, and §2.5, (2.4), p. 9, for the right unit on the logarithm.
