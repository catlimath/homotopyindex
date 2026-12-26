---
kind: Operations
objects: [steenrod-algebra, hf, bo, bu, cp, real-projective]
aliases:
  - 'Steenrod squares on Thom classes'
  - 'Steenrod reduced powers of a Thom class'
  - 'Wu classes of oriented vector bundles at odd primes'
  - 'Steenrod operations on stunted projective spaces'
  - 'Bockstein of a complex Thom class'
related: [ku-adams-thom, bo-mod-two-cohomology, cp-general-cohomology]
names:
  - name: Steenrod reduced powers of the Thom class
    heading: Reduced powers on complex bundles
  - Steenrod squares of the Thom class
  - Thom identity for Stiefel–Whitney classes
  - name: Steenrod reduced powers of the Thom class of an oriented real bundle in terms of Pontryagin classes
    heading: Oriented real bundles at odd primes
  - name: Steenrod operations on stunted real and complex projective spaces
    heading: Stunted projective spaces
index:
  - term: Thom identity
    principal: true
  - Stiefel–Whitney class
  - Steenrod reduced powers
  - Pontryagin class
  - stunted projective space
  - splitting principle
---

# Steenrod operations on the mod-$p$ Thom class

## Result

Let $V$ be a real vector bundle of rank $n$ over a finite CW complex $X$, with mod-$p$ Thom class $U\in\widetilde H^n(\operatorname{Th}(V);\mathbb F_p)$. At $p=2$ every real bundle admits such a class. For $a\in H^*(X;\mathbb F_2)$, Thom’s identity and the Cartan formula give
$$\begin{aligned}
\mathrm{Sq}^s U&=w_s(V)U,\\
\mathrm{Sq}^s(aU)&=\sum_{j=0}^s(\mathrm{Sq}^{s-j}a)\,w_j(V)U,
\end{aligned}$$ {.primary}
where $w_j(V)$ is the $j$th Stiefel–Whitney class. For a complex vector bundle $\mathrm{Sq}^{2s}U=(c_s(V)\bmod 2)U$ and $\mathrm{Sq}^{2s+1}U=0$.

## Details

### Example. Two line bundles on $\mathbb{CP}^2$

Let $L$ be the tautological complex line, $x=c_1(L)\bmod 2$, and let $U$ and $U_0$ be the Thom classes of $L$ and the trivial complex line, respectively. Then
$$\begin{aligned}
\mathrm{Sq}^2U&=xU,&\mathrm{Sq}^2U_0&=0,\\
\mathrm{Sq}^2(xU)&=0,&\mathrm{Sq}^2(xU_0)&=x^2U_0\ne0.
\end{aligned}$$
Indeed, $\mathrm{Sq}^2(xU)=x^2U+x(xU)=0$.

### Reduced powers on complex bundles

For odd $p$, let $V\to X$ be a complex rank-$r$ bundle and $U$ the mod-$p$ reduction of its complex Thom class. Write the mod-$p$ Chern roots as $x_1,\ldots,x_r$. With $e_j$ the $j$th elementary symmetric polynomial, put $q_j(V)=e_j(x_1^{p-1},\ldots,x_r^{p-1})$. For $a\in H^*(X;\mathbb F_p)$,
$$\begin{aligned}
\mathcal P^s U&=q_s(V)U,\\
\mathcal P^s(aU)&=\sum_{j=0}^s (\mathcal P^{s-j}a)\,q_j(V)U,\\
\beta(aU)&=(\beta a)U.
\end{aligned}$$ {.computation}
The Bockstein vanishes on $U$ since it lifts integrally.

### The line-bundle calculation {.explanation}

For a complex line with $x=c_1(L)\bmod p$ we have $U^2=xU$. By instability $\mathcal P^1 U=U^p=x^{p-1}U$ and $\mathcal P^sU=0$ for $s>1$. For a direct sum the Thom classes multiply, so the total reduced power of $U$ is $\prod_i(1+x_i^{p-1})U$.

### Oriented real bundles at odd primes

