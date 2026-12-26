---
title: 'Rezk’s $K(1)$-local logarithm on the units of $KU_p^0(X)$'
group: Height one and the image of J
keywords: 'Rezk logarithm K(1) units gl1 KU p-adic Adams operation logarithm formula'
objects: [ku-periodic, ku-p-complete, kn]
alsoIn: [operations]
related: [ku-p-complete-strict-units, ku-p-adams-bott]
legacy: proposal
names:
  - K(1)-local logarithm on KU units
  - Rezk logarithm at height one
  - name: Rezk logarithm on CP^2
    heading: Example. Two units on $\mathbb{CP}^2$
  - name: Rezk logarithm on CP infinity
    heading: Power series on $\mathbb{CP}^\infty$
  - name: Rezk logarithm on a Moore space
    heading: Example. A Moore space
  - name: Rezk logarithm on CP2
    heading: Example. Two units on $\mathbb{CP}^2$
  - name: Rezk logarithm on pi2 of KU
    heading: Homotopy groups in positive degrees
  - name: Rezk logarithm on spheres at height one
    heading: Homotopy groups in positive degrees
  - name: Rezk logarithm on the Bott class
    heading: Homotopy groups in positive degrees
  - name: Rezk logarithm on the K(1)-local sphere
    heading: Example. The $K(1)$-local sphere
  - name: Rezk logarithm on line bundles
    heading: Example. Line bundles and scalars
index:
  - term: Rezk logarithm
    principal: true
  - theta operation
  - Adams operations
  - spectrum of units
---

# The logarithm in $\mathrm{KU}_p^\wedge$

## Result

