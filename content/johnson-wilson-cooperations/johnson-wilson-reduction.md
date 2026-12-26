---
title: Johnson–Wilson cooperations modulo $I_n$
kind: Cooperations
objects:
  - johnson-wilson
  - bp
  - kn
names:
  - Morava stabilizer algebra from E(n) cooperations
  - name: strict automorphisms of the height n formal group from E(n)
    heading: Strict automorphisms
index:
  - Morava stabilizer algebra
  - invariant ideal
---

# Reduction modulo $I_n$

## Result

For $n\ge1$ and any prime $p$, put $I_n=(p,v_1,\ldots,v_{n-1})\subset E(n)_*$ and $K(n)_*=E(n)_*/I_n=\mathbb F_p[v_n^{\pm1}]$. Modulo $I_n$ the two units agree. The resulting Hopf algebra over $K(n)_*$ is the Morava stabilizer algebra
$$
\begin{aligned}
E(n)_*E(n)/I_n&\cong K(n)_*E(n)\cong\Sigma(n),\\
\Sigma(n)&=
\frac{K(n)_*[t_1,t_2,\ldots]}
     {(t_i^{p^n}-v_n^{p^i-1}t_i\mid i\ge1)}.
\end{aligned}
$$ {.primary}

The $t_i$ have degree $2(p^i-1)$. For the common law $F$, they describe the strict automorphism $f(x)=x+_F t_1x^p+_F t_2x^{p^2}+_F\cdots$. The [coproduct inherited from $\mathrm{BP}_*\mathrm{BP}$](#reference/brown-peterson-cooperations?at=bp-coproduct) represents $(f,g)\mapsto f\circ g$.

A $K(n)_*$-basis consists of the finite monomials $\prod_i t_i^{e_i}$ with $0\le e_i<p^n$. The full cooperations $K(n)_*K(n)$ also have odd generators.

## Details

### Explanation {.explanation}

In the [two-sided presentation](#reference/johnson-wilson-cooperations?at=johnson-wilson-cooperations), the [right unit congruences](#reference/brown-peterson-cooperations?at=landweber-ideals) give $w_i=\eta_R(v_i)=0$ for $1\le i<n$ and $w_n=v_n$ modulo $I_n$. The reduction therefore replaces both coefficient rings by $K(n)_*$. The same tensor product calculates $K(n)_*E(n)$ since $K(n)_*\mathrm{BP}=K(n)_*[t_1,t_2,\ldots]$ and $E(n)$ is Landweber exact.

The automorphism $f$ commutes with the $p$-series $[p]_F(x)=v_nx^{p^n}$, so
$$
v_n f(x)^{p^n}=f(v_n x^{p^n}).
$$
With $t_0=1$, both sides are sums in $F$ with one summand in each degree $p^{n+i}$ for $i\ge0$. Cancelling the common lower summands in order gives $v_n t_i^{p^n}=v_n^{p^i}t_i$.

Conversely, these equations imply that $f$ commutes with the $p$-series. The $p$-typical law obtained by changing coordinates along $f$ therefore agrees with $F$, since a $p$-typical law is determined by its $p$-series. Each relation is monic in a separate $t_i$ after division by $v_n$, giving the basis.

### Strict automorphisms {.paragraph}

Forgetting the grading, setting $v_n=1$, and extending scalars to $\mathbb F_{p^n}$ gives
$$
\Sigma(n)\otimes_{K(n)_*}\mathbb F_{p^n}
  \cong\frac{\mathbb F_{p^n}[t_1,t_2,\ldots]}{(t_i^{p^n}-t_i\mid i\ge1)} .
$$
The common $p$-typical law specializes to the height-$n$ Honda formal group law. The displayed ring is the algebra of continuous $\mathbb F_{p^n}$-valued functions on its strict automorphism group.

### Example. A height-two relation before and after reduction

In $E(2)_*E(2)$, the relation $w_3=\eta_R(v_3)=0$ from [the presentation](#reference/johnson-wilson-cooperations?at=johnson-wilson-cooperations) gives
$$
\begin{aligned}
v_2t_1^{p^2}&\equiv v_2^pt_1-v_1t_2^p &&\pmod{(p,v_1^2)},\\
v_2t_1^{p^2}&\equiv v_2^pt_1 &&\pmod{(p,v_1)}.
\end{aligned}
$$
The term involving $t_2$ disappears in $\Sigma(2)$.

### Explanation {.explanation}

The Hazewinkel and Araki generators agree modulo $p$. Thus the two $p$-series modulo $p$ are
$$
\begin{aligned}
[p]_{F_L}(x)&=v_1x^p+_{F_L}v_2x^{p^2},\\
[p]_{F_R}(x)&=v_1x^p+_{F_R}w_2x^{p^2}.
\end{aligned}
$$
Here $w_1=v_1$ and $w_2=v_2+v_1t_1^p-v_1^pt_1$ by the [right unit congruences](#reference/brown-peterson-cooperations?at=landweber-ideals).

Let $f\colon F_R\to F_L$ be the [universal strict isomorphism](#reference/brown-peterson-cooperations?at=bp-hopf-algebroid) after base change. In
$$
[p]_{F_L}(f(x))=f([p]_{F_R}(x)),
$$
the left side applies $[p]_{F_L}$ to each $F_L$-summand of $f$, and the right side applies $f$ to each $F_R$-summand of $[p]_{F_R}$. Both results are sums in $F_L$, so the common summand $v_1x^p$ cancels.

Modulo $(p,v_1^2)$ the two summands of degree $p^2$ on the left are $v_2x^{p^2}$ and $v_1t_1^px^{p^2}$. Adding them in $F_L$ contributes no correction in degree $p^3$. By grading, each coefficient of total degree $p$ in the universal law is divisible by $v_1$, and each mixed term contains a second factor of $v_1$ from the second argument. On the right, $v_1^p=0$ leaves just $w_2x^{p^2}$ in degree $p^2$. Comparing degree $p^3$ now gives
$$
v_2t_1^{p^2}+v_1t_2^p=t_1w_2^p=t_1v_2^p.
$$

## Sources

- [Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004 edition)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/ravenel2.pdf#page=205) — Corollary 6.1.16, and (A2.2.1)–(A2.2.5) for the $p$-series and generator conventions. The height-two example follows by expanding (4.3.1) modulo $(p,v_1^2)$.
- [Ravenel · Nilpotence and Periodicity in Stable Homotopy Theory (1992)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/nilpb2020.pdf#page=198) — Theorem B.7.4, (B.7.5)–(B.7.6) and the derivation on pp. 187–188, and Proposition 4.2.5 through (4.2.6) for strict automorphisms.
- [Ausoni and Richter · Towards topological Hochschild homology of Johnson–Wilson spectra (preprint, 2018)](https://arxiv.org/pdf/1807.02438#page=4) — §3, (3.1) and the proof of Proposition 3.1, for $K(n)_*E(n)$ at odd primes.
- [Shimomura and Yabe · The homotopy groups $\pi_*(L_2S^0)$ (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/shimomura-yabe.pdf#page=6) — §3, (3.8)–(3.9), for the height-two relation at primes greater than three.
