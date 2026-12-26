---
title: KU_*KU · Integral cooperations before completion
display: $\mathrm{KU}_*\mathrm{KU}$ · Integral cooperations
kind: Cooperations
browse: operations
objects:
  - ku-periodic
aliases:
  - KU_*KU
  - KU_0 KU
  - pi_0(KU smash KU)
  - K-theory cooperations
  - complex K-theory cooperations algebra
  - numerical Laurent polynomials
  - Adams Harris Switzer
  - isomorphisms of the multiplicative formal group law
  - basis of periodic KU cooperations modulo a prime
related:
  - ku-completed-cooperations
  - ku-snaith-bott-inversion
  - ku-p-adams-bott
names:
  - KU_0 KU
  - pi_0(KU smash KU)
  - Integral KU cooperations
  - Numerical Laurent polynomials for KU_0 KU
  - name: universal multiplicative formal group automorphism in KU cooperations
    heading: Automorphisms of the multiplicative formal group
  - name: Integrality test for KU cooperations
    heading: Test for integrality
  - name: line bundle map to KU cooperations
    heading: The line bundle map
  - name: multiplicative formal group automorphisms modulo p
    heading: Example. Equal linear terms over $\mathbb F_p$
index:
  - term: numerical polynomials
    principal: true
  - multiplicative formal group
  - Hopf algebroid
  - p-adic units
---

# The integral ring

## Result

For the Bott generator $\beta\in\mathrm{KU}_2$, let $u=\beta\otimes 1$, $v=1\otimes\beta$, and $w=v/u$. Rationalization identifies $\pi_*(\mathrm{KU}\otimes\mathrm{KU})$ with the following subring of $\mathbb Q[u^{\pm1},v^{\pm1}]$.

$$
\begin{aligned}
\mathrm{KU}_*\mathrm{KU}&=\mathrm{KU}_0\mathrm{KU}[u^{\pm1}],\\
\mathrm{KU}_0\mathrm{KU}&=\operatorname{Int}(\mathbb Z)[w^{-1}],\\
\operatorname{Int}(\mathbb Z)&=\{P\in\mathbb Q[w]\mid P(\mathbb Z)\subseteq\mathbb Z\}.
\end{aligned}
$$ {.primary}

The degree-zero elements are called *stably numerical polynomials*. Degree $2d$ is $u^d\mathrm{KU}_0\mathrm{KU}$ for $d\in\mathbb Z$, and the odd groups vanish.

## Details

### Test for integrality {.paragraph}

A rational Laurent polynomial $f\in\mathbb Q[w^{\pm1}]$ belongs to $\mathrm{KU}_0\mathrm{KU}$ precisely when, for every nonzero integer $k$,

$$
f(k)\in\mathbb Z[1/k].
$$ {.computation}

Equivalently, some $w^m f(w)$ with $m\geq 0$ is an integral linear combination of the binomial polynomials $\binom wi$, $i\geq 0$. These form a $\mathbb Z$-basis of $\operatorname{Int}(\mathbb Z)$. After inversion the $w^{-m}\binom wi$ span with relations such as $w^{-1}\binom w1=\binom w0$.

### Explanation {.explanation}

Adams's calculation by Bott stabilization gives the binomials as generators over $\mathbb Z[u^{\pm1},v^{\pm1}]$. Since $\binom ki$ is integral and $k$ is invertible in $\mathbb Z[1/k]$, all stably numerical polynomials pass the test.

Conversely, suppose the test holds. Choose $N\geq 0$ with $P=w^Nf\in\mathbb Q[w]$ and a common denominator $D$ of its coefficients. Take $M\geq 1$ at least as large as every prime exponent in $D$. For $k\ne 0$, the denominator of $P(k)$ divides $D$ and has only prime factors dividing $k$. Hence $k^M P(k)$ is integral. At zero the product vanishes. Thus $w^M P(w)$ is integer-valued. Its coefficient of $\binom wi$ in the Newton expansion is its $i$th forward difference at zero, an integer.

### Example. A denominator of $24$

The polynomial $f(w)=(w^2-1)/24$ lies in $\mathrm{KU}_0\mathrm{KU}$. Indeed, $8\mid k^2-1$ for odd $k$, and $3\mid k^2-1$ when $3\nmid k$. The value $f(3)=1/3$ is allowed. Multiplying by $w^3$ gives the binomial expansion

