---
title: Syntomic basis for k(2) modulo (p,v1,v2,v3)
group: Algebraic K-theory and the cyclotomic trace
keywords: syntomic cohomology motivic associated graded TC connective Morava K theory redshift height three prime 2
objects:
  - mu
legacy: proposal
names:
  - dimension of MU-based syntomic cohomology of k(2) at 2 mod (2,v1,v2,v3)
  - mod (2,v1,v2,v3) syntomic cohomology of k(2)
  - motivic associated graded of TC(k(2)) mod (2,v1,v2,v3)
  - syntomic cohomology of connective Morava K theory at all primes
index:
  - term: syntomic cohomology
    principal: true
  - motivic filtration
  - Adams weight
aliases:
  - $\pi_*\bigl(\operatorname{gr}^*_{\mathrm{mot}}\mathrm{TC}(k(2))_2^\wedge/(2,v_1,v_2,v_3)\bigr)$ · Dimension $32$ and basis bidegrees
  - The $MU$-based syntomic cohomology of connective Morava $K$-theory $k(2)$ modulo $(2,v_1,v_2,v_3)$
kind: Cohomology
crossReferenceTitle: Syntomic cohomology of connective Morava K-theory at height two
---

# Basis modulo $(p,v_1,v_2,v_3)$

## Result

Let $k(2)$ be the connective cover of an $\mathbb E_1$ $\mathrm{MU}$-algebra form of Morava $K(2)$ at a prime $p$, so that $\pi_*k(2)=\mathbb F_p[v_2]$ with $|v_2|=2p^2-2$.

Write $C(R)=\mathrm{gr}^*_{\mathrm{mot}}(\mathrm{TC}(R)^\wedge_p)$ for the associated graded of the $\mathrm{MU}$-based motivic filtration and put $I=(p,v_1,v_2,v_3)$. We form $C(R)/I$ by taking successive cofibers over $\mathrm{gr}^*_{\mathrm{ev}}\mathbb S$ before passing to homotopy groups. In particular we can work at any prime, even $2$, without assuming the existence of a Smith–Toda complex $V(3)$.

With $A=\Lambda_{\mathbb F_p}(\bar\varepsilon_1,\bar\varepsilon_2,\lambda_3)$, we have an isomorphism of bigraded $\Lambda_{\mathbb F_p}(\lambda_3)$-modules

$$
\begin{aligned}
&\pi_*(C(k(2))/I)\\
&\quad\cong A\oplus\partial A\oplus\bigoplus_{S\subseteq\{1,2\}}M_S .
\end{aligned}
$$ {.primary}

Write $\bar\varepsilon_S$ for the product of the $\bar\varepsilon_i$ with $i\in S$ in increasing order, with $\bar\varepsilon_\varnothing=1$. For each $S$, an $\mathbb F_p$-basis of $M_S$ consists of the classes $t^d\bar\varepsilon_S\lambda_3$ with

$$
\begin{gathered}
a_S<d\le a_S+p^3-p^2,\\
a_S=\sum_{i\in S}(p^i-p^{i-1}).
\end{gathered}
$$

The notation $t^d\bar\varepsilon_S\lambda_3$ records detection in the $t$-Bockstein spectral sequence for $\mathrm{TC}^-$ without assuming an action of $t$ on syntomic cohomology. We likewise use the exterior monomials in $A$ as names for basis classes. The theorem specifies only the $\Lambda_{\mathbb F_p}(\lambda_3)$-module structure, with $\lambda_3$ acting trivially on each $M_S$.

For $x\in\pi_s\mathrm{gr}^w$ we write $\|x\|=(s,2w-s)$ for its degree and Adams weight. Bidegrees add in the expressions for the basis classes, with

$$
\begin{aligned}
\|\bar\varepsilon_i\|&=(2p^i-1,-1),\\
\|\lambda_3\|&=(2p^3-1,1),\\
\|\partial\|&=(-1,1),\\
\|t\|&=(-2,0).
\end{aligned}
$$

For example, the only basis classes in the extreme Adams weights are $\bar\varepsilon_1\bar\varepsilon_2$ in weight $-2$ and $\partial\lambda_3$ in weight $2$.

## Details

### Explanation {.explanation}

To see where the summands come from, take the motivic associated graded modulo $I$ of the fiber sequence

$$
\mathrm{TC}\longrightarrow\mathrm{TC}^-
\xrightarrow{\mathrm{can}-\varphi}\mathrm{TP}.
$$

On homotopy groups, a copy of $A$ occurs in both the kernel and the cokernel of $\mathrm{can}-\varphi$. The copy in the kernel accounts for the summand $A$, while the boundary carries the copy in the cokernel to $\partial A$, shifting bidegrees by $(-1,1)$.

To see why the kernel also contains the $M_S$, consider the $t$-Bockstein differentials for $\mathrm{TP}$ whose sources have negative Nygaard filtration and whose targets have positive Nygaard filtration. The sources are absent for $\mathrm{TC}^-$, so the targets survive there but map to zero under $\mathrm{can}$. They also map to zero under $\varphi$ since they have positive Nygaard filtration. For each $S$ these are precisely the $p^3-p^2$ classes in the indicated range of $d$.

The acting class $\lambda_3$ comes from $\pi_*(C(\mathrm{MU})/p)$. On each $M_S$ its action must vanish, since the product of any basis class in $M_S$ with $\lambda_3$ would lie above the largest degree in its Adams weight.