Let $E=\mathrm{KU}_p^\wedge$ and $X$ be a finite CW complex. If $E^0(X)$ is $p$-torsion-free, then
$$\begin{aligned}
\ell_{1,p}\colon E^0(X)^\times&\longrightarrow E^0(X)\\
x&\longmapsto\frac{1}{p}\log\left(\frac{x^p}{\psi^p(x)}\right).
\end{aligned}$$ {.primary}
Here $\psi^p$ is the [Adams operation](#reference/k-theory-adams-operations?at=ku-adams-bundles). The congruence $\psi^p(x)\equiv x^p\bmod p$ ensures that the $p$-adic logarithm converges.

If $x-1$ is nilpotent, the formula can also be written in terms of the [ordinary logarithm](#reference/rezk-logarithm?at=rezk-log-units&heading=Example.+The+ordinary+rational+logarithm). In $E^0(X)[1/p]$ we have
$$\ell_{1,p}(x)=\left(1-\frac{\psi^p}{p}\right)\log x.$$ {.computation}

## Details

### Example. Two units on $\mathbb{CP}^2$

Let $L$ be the tautological line bundle and $t=[L]-1$, so that $(\mathrm{KU}_p^\wedge)^0(\mathbb{CP}^2)=\mathbb Z_p[t]/(t^3)$. The two units below agree on $\mathbb{CP}^1$. The middle column is computed in $E^0(\mathbb{CP}^2)[1/p]$.
$$\begin{array}{c|cc}
x & \log x & \ell_{1,p}(x)\\ \hline
1+t & t-\tfrac12t^2 & 0\\
1+t+t^2 & t+\tfrac12t^2 & (1-p)t^2
\end{array}$$
The second unit factors as $(1+t)(1+t^2)$. The Adams operation sends $1+t$ to $(1+t)^p$ and $t^2$ to $p^2t^2$.

### Power series on $\mathbb{CP}^\infty$ {.explanation}

With $t=[L]-1$ on $\mathbb{CP}^\infty$, we have $E^0(\mathbb{CP}^\infty)=\mathbb Z_p[[t]]$ and $\psi^p(t)=(1+t)^p-1$. Applying the formula on each finite projective space gives, for $F(t)\in\mathbb Z_p[[t]]^\times$,
$$\ell_{1,p}(F(t))=\frac1p\log\left(\frac{F(t)^p}{F((1+t)^p-1)}\right).$$
For $F(t)=1+at+bt^2+\cdots$, reduction modulo $t^3$ gives the calculation on $\mathbb{CP}^2$,
$$\ell_{1,p}(F(t))\equiv (1-p)\left(b-\tfrac{a(a-1)}2\right)t^2\pmod{t^3}.$$

### Example. Line bundles and scalars

For a complex line bundle $L$ and $r\in\mathbb Z_p^\times$,
$$\ell_{1,p}([L])=0,\qquad \ell_{1,p}(r)=\frac1p\log(r^{p-1}).$$
Indeed, $\psi^p([L])=[L]^p$ and $\psi^p(r)=r$. Pullback from $\mathbb{CP}^\infty$ gives $\ell_{1,p}([L])=0$ even when $E^0(X)$ has $p$-torsion. At $p=2$, the logarithm kills $-1$, although $-1$ is not a [strict unit](#reference/strict-units?at=ku-p-complete-strict-units) of $\mathrm{KU}_2^\wedge$.

### Example. The $K(1)$-local sphere

For $R=L_{K(1)}\mathbb S$ at an odd prime, $\pi_0 R=\mathbb Z_p$ and $\ell_{1,p}(r)=p^{-1}\log(r^{p-1})$ for $r\in\mathbb Z_p^\times$, just as in $\mathrm{KU}_p^\wedge$. At $p=2$,
$$\begin{aligned}
\pi_0R&=\mathbb Z_2[\varepsilon]/(2\varepsilon,\varepsilon^2),\\
\ell_{1,2}(r+d\varepsilon)&=\tfrac12\log(r)+\tfrac{r-1}{2}\varepsilon
\end{aligned}$$
for $r\in\mathbb Z_2^\times$ and $d\in\mathbb F_2$. In particular, $\ell_{1,2}(-1)=\varepsilon$ and $\ell_{1,2}(1+\varepsilon)=0$. Both values map to zero in $\mathrm{KU}_2^\wedge$.

### Homotopy groups in positive degrees

Let $u\in\pi_2 E$ be the Bott class of $E=\mathrm{KU}_p^\wedge$. On $S^{2j}$, for $j\ge1$ and $a\in\mathbb Z_p$,
$$\ell_{1,p}(1+au^j)=(1-p^{j-1})au^j.$$ {.computation}
Indeed, $s=au^j\in\widetilde E^0(S^{2j})$ satisfies $s^2=0$ and $\psi^p(s)=p^j s$. The logarithm kills $u$ and induces an isomorphism on $\pi_{2j}$ for $j\ge2$.

### Example. A Moore space

Let $M$ be the cofiber of $p\colon S^3\to S^3$ and $q\colon M\to S^4$ the collapse map. The class $s=q^*(u^2)$ generates $\widetilde E^0(M)\cong\mathbb Z/p$. Since $ps=s^2=0$ and $\psi^p(s)=p^2s$,
$$(1+s)^p=\psi^p(1+s)=1.$$
The ratio $x^p/\psi^p(x)$ is therefore $1$ for $x=1+s$, yet pulling back the calculation on $S^4$ gives
$$\ell_{1,p}(1+s)=q^*((1-p)u^2)=s\ne0.$$

### The formula with $p$-torsion

For any finite CW complex $X$ and unit $x\in E^0(X)^\times$,
$$\ell_{1,p}(x)=\sum_{j\ge1}(-1)^j\frac{p^{j-1}}{j}\left(\frac{\theta(x)}{x^p}\right)^j.$$
Here $\theta$ is the canonical power operation satisfying $\psi^p(x)=x^p+p\theta(x)$. With $p$-torsion this identity alone need not determine $\theta(x)$.

### Computing $\theta$ by pullback {.explanation}

If $x=f^*y$ for a map $f\colon X\to Y$ with $E^0(Y)$ free of $p$-torsion, then
$$\theta(x)=f^*\left(\frac{\psi^p(y)-y^p}{p}\right).$$
For example, $\theta(1+u^2)=(p-1)u^2$ on $S^4$. On the Moore space above we get $\theta(1+s)=-s$, and only the first term in the series contributes.

## Sources

- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation](https://arxiv.org/html/math/0407022v2) — §1.5 for units on spheres, §1.8 and Theorem 1.9 for the integral series, and §1.12 for the ordinary logarithm and Hecke operators. The formula on $\mathbb{CP}^\infty$ follows by restriction to finite skeleta. The comparison on $\mathbb{CP}^2$ follows by expanding $\log(1+z)=z-z^2/2$ for $z^3=0$ and using $\psi^p(t)=(1+t)^p-1$. The sphere and Moore space calculations use external products and pullback along $q$, respectively.
- [Carmeli–Yuan · Higher semiadditive Grothendieck–Witt theory and the $K(1)$-local sphere (2023)](https://curis.ku.dk/ws/files/382506071/HIGHER_SEMIADDITIVE.pdf#page=44) — Theorem 5.5.1 for the sphere. The two values at $p=2$ follow by substitution.
