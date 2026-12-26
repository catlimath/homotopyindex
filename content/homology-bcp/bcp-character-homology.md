---
kind: Homology
objects: [bcp, cp, e-bcp, e-cp]
aliases: ['faithful character BC_p to CP infinity homology', 'cyclic group line character pushforward', 'inclusion of C_p into the circle on homology']
arrows:
  - {from: bcp, to: cp, role: named}
  - {from: e-bcp, to: e-cp, role: named}
related: [bcp-line-map, bcp-general-homology, cp-general-homology, lens-integral-homology]
names:
  - 'The faithful character $BC_p\to\mathbb{CP}^\infty$ on homology'
  - 'BC_{p^r} to CP infinity on homology'
  - BC_p to CP infinity on homology
  - pushforward of the faithful line character in homology
index:
  - cap product
  - Gysin sequence
  - p-series
---

# The faithful character $BC_{p^r}\to\mathbb{CP}^\infty$ on homology

## Answer

The image of a faithful character on homology is the kernel of cap product with $[p^r]_F(t)$.

## Scope

Let $\chi\colon BC_{p^r}\to BS^1=\mathbb{CP}^\infty$ classify a faithful character. Let $E$ be a homotopy-commutative ring spectrum with complex orientation $t=c_1^E(L)\in E^2(\mathbb{CP}^\infty)$ and formal group law $F$, where $L$ is the tautological line bundle.

## Result

The image of $\chi_*$ consists of the classes annihilated by cap product with $[p^r]_F(t)$.
$$\begin{gathered}
\chi_*\colon E_q(BC_{p^r})\longrightarrow E_q(\mathbb{CP}^\infty),\\
\operatorname{im}\chi_*=\{y\in E_q(\mathbb{CP}^\infty)\mid [p^r]_F(t)\frown y=0\}.
\end{gathered}$$ {.primary}

On integral homology $\chi_*$ is the identity in degree zero and zero in positive degrees.

For mod-$p$ homology, set
$$\bar t=c_1(L)\bmod p\in H^2(\mathbb{CP}^\infty;\mathbb F_p).$$
Let $\beta_j$ be dual to $\bar t^j$. In the [divided power basis](#reference/homology-bcp?at=bcp-hf-homology), choose $z=\chi^*\bar t$. For every $j\ge0$,
$$\begin{aligned}
\chi_*\gamma_j(b)&=\beta_j &&(p^r>2),\\
\chi_*\gamma_{2j}(e)&=\beta_j &&(p^r=2),\\
\chi_*H_{2j+1}(BC_{p^r};\mathbb F_p)&=0 &&(\text{all }p^r).
\end{aligned}$$ {.computation}

If a different generator $z$ is fixed and $\chi^*\bar t=a\,z$, the first row becomes $\chi_*\gamma_j(b)=a^j\beta_j$.

## Details

### Explanation {.explanation}

The map $\chi$ is the projection of the circle bundle of $L^{\otimes p^r}$. Exactness of the [Gysin sequence](#reference/homology-bcp?at=bcp-general-homology) gives the image. In integral homology the source and target have disjoint positive-degree support.

Modulo $p$, pair with the [character pullback](#reference/cohomology-bcp?at=bcp-line-map) of $\bar t^j$. With the indicated choice of $z$ this is $z^j$ for $p^r>2$ and $s^{2j}$ for $C_2$, where $s$ generates $H^1(BC_2;\mathbb F_2)$. The target vanishes in odd degrees.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories (2000)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — §5.4, proof of Lemma 5.7, p. 577: the circle bundle and its Euler class. Use the Thom isomorphism in the homology sequence of the same bundle.
- [Totaro · Group Cohomology and Algebraic Cycles (2014)](https://assets.cambridge.org/97811070/15777/excerpt/9781107015777_excerpt.pdf) — Chapter 1, Theorem 1.2 and the discussion of the Bockstein on p. 5: the character class and cyclic cohomology rings; take the ordinary mod-$p$ dual in each degree.
