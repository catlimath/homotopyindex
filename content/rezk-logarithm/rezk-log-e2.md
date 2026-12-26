---
kind: Operations
objects: [en, bsigma]
related: [e2-p2-trace-norm, e2-p2-power]
names:
  - Rezk logarithm at height two
  - name: Rezk logarithm on S^2
    heading: Example. $S^2$ and $S^4$ at $p=2$
  - name: Rezk logarithm on S2
    heading: Example. $S^2$ and $S^4$ at $p=2$
  - name: Rezk logarithm on S^4
    heading: Example. $S^2$ and $S^4$ at $p=2$
  - Rezk logarithm in E2 cohomology
  - name: Rezk logarithm on coefficients of height two Morava E theory at p=2
    heading: Rezk’s model at $p=2$
  - name: Hecke operators at height two
    heading: The action on homotopy groups
  - name: Rezk logarithm on pi2 of E2
    heading: Example. $S^2$ and $S^4$ at $p=2$
  - name: Rezk logarithm on spheres at height two
    heading: Example. $S^2$ and $S^4$ at $p=2$
  - name: Rezk logarithm on scalars
    heading: Example. The unit $3$ at heights one and two
  - name: Rezk logarithm of 3
    heading: Example. The unit $3$ at heights one and two
index:
  - Rezk logarithm
  - multiplicative norm
---

# Height two

## Result

At height two, the $p+1$ lines in $\mathbb F_p^2$ give a norm and the whole plane gives the operation $\psi_{\mathbb G[p]}$ associated to the full $p$-torsion.

Let $E=E_2$ at $p$, with formal group $\mathbb G$, and let $X$ be a finite CW complex. If $E^0(X)$ is $p$-torsion-free and $x\in E^0(X)^\times$, then
$$\begin{aligned}
\ell_{2,p}(x)&=\frac1p\log\left(\frac{x^p\,\psi_{\mathbb G[p]}(x)}{N_p(x)}\right),\\
N_p(x)&=\prod_{\substack{A\le\mathbb F_p^2\\\dim A=1}}\psi_A(x).
\end{aligned}$$ {.primary}

