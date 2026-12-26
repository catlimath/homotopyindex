---
kind: Power operations
objects:
  - mu
  - bcp
  - cp
index:
  - isogeny
names:
  - Total power operation on MU coefficients
  - Cyclic powers of projective spaces in complex bordism
  - name: Cyclic square of CP1 in MU
    heading: Example. The projective line at $p=2$
title: Powers of bordism classes at prime order
---

# Powers of bordism classes at prime order

## Result

Let $p$ be prime and $R=\mathrm{MU}^*(\mathrm{pt})$. Modulo [transfers](#reference/mu-power-operations?at=mu-power-sums), $P_{C_p}$ induces a ring homomorphism
$$
\Psi\colon R\longrightarrow R[[t]]/(\langle p\rangle_F(t)),
$$
where $t$ represents $z=c_1^{\mathrm{MU}}(\eta)$ for the standard character of $C_p$.

If $B(t)\in R[[t]]$ represents $\Psi(a)$ for $a\in R^{2q}$, then
$$
P_{C_p}(a)=B(z)+\frac{a^p-B(0)}{p}\,\langle p\rangle_F(z)
\in\mathrm{MU}^{2pq}(BC_p).
$$ {.primary}

## Details

### Explanation {.explanation}

In $\mathrm{MU}^*(BC_p)=R[[t]]/([p]_F(t))$, where $t\mapsto z$, we have $z\langle p\rangle_F(z)=0$. Thus $P_{C_p}(a)-B(z)$ is a constant multiple of the transfer. Restriction to the basepoint gives $a^p-B(0)$ on the left and the same multiple of $p$ on the right.

### The isogeny {.paragraph}

Write $\Psi_*F$ for the formal group law obtained by applying $\Psi$ to the coefficients of $F$. Modulo transfers, the [power of the universal coordinate](#reference/mu-power-operations?at=mu-cyclic-power) is an isogeny $g\colon F\to\Psi_*F$,
$$
\begin{aligned}
g(x)&=\prod_{j=0}^{p-1}\bigl(x+_{\mathrm{MU}}[j]_F(z)\bigr),\\
g(x+_{\mathrm{MU}}y)&=g(x)+_{\Psi_*F}g(y).
\end{aligned}
$$ {.computation}
Comparing coefficients determines $\Psi_*F$ recursively, and hence $\Psi$, since the coefficients of $F$ generate $R$.

### Explanation {.explanation}

The second identity follows by applying $P_{C_p}$ to $c_1^{\mathrm{MU}}(L\otimes M)$ modulo transfers. In the coefficient of $x^iy^j$ on the right, the corresponding coefficient of $\Psi_*F$ occurs with factor $w^{i+j}$, where $w=g'(0)$. The remaining terms involve only lower degrees.

We can cancel $w$ here. Indeed $z$ is a non-zero-divisor modulo transfers since $\langle p\rangle_F(0)=p$ and $R$ is torsion-free. Each $[j]_F(z)$ for $0<j<p$ is $z$ times a unit, since an integral linear combination of $[j]_F(t)/t$ and $[p]_F(t)/t$ has constant term $1$.

### Projective spaces {.paragraph}

For $b_d=[\mathbb{CP}^d]$ the recursion takes the form
$$
g'(x)\sum_{d\ge0}\Psi(b_d)g(x)^d
=g'(0)\sum_{d\ge0} b_d x^d.
$$

### Explanation {.explanation}

Pulling back the invariant differential of $\Psi_*F$ along $g$ gives $g'(0)$ times the invariant differential $\sum b_d x^d\,dx$ of $F$. The coefficient of $x^d$ on the left involves $g'(0)^{d+1}\Psi(b_d)$ and terms in $\Psi(b_j)$ for $j<d$.

### Example. The projective line at $p=2$

Write $b=[\mathbb{CP}^1]$ and $A(t)=\partial_1 F(0,t)$. Since $g(x)=zx+A(z)x^2+\cdots$, comparing coefficients of $x$ in the recursion gives $z^2\Psi(b)=zb-2A(z)$. The full power is
$$
P_{C_2}(b)=
\left.\frac{tb-2A(t)+(1-bt)\langle 2\rangle_F(t)}{t^2}\right|_{t=z}.
$$

The division takes place in $R[[t]]$ before setting $t=z$. Since the numerator begins with $b^2t^2$, the quotient already has the required constant term $b^2$.

### Explanation {.explanation}

Writing $x+_{\mathrm{MU}}y=x+y-bxy+c(x^2y+xy^2)+\cdots$, we have $A(t)=1-bt+ct^2+\cdots$ and $\langle2\rangle_F(t)=2-bt+2ct^2+\cdots$. Adding $(1-bt)\langle2\rangle_F(t)$ to $tb-2A(t)$ cancels the constant and linear terms and leaves quadratic term $b^2t^2$. After division by $t^2$, the resulting series represents $\Psi(b)$ since $z$ is a non-zero-divisor modulo transfers.

## Sources

- [Quillen · Elementary proofs of some results of cobordism theory using Steenrod operations (1971)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/QuillenElem.pdf#page=19) — Corollary 5.2 for generation by the coefficients of $F$.
- [Lawson · Secondary power operations and the Brown–Peterson spectrum at the prime 2 (2018)](https://annals.math.princeton.edu/wp-content/uploads/annals-v188-n2-p03-p.pdf#page=57) — Appendix A, Proposition A.0.1 and (A.1)–(A.2).
- [Senger · The Brown–Peterson spectrum is not $\mathbb E_{2(p^2+2)}$ at odd primes (2024)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/senger24.pdf#page=8) — §2.2, Fact 2.7, Proposition 2.9, Lemma 2.11, and the proof of Proposition 2.14 for the isogeny and logarithmic derivatives.
- [Hopkins and Lawson · Strictly commutative complex orientation theory (2018)](https://arxiv.org/pdf/1603.00047#page=21) — proof of Proposition 28 for detection by restriction and the transfer quotient. The lift formula and the projective line calculation are deductions here.
