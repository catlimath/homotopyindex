---
title: K-theory of k[x]/(x^e) relative to (x) · Big Witt vector quotient (Hesselholt–Madsen)
kind: Homotopy groups
browse: trace
objects:
  - truncated-polynomial
aliases:
  - K(k[x]/(x^e),(x))
  - relative K-theory truncated polynomial
  - Hesselholt Madsen truncated polynomial
  - K-theory of dual numbers perfect field
  - W_{re}(k)/V_e W_r(k)
  - TC of truncated polynomial algebras
  - $K_*\bigl(k[x]/(x^e),(x)\bigr)\cong\mathbb W_{re}(k)/V_e\mathbb W_r(k)$ in odd degrees, $0$ in even degrees
related:
  - k-truncated-polynomial-finite-fields
names:
  - Hesselholt–Madsen Witt vector formula for truncated polynomials
  - Relative K-groups of k[x]/(x^e)
  - relative odd K groups of k[x]/x^p for k a perfect field of characteristic p
  - p-completed relative cyclotomic trace for truncated polynomials over a perfect field
  - name: relative K1 of truncated polynomials as principal units over a perfect field of positive characteristic
    heading: Example. Principal units
index:
  - Verschiebung
  - big Witt vectors
  - term: relative algebraic K-theory
    principal: true
  - principal units
  - cyclotomic trace
crossReferenceTitle: K-theory of k[x]/(x^e) relative to (x) · Big Witt vector quotient (Hesselholt–Madsen)
---

# Relative $K$-groups

## Result

Let $R_e=k[x]/(x^e)$, where $e\ge 1$ and $k$ is a perfect field of characteristic $p>0$. The integral $K$-groups relative to the augmentation $x\mapsto 0$ are

$$
\begin{aligned}
K_{2r-1}(R_e,(x)) &\cong \mathbb W_{er}(k)/V_e\mathbb W_r(k) &&(r\ge 1),\\
K_{2r}(R_e,(x)) &=0 &&(r\ge 0).
\end{aligned}
$$ {.primary}

We write $\mathbb W_N(k)$ for the additive group of **big Witt vectors** of length $N$. In terms of power series $1+a_1T+\cdots+a_NT^N$, addition is multiplication modulo $T^{N+1}$ and the Verschiebung $V_e$ sends $g(T)$ to $g(T^e)$.

The inclusion of constants splits the augmentation, so $K_q(R_e)\cong K_q(k)\oplus K_q(R_e,(x))$.

## Details

### Explanation {.explanation}

Since $(x)$ is nilpotent, the cyclotomic trace identifies relative $K$-theory with relative $\mathrm{TC}$ after $p$-completion. To compute relative $\mathrm{TC}$, Hesselholt and Madsen split the cyclic bar construction according to the total exponent of $x$, retaining the components of positive exponent. For $r\ge 1$ they obtain the exact sequence

$$
0\longrightarrow\mathbb W_r(k)
\xrightarrow{V_e}\mathbb W_{er}(k)
\longrightarrow\mathrm{TC}_{2r-1}(R_e,(x))
\longrightarrow 0.
$$

The group in degree $2r$ is the kernel of this $V_e$. It vanishes since the coefficients at multiples of $e$ in $g(T^e)$ recover $g(T)$. In degree zero, the augmentation induces an isomorphism on $K_0$ since rank identifies $K_0$ of both local rings with $\mathbb Z$.

Hesselholt shows that relative $K$-theory vanishes rationally and after completion at every prime other than $p$. The $p$-completion also vanishes rationally. Indeed, for $p^a>er$ every series $g(T)\in\mathbb W_{er}(k)$ satisfies $g(T)^{p^a}\equiv 1\bmod T^{er+1}$, so $p^a$ kills the group in degree $2r-1$. Thus the arithmetic square recovers the same groups integrally.

### Example. Principal units

For $r=1$, the series in the image of $V_e$ are precisely those of the form $1+aT^e$. Quotienting by this subgroup amounts to reducing modulo $T^e$, so on setting $T=x$ we recover the principal units

$$
K_1(R_e,(x))\cong 1+xR_e.
$$

For $e=1$ the augmentation is the identity and all relative groups vanish.

### Power substitutions {.paragraph}

For $f\ge 1$, the substitution $x\mapsto x^f$ induces the Verschiebung $V_f$ on the Witt quotients representing relative $K_{2r-1}$.

$$
\begin{aligned}
R_e &\longrightarrow R_{ef}\\
x &\longmapsto x^f\\[3pt]
\mathbb W_{er}(k)/V_e\mathbb W_r(k)
  &\longrightarrow \mathbb W_{efr}(k)/V_{ef}\mathbb W_r(k)\\
{[g(T)]} &\longmapsto [g(T^f)].
\end{aligned}
$$

## Sources

- [Lars Hesselholt and Ib Madsen · Cyclic polytopes and the $K$-theory of truncated polynomial algebras (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HM2.pdf#page=1) — pp. 73–75, Theorems A and B, and Theorem 4.2.10.
- [Lars Hesselholt · $K$-theory of truncated polynomial algebras (2005)](https://math.mit.edu/~larsh/papers/s01/handbook.pdf#page=33) — §3.13, Theorem 13 and proof, for the integral comparison.
- [Ryo Horiuchi · Verschiebung maps among $K$-groups of truncated polynomial algebras (2021)](https://arxiv.org/pdf/1712.03189#page=14) — diagram following Corollary 4.6, for power substitutions.