**Subgroups of order $p$.** The norm $N_p(x)$ is the determinant of multiplication by $P_p(x)$, where $P_p$ is the power operation modulo transfers
$$P_p\colon E^0(X)\longrightarrow E^0(X)\otimes_{E_0}\big(E^0(B\Sigma_p)/I\big).$$
Here $I$ is the transfer ideal and the [target is free of rank $p+1$](#reference/cohomology-symmetric-groups?at=en-sym-prime-full-ring) over $E^0(X)$.

**The full $p$-torsion.** The operation $\psi_{\mathbb G[p]}$ is the power operation of degree $p^2$ modulo transfers evaluated at $\mathbb G[p]$. Cyclic subgroups of order $p^2$ do not occur in the formula.

## Details

### The action on homotopy groups

For $f\in\pi_{2k}E=\widetilde E^0(S^{2k})$ with $k>0$, the norm reduces to a trace, since $N_p(1+f)=1+\operatorname{Tr}(P_p(f))$. In terms of the [Hecke operators](#reference/rezk-logarithm?at=rezk-log-morava&heading=Hecke+operators+and+the+action+on+homotopy+groups),
$$\begin{aligned}
\ell_{2,p}(1+f)&=f-T_{1,p}(f)+pT_{2,p}(f)\\
&=f-\frac1p\operatorname{Tr}(P_p(f))+\frac1p\psi_{\mathbb G[p]}(f).
\end{aligned}$$ {.computation}

### Rezk’s model at $p=2$

For Rezk’s curve $y^2+axy+y=x^3$ we have $E_0=\mathbb Z_2[[a]]$ and the [power operation modulo transfers](#reference/height-two-power-operations?at=e2-p2-power) is given by
$$\begin{aligned}
P_2\colon E_0&\longrightarrow E_0[d]/(d^3-ad-2)\\
a&\longmapsto a^2+3d-ad^2.
\end{aligned}$$
On $E_0$ we have $\psi_{\mathbb G[2]}(x)=x$. Writing $N_2(x)$ for the [determinant of multiplication by $P_2(x)$](#reference/height-two-power-operations?at=e2-p2-trace-norm) in the basis $1,d,d^2$, we obtain
$$\ell_{2,2}(x)=\frac12\log\left(\frac{x^3}{N_2(x)}\right),\qquad x\in E_0^\times.$$
Since $N_2(x)\equiv x^3\bmod 2$, the quotient belongs to $1+2E_0$.

### The norm and the numerator {.explanation}

Over a splitting field of $d^3-ad-2$ in characteristic zero, the three roots correspond to the three subgroups of order $2$. The determinant is the product of the values of $P_2(x)$ at these roots. The operation associated to the full $2$-torsion fixes $a$ and is continuous, so it fixes every element of $\mathbb Z_2[[a]]$.

### Example. The unit $3$ at heights one and two

For every $t\in\mathbb Z_2^\times$, $P_2(t)=t$ and $N_2(t)=t^3$. In particular,
$$\begin{aligned}
\mathrm{KU}_2^\wedge\colon\quad\ell_{1,2}(3)&=\tfrac12\log(3)\ne0,\\
E_2\colon\quad\ell_{2,2}(3)&=\tfrac12\log(3^3/27)=0.
\end{aligned}$$
Here $\log(3)=\log(-3)=\log(1-4)\equiv -4\bmod 8$.

### Example. The unit $1+a$

Although $(1+a)|_{a=0}=1$, we have $P_2(1+a)|_{a=0}=1+3d$ with $d^3=2$. Hence
$$N_2(1+a)\big|_{a=0}=\det\begin{pmatrix}1&0&6\\3&1&0\\0&3&1\end{pmatrix}=55.$$
Since $\log(55)=\log(1-56)\equiv-56\bmod 16$, the constant term is
$$\ell_{2,2}(1+a)\big|_{a=0}=-\tfrac12\log(55)\equiv 4\bmod 8.$$

### Example. $S^2$ and $S^4$ at $p=2$

In Rezk’s model over $E_0=\mathbb Z_2[[a]]$, let $b\in\pi_2 E$ be the restriction of [Rezk’s coordinate $u=X/Y$](#reference/height-two-power-operations?at=e2-p2-coordinate) to $\mathbb{CP}^1$, and let $b^2\in\pi_4 E$ denote its external square. The operation $\psi_{\mathbb G[2]}$ fixes $E_0$ and acts nontrivially on $b$ and $b^2$.
$$\begin{array}{c|ccc}
f & \operatorname{Tr}(P_2(f)) & \psi_{\mathbb G[2]}(f) & \ell_{2,2}(1+f)\\ \hline
b & 0 & -2b & 0\\
a^2b & 2(a^3-27)b & -2a^2b & (27-a^3)b\\
b^2 & 2ab^2 & 4b^2 & (3-a)b^2
\end{array}$$
Under the identification $\pi_2\mathrm{gl}_1 E\cong\pi_2 E$, the logarithm kills $b$ but sends $a^2b$ to a generator, since $27-a^3$ is a unit in $\mathbb Z_2[[a]]$. In particular, the logarithm on $\pi_2$ is not $E_0$-linear.

### The two isogenies {.explanation}

Restricting $P_2(u)=-du+O(u^2)$ to $S^2$ gives $P_2(b)=-db$. The second isogeny in the quotient by the full $2$-torsion has parameter $d'=a-d^2$. Hence $\psi_{\mathbb G[2]}(b)=dd'b=-2b$. On the external square this gives $P_2(b^2)=d^2 b^2$ and $\psi_{\mathbb G[2]}(b^2)=4b^2$. In the cubic algebra, $\operatorname{Tr}(d)=0$ and $\operatorname{Tr}(d^2)=2a$.

For $c\in E_0$, we have $P_2(cb)=-dP_2(c)b$ and $\psi_{\mathbb G[2]}(cb)=-2cb$. The term $\tfrac12\psi_{\mathbb G[2]}(cb)$ cancels $cb$, giving
$$\ell_{2,2}(1+cb)=\tfrac12\operatorname{Tr}\big(dP_2(c)\big)b.$$
For $c=a^2$, reduction modulo $d^3-ad-2$ gives
$$\begin{aligned}
dP_2(a^2)&=d(a^2+3d-ad^2)^2\\
&=18-2a^3-3ad+2a^2d^2.
\end{aligned}$$
Its trace is $3(18-2a^3)+4a^3=2(27-a^3)$.

## Sources

- [Rezk · Elliptic cohomology and elliptic curves, Felix Klein lectures (2015)](https://www.rezk.web.illinois.edu/felix-klein-lectures-notes.pdf#page=42) — §5.29 for both operations, the norm, and the action on spheres. The operators denoted there by $T_p$ and $T_{p^2}$ are $T_{1,p}$ and $T_{2,p}$ here.
- [Rezk · Power operations for Morava $E$-theory of height 2 at the prime 2 (preprint, 2008)](https://arxiv.org/pdf/0812.1320v1) — §§2.3–2.4, 2.7–2.8, and 3–4 for $\Psi$, the norm, the formula for $P(a)$, and the logarithm. The sphere values follow from the linear term of the isogeny in §3 and the substitution $d^\prime=a-d^2$ on pp. 6–7. The value on $a^2b$ follows by taking the trace in this cubic algebra. The coefficient evaluations use the indicated determinants.
- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2#page=5) — Theorem 1.11 specialized to height two at the prime 2.
