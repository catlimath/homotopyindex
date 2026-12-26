---
kind: Operations
objects: [en, bsigma]
related: [hkr-general, en-sym-prime-full-ring, rezk-log-e2]
names:
  - Rezk logarithm in Morava E theory
  - Rezk logarithm at arbitrary height
  - name: Hecke operators in Morava E theory
    heading: Hecke operators and the action on homotopy groups
  - name: Rezk logarithm on homotopy groups of Morava E theory
    heading: Hecke operators and the action on homotopy groups
index:
  - term: Rezk logarithm
    principal: true
  - term: Hecke operators
    principal: true
  - power operations
  - finite subgroups of a formal group
---

# The logarithm in $E_n$

## Result

For Morava $E$-theory $E=E_n$ at $p$, the analogue of the [formula in $\mathrm{KU}_p^\wedge$](#reference/rezk-logarithm?at=k1-rezk-log) involves a power operation $\psi_A$ for each subspace $A\le\mathbb F_p^n$.

Let $X$ be a finite CW complex with $E^0(X)$ free of $p$-torsion. For $x\in E^0(X)^\times$,
$$\begin{aligned}
\ell_{n,p}(x)&=\frac1p\log\left(\prod_{A\le\mathbb F_p^n}\psi_A(x)^{c_{\dim A}}\right),\\
c_j&=(-1)^jp^{(j-1)(j-2)/2}.
\end{aligned}$$ {.primary}
Over the ring $D_1$ of full Drinfeld level-$p$ structures, $A$ specifies a subgroup of the formal group of $E$. The associated operation $\psi_A$ takes values in $D_1\otimes_{E_0}E^0(X)$ and the product lies in $1+pE^0(X)$.

The zero subspace contributes $x^p$, each line contributes $\psi_A(x)^{-1}$, and each plane contributes $\psi_A(x)$. In $\mathrm{KU}_p^\wedge$ there is just one line, so the product is $x^p/\psi^p(x)$.

## Details

### The power operations and the level structure {.explanation}

If $\dim A=j$, the corresponding subgroup has order $p^j$. Evaluating the power operation of degree $p^j$ modulo transfers at this subgroup gives
$$\psi_A\colon E^0(X)\longrightarrow D_1\otimes_{E_0}E^0(X).$$
For $A=0$ this is the extension of scalars $x\mapsto 1\otimes x$.

### Hecke operators and the action on homotopy groups

For $f\in\pi_{2k}E=\widetilde E^0(S^{2k})$ with $k>0$, we have $f^2=0$. The logarithm of $1+f$ is therefore given by the following sum of Hecke operators.
$$\begin{aligned}
\ell_{n,p}(1+f)&=\sum_{j=0}^n(-1)^jp^{\binom j2}T_{j,p}(f),\\
T_{j,p}&=\frac1{p^j}\sum_{\substack{A\le\mathbb F_p^n\\ \dim A=j}}\psi_A.
\end{aligned}$$ {.computation}
The sum takes values in $\pi_{2k}E$ even though the individual operators can have denominators.

More generally, if $x-1$ is nilpotent, then in $E^0(X)[1/p]$,
$$\ell_{n,p}(x)=\sum_{j=0}^n(-1)^j p^{\binom j2}T_{j,p}(\log x).$$

### From products to sums {.explanation}

After inverting $p$, each $\psi_A$ commutes with the finite logarithm series. The subspaces of dimension $j$ contribute
$$\frac{c_j}{p}\sum_{\dim A=j}\psi_A(\log x)=(-1)^jp^{\binom j2}T_{j,p}(\log x).$$
On a sphere, $\log(1+f)=f$.

### The integral formula

For any finite CW complex $X$ and $x\in E^0(X)^\times$,
$$\ell_{n,p}(x)=\sum_{r\ge1}(-1)^{r-1}\frac{p^{r-1}}r M(x)^r,$$
where $M$ is the unique natural operation on units satisfying
$$1+pM(x)=\prod_{A\le\mathbb F_p^n}\psi_A(x)^{c_{\dim A}}.$$
When $E^0(X)$ has $p$-torsion, the value of the product at a single $x$ need not determine $M(x)$, as in the [Moore space example](#reference/rezk-logarithm?at=k1-rezk-log&heading=Example.+A+Moore+space).

## Sources

- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (2006)](https://arxiv.org/pdf/math/0407022v2#page=5) — §§1.4, 10.5, and 11.7 for the level structure and operations, Theorem 1.11 and §12.4 for the integral formula, and §1.12 for the Hecke operators and square-zero classes.
- [Rezk · Elliptic cohomology and elliptic curves, Felix Klein lectures (2015)](https://www.rezk.web.illinois.edu/felix-klein-lectures-notes.pdf#page=41) — Theorem 5.28 and §5.29 for the product and its action on spheres.