For an oriented real rank-$n$ bundle the same formulas for $\mathcal P^s(aU)$ and $\beta(aU)$ hold, with $q_j(V)$ expressed in the mod-$p$ Pontryagin classes. Write $1+p_1(V)+p_2(V)+\cdots=\prod_{i=1}^{\lfloor n/2\rfloor}(1+y_i)$ with $|y_i|=4$. Then
$$\begin{aligned}
\mathcal P^j U&=q_j(V)U,\\
q_j(V)&=e_j\big(y_1^{(p-1)/2},\ldots,y_{\lfloor n/2\rfloor}^{(p-1)/2}\big),
\end{aligned}$$
where $e_j$ is the $j$th elementary symmetric polynomial.
For an underlying real bundle of a complex bundle, $y_i=x_i^2$.

### Example. $p=3$ and $p=5$

At $p=3$ we have $\mathcal P^s U=p_s(V)U$. At $p=5$, $\mathcal P^1 U=(p_1(V)^2-2p_2(V))U$.

### Stunted projective spaces

Let $m\ge0$, $r\ge1$. The Thom space of $r$ copies of the tautological real line on $\mathbb{RP}^m$ is $\mathbb{RP}^{m+r}/\mathbb{RP}^{r-1}$. Write $t$ and $a$ for the first Stiefel–Whitney classes of the tautological lines on $\mathbb{RP}^m$ and $\mathbb{RP}^{m+r}$, respectively. Pullback along the collapse map identifies
$$t^i U\longleftrightarrow a^{r+i},\qquad 0\le i\le m.$$
For $r\le j\le m+r$,

$$\mathrm{Sq}^i(a^j)=\binom ji a^{j+i}.$$

For $r$ copies of the dual tautological complex line on $\mathbb{CP}^m$, the Thom space is $\mathbb{CP}^{m+r}/\mathbb{CP}^{r-1}$. Write $t$ and $b$ for the reductions of $c_1(\mathcal O(1))$ on the base and on $\mathbb{CP}^{m+r}$, respectively. As in the real case, pullback along the collapse map identifies
$$t^i U\longleftrightarrow b^{r+i},\qquad 0\le i\le m.$$
For $r\le j\le m+r$,

$$\begin{aligned}
p=2:\quad &\mathrm{Sq}^{2s}(b^j)=\binom js b^{j+s},\qquad \mathrm{Sq}^{2s+1}(b^j)=0,\\
p\text{ odd}:\quad &\mathcal P^s(b^j)=\binom js b^{j+s(p-1)},\qquad \beta(b^j)=0.
\end{aligned}$$

In each formula the coefficient is reduced modulo $p$ and a power above $m+r$ is zero. For example, $\mathrm{Sq}^2(a^3)=a^5$ in $\mathbb{RP}^5/\mathbb{RP}^2$, while $\mathrm{Sq}^3(a^3)=0$ there. At $p=3$, $\mathcal P^1(b^2)=2b^4$ in $\mathbb{CP}^4/\mathbb{CP}^1$.

### Explanation {.explanation}

For the tautological real line $\lambda$, we have $w(r\lambda)=(1+t)^r$. Thus
$$\mathrm{Sq}(t^i U)=t^i(1+t)^i(1+t)^r U=t^i(1+t)^{i+r}U,$$
which accounts for the exponent $j=i+r$ in the binomial coefficient.

For either quotient the complement of the collapsed projective space consists of graphs of linear maps from a line in the base to the fixed $r$-plane. Its one-point compactification is the indicated Thom space. Pullback along the collapse identifies reduced cohomology with the span of powers of exponents $r$ through $m+r$. On these powers the formulas follow by Cartan from $\mathrm{Sq}(a)=a+a^2$, $\mathrm{Sq}(b)=b+b^2$, and $\mathcal P(b)=b+b^p$.

## Sources

- [Milnor–Stasheff · Characteristic Classes (1974)](https://doi.org/10.1515/9781400881826) — §8, Thom's identity immediately after Theorem 8.1, for the squares; Problem 14-B for the complex case at $p=2$; Corollary 15.5 for Pontryagin classes of an underlying real bundle. Theorem 19.7 and the universal-line calculation preceding it give the odd-primary multiplicative sequence.
- [Guillou · Construction of Steenrod operations (2011)](https://www.ms.uky.edu/~guillou/GuillouSteenrodOps.pdf) — pp. 1–2 for instability, the Bockstein, and the Cartan formulas. The stunted space formulas follow by pullback.