### Example. Three classes in degree ten at $p=2$

At $p=2$ the four ranges of $d$ are $[1,4]$, $[2,5]$, $[3,6]$, and $[4,7]$ for $S=\varnothing,\{1\},\{2\},\{1,2\}$, respectively. Among the $32$ basis classes, those of degree ten are

$$
\begin{aligned}
\|\bar\varepsilon_1\bar\varepsilon_2\|&=(10,-2),\\
\|t^4\bar\varepsilon_1\lambda_3\|&=(10,0),\\
\|t^6\bar\varepsilon_2\lambda_3\|&=(10,0).
\end{aligned}
$$

Since the motivic weight is half the sum of the two coordinates, the first class has motivic weight $4$ and the other two have motivic weight $5$.

The only other repeated bidegrees are $(12,0)$ and $(14,0)$. In the last two lines, replacing the exponents $(4,6)$ of $t$ by $(3,5)$ gives the pair in degree $12$, and replacing them by $(2,4)$ gives the pair in degree $14$.

### Reduction to $\mathbb F_p$ {.paragraph}

The target of reduction has an exterior basis on $\partial,\bar\varepsilon_1,\bar\varepsilon_2,\bar\varepsilon_3$. At the step of killing $v_i$, the class $\bar\varepsilon_i$ has $v_i$-boundary $1$. Its image under further reduction retains the same name. For $e=0,1$ and $S\subseteq\{1,2\}$, the map is given by

$$
\begin{aligned}
\pi_*(C(k(2))/I)&\longrightarrow\pi_*(C(\mathbb F_p)/I)\\
\partial^e\bar\varepsilon_S&\longmapsto\partial^e\bar\varepsilon_S\\
\partial^e\bar\varepsilon_S\lambda_3&\longmapsto 0\\
t^d\bar\varepsilon_S\lambda_3&\longmapsto 0 .
\end{aligned}
$$

Thus the image is spanned by the eight monomials that omit $\bar\varepsilon_3$.

In the motivic associated graded of $\mathrm{THH}(\mathbb F_p)$ modulo $I$, we can express the trace classes $\bar\varepsilon_i$ in terms of the classes $\varepsilon_i$ induced by the unit of $\mathrm{THH}$. Writing $\mu$ for Bökstedt’s class in degree two, we have for $1\le i\le3$

$$
\bar\varepsilon_i=\varepsilon_i-\mu^{p^i-p^{i-1}}\varepsilon_{i-1}.
$$

Here $\varepsilon_0$ comes from reduction modulo $p$. Since the circle operator satisfies $\sigma(\varepsilon_i)=\mu^{p^i}$, the two terms have the same image under $\sigma$, giving $\sigma(\bar\varepsilon_i)=0$.

### Restoring $v_3$ {.paragraph}

If we reduce only modulo $J=(p,v_1,v_2)$, then $v_3^j\cdot1$ is nonzero in $\pi_*(C(k(2))/J)$ for every $j\ge0$, in bidegree $(j(2p^3-2),0)$. With a further argument, Angelini-Knoll, Hahn, and Wilson also prove that $L_{T(3)}K(k(2))\ne0$.

### Explanation {.explanation}

In the $v_3$-Bockstein spectral sequence

$$
\begin{aligned}
&\pi_*(C(k(2))/I)[v_3]\\
&\qquad\Longrightarrow\pi_*(C(k(2))/J),
\end{aligned}
$$

a differential lowers degree by one and raises Adams weight by one. A class hitting $v_3\cdot1$ would therefore have bidegree $(2p^3-1,-1)$. In $A\oplus\partial A$ the weight $-1$ classes $\bar\varepsilon_1$, $\bar\varepsilon_2$, and $\partial\bar\varepsilon_1\bar\varepsilon_2$ have smaller degree, while $\bar\varepsilon_1\bar\varepsilon_2\lambda_3$ has larger degree. Among the $M_S$ only $M_{\{1,2\}}$ has weight $-1$, and solving for $d$ gives just one possible source,

$$
t^{p^2+p-1}\bar\varepsilon_1\bar\varepsilon_2\lambda_3 .
$$

To rule out this differential, Angelini-Knoll, Hahn, and Wilson detect $v_3\cdot1$ by mapping to the fiber of the circle operator on $\mathrm{THH}$. By $v_3$-linearity this also rules out a first Bockstein hitting any higher power. For a later Bockstein hitting a power of $v_3$, the source would still have degree at least $4p^3-3$ after we divide out all powers of $v_3$. No basis class has degree that high.

## Sources

- [Angelini-Knoll, Hahn, and Wilson · Syntomic cohomology of Morava K-theory (preprint, 2025)](https://arxiv.org/pdf/2410.07048v2) — Definition 1.2.1, Figure 1.2.1, §§2.1.1, 2.4.1, and 3.1, Definitions 2.4.12, 3.2.4, and 3.5.1, Propositions 3.5.2, 3.5.4, and 3.5.6, and Theorems 3.5.7, 4.4.3, and 4.4.6.
- [Angelini-Knoll and Bayındır · On the integral algebraic K-theory of Morava K-theory (preprint, 2026)](https://arxiv.org/pdf/2607.21567v1) — Definitions 8.7–8.8, Proposition 8.12, Theorem 8.13, Remark 8.15, and Proposition 8.21. The bidegrees here follow Theorem 8.13, which resolves two misprints in Theorem 3.5.7 for $\lambda_3$ and $\bar\varepsilon_i$.