$$
w^3 f(w)=\binom w2+6\binom w3+10\binom w4+5\binom w5.
$$

### The line bundle map {.paragraph}

For the tautological line bundle $L$ on $\mathbb{CP}^\infty$, let $b_i\in\mathrm{KU}_0(\mathbb{CP}^\infty)$ be dual to $([L]-1)^i$ for $i\geq 0$. With multiplication induced by tensoring lines, the map representing $[L]$ gives

$$
\begin{aligned}
\mathrm{KU}_*(\mathbb{CP}^\infty)&\longrightarrow\mathrm{KU}_*\mathrm{KU}\\
\beta&\longmapsto u\\
b_i&\longmapsto\binom wi .
\end{aligned}
$$

This identifies $\mathrm{KU}_*\mathrm{KU}$ with $\mathrm{KU}_*(\mathbb{CP}^\infty)[b_1^{-1}]$.

### Explanation {.explanation}

For $k>0$, [pairing](#reference/ku-cooperations?at=ku-cooperation-adams) the image of $b_i$ with $\psi^k\colon\mathrm{KU}\to\mathrm{KU}[1/k]$ gives the coefficient of $([L]-1)^i$ in $[L]^k$, namely $\binom ki$. These values determine a rational Laurent polynomial. Thus the image before inversion is $\operatorname{Int}(\mathbb Z)[u^{\pm1}]$, and $b_1$ maps to $w$.

### Automorphisms of the multiplicative formal group {.paragraph}

In the coordinate $t=[L]-1$ the formal group law is $s+t+st$. For any commutative ring $A$, ring maps $\varphi\colon\mathrm{KU}_0\mathrm{KU}\to A$ correspond bijectively to automorphisms of this law over $A$. The universal automorphism is

$$
(1+t)^w-1=\sum_{i\geq 1}\binom wi t^i.
$$

Its specialization has $i$th coefficient $\varphi\bigl(\binom wi\bigr)$, so no division by $i!$ in $A$ is needed. The [coproduct](#reference/ku-cooperations?at=ku-cooperation-structure) represents composition.

### Explanation {.explanation}

For $B(t)=(1+t)^w$, comparing coefficients of $s^it^j$ in $B(s)B(t)=B(s+t+st)$ gives the multiplication table of the binomial basis. For $h(t)\in tA[[t]]$, sending the basis elements to the coefficients of $1+h(t)$ defines a ring map from $\operatorname{Int}(\mathbb Z)$ precisely when $h$ is an endomorphism. Inverting $w$ requires $h'(0)$ to be a unit, exactly the condition for $h$ to be invertible. The identity $((1+t)^x)^y=(1+t)^{xy}$ holds coefficientwise in $\mathbb Q[x,y]$ before specialization. Thus composition induces the substitution $w\mapsto xy$ on every $\binom wi$.

### Example. Equal linear terms over $\mathbb F_p$

Evaluation at $1$ and $1+p$ followed by reduction modulo $p$ gives $t$ and $t+t^p+t^{p+1}$, respectively. Both maps send $w$ to $1$, but they send $\binom wp$ to $0$ and $1$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH.pdf#page=107) — Part II, Theorem 13.4, Lemmas 13.5–13.8, and proof of Theorem 13.4.
- [Clarke · $p$-adic analysis and operations in $K$-theory (1987)](https://www.numdam.org/article/GAU_1986-1987__14__A7_0.pdf#page=3) — pp. 1–2, numerical polynomials and the difference table for $(w^5-w^3)/24$.
- [Khorami · A universal coefficient theorem for twisted $K$-theory (preprint, 2010)](https://arxiv.org/pdf/1001.4790#page=6) — §2, the calculation following Theorem 2.3 and the proof of Lemma 2.4.
- [Hopkins · Complex Oriented Cohomology Theories and the Language of Stacks (1999)](https://ncatlab.org/nlab/files/HopkinsComplexOrientedCohomology.pdf#page=24) — MIT course notes, §7, Proposition 7.6 and the preceding calculation, with $x=1-[L]=-t$. The example follows by reducing the two series.
