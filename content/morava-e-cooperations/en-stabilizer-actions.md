---
title: The two actions on completed Morava $E$-theory cooperations
kind: Cooperations
objects:
  - en
  - kn
names:
  - Stabilizer actions on completed Morava E cooperations
  - name: Morava E homology of homotopy fixed points
    heading: Homotopy fixed points
index:
  - Morava stabilizer group
  - homotopy fixed points
---

# The two stabilizer actions

## Result

Let $G$ be the extended stabilizer group of $E=E_n$. For $z\in E_*^\vee E=\pi_*L_{K(n)}(E\otimes E)$, write $f(g)=(\mu\circ(1\otimes g))_*z$. Acting by $a\in G$ on either factor gives the following functions under [the evaluation isomorphism](#reference/morava-e-cooperations?at=en-stable-operations).

$$
\begin{aligned}
\Phi((a\otimes1)_*z)(g)&=a\bigl(f(a^{-1}g)\bigr),\\
\Phi((1\otimes a)_*z)(g)&=f(ga).
\end{aligned}
$$ {.primary}

The first action is the semilinear action on the Morava module $E_*^\vee E$. The second is $E_*$-linear.

## Details

### Explanation {.explanation}

For the first factor, $\mu\circ(a\otimes g)=a\circ\mu\circ(1\otimes a^{-1}g)$ because $a$ preserves multiplication. For the second factor, the actions on that factor compose in the order $g\circ a$.

### Homotopy fixed points {.paragraph}

For a closed subgroup $H\subseteq G$, Devinatz and Hopkins show that $E^{hH}\to E$ identifies the completed $E$-homology of $E^{hH}$ with the $H$-invariants for the second action.

$$
\begin{aligned}
E_*^\vee(E^{hH})&=\pi_*L_{K(n)}(E\otimes E^{hH})\\
 &\cong C(G/H,E_*).
\end{aligned}
$$ {.computation}

A function $f$ on $G/H$ maps to $g\mapsto f(gH)$ on $G$. The first action descends to $(a\cdot f)(gH)=a(f(a^{-1}gH))$.

### Explanation {.explanation}

Invariance under the second action means that $f(gh)=f(g)$ for $h\in H$. These continuous functions descend through the quotient map $G\to G/H$.

### Example. Two cosets at height two

For $H=\operatorname{Aut}_{\mathbb F_{p^2}}(\Gamma_2)$, the quotient $G/H$ is $\operatorname{Gal}(\mathbb F_{p^2}/\mathbb F_p)$. In coordinates $x=f(H)$ and $y=f(\sigma H)$, where $\sigma$ is Frobenius,

$$
\begin{aligned}
E_*^\vee(E^{hH})&\cong E_*\times E_*,\\
\sigma\cdot(x,y)&=(\sigma(y),\sigma(x)).
\end{aligned}
$$

## Sources

- [Goerss, Henn, Mahowald, and Rezk · A resolution of the $K(2)$-local sphere at the prime 3 (2005)](https://arxiv.org/pdf/0706.2175#page=14) — (2.3)–(2.7) and Proposition 2.4, pp. 790–792. The two-coset formula is a specialization of (2.6).
- [Devinatz and Hopkins · Homotopy fixed point spectra for closed subgroups of the Morava stabilizer groups (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/dh04.pdf#page=5) — Theorem 2(i) and Proposition 6.3, translated from the evaluation convention of (2.3).
