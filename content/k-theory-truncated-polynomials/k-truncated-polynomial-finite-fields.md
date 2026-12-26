---
title: Relative K-groups of truncated polynomials in p-typical factors
kind: Homotopy groups
browse: trace
objects:
  - truncated-polynomial
  - finite-field
aliases:
  - K(F_q[x]/(x^e))
  - K-theory of F_p[x]/(x^2)
  - K_3 of dual numbers over F_p
  - K_3(F_2[epsilon])
  - K_3(F_3[epsilon])
  - order of K-groups truncated polynomial finite field
  - $K_{2r-1}\bigl(\mathbb F_q[x]/(x^e),(x)\bigr)$ · Order $q^{(e-1)r}$ and explicit groups
  - K-theory of F_q[x]/(x^e) relative to (x) · Orders and low-degree groups
related:
  - k-truncated-polynomial-witt
  - finite-field-algebraic-k
names:
  - Relative K-groups of truncated polynomials over finite fields
  - p-typical Witt vectors for the K-theory of truncated polynomials
  - name: K-theory of dual numbers over a finite field relative to (x)
    heading: Example. $K_3$ of the dual numbers
  - name: relative K3 of the dual numbers over F_p
    heading: Example. $K_3$ of the dual numbers
index:
  - Witt vectors
  - relative algebraic K-theory
  - dual numbers
crossReferenceTitle: Relative K-groups of truncated polynomials in p-typical factors
---

# $p$-typical factors

## Result

Let $R_e=k[x]/(x^e)$ over a perfect field $k$ of characteristic $p>0$, and let $e,r\ge 1$. Group the integers from $1$ through $er$ that are **not divisible by $e$** according to their prime-to-$p$ part. If $h_j$ of them have prime-to-$p$ part $j$, then

$$
\begin{aligned}
K_{2r-1}(R_e,(x))&\cong\prod_{\substack{1\le j\le er\\p\nmid j}}W_{h_j}(k),\\
h_j&=\#\{a\ge 0:p^a j\le er,\ e\nmid p^a j\}.
\end{aligned}
$$ {.primary}

Here $W_h(k)$ is the additive group of $p$-typical Witt vectors of length $h$, with $W_0(k)=0$. The same formula applies when $p$ divides $e$.

For $k=\mathbb F_{p^b}$, the factor indexed by $j$ is $(\mathbb Z/p^{h_j})^b$ and $K_{2r-1}(R_e,(x))$ has order $|k|^{r(e-1)}$.

## Details

### Explanation {.explanation}

The prime-to-$p$ part of a weight $m$ in the cyclic bar construction is preserved by both maps from $\mathrm{TC}^-$ to $\mathrm{TP}$ in the trace calculation. Indeed, the canonical map preserves $m$ itself, while Frobenius sends $m$ to $pm$.

Weights divisible by $e$ can still occur in relative $\mathrm{THH}$. For instance, at $p=e=2$ the circle operator $B$ gives a class $xB(x)$ of weight two in $\pi_1\mathrm{THH}(R_2,(x))$. It maps to $x\,dx\ne 0$ in $\mathrm{HH}_1(R_2/k)=\Omega^1_{R_2/k}$, since the relation $d(x^2)=2x\,dx=0$ imposes no constraint.

The exclusion of multiples of $e$ in the count of $h_j$ comes from the [big Witt quotient](#reference/k-theory-truncated-polynomials?at=k-truncated-polynomial-witt) $\mathbb W_{er}(k)/V_e\mathbb W_r(k)$. For $j$ prime to $p$, suppose there are $s$ terms in the sequence $j,pj,p^2j,\ldots$ up to $er$. The corresponding factor of $\mathbb W_{er}(k)$ is $W_s(k)$, and we project onto it by applying Witt Frobenius $F_j$ and then restricting to the powers of $p$.

Write $e=p^u e'$ with $p\nmid e'$. If the sequence contains no multiples of $e$, the factor $W_s(k)$ is unchanged in the quotient. Otherwise $e'\mid j$ and $s>u$, so the multiples of $e$ begin at $p^u j$. The factor indexed by $j/e'$ in $\mathbb W_r(k)$ then maps to $W_s(k)$ by $e'V^u$, where $V$ is the $p$-typical Verschiebung. Since $e'$ is a unit, the quotient is $W_u(k)$, corresponding to the $u$ terms preceding $p^u j$.

For $k=\mathbb F_{p^b}$ and $h>0$, we have $W_h(k)=W(k)/p^h$. Lifts of an $\mathbb F_p$-basis of $k$ generate this group over $\mathbb Z/p^h$ by successive reduction modulo $p$. Since there are $p^{bh}$ Witt vectors, the lifts form a basis. Thus the product has order $|k|^{\sum_j h_j}$. The sum is $er-r$ since exactly $r$ of the integers from $1$ through $er$ are multiples of $e$.

### Example. $K_3$ of the dual numbers

For $e=r=2$ we count $1$ and $3$. At $p=3$ both have prime-to-$p$ part $1$, giving a single Witt vector group of length two, whereas at $p=2$ they give two factors of length one. Thus

$$
K_3(\mathbb F_p[x]/(x^2),(x))\cong
\begin{cases}
\mathbb Z/9 & p=3,\\
(\mathbb Z/2)^2 & p=2.
\end{cases}
$$

## Sources

- [Martin Speirs · On the $K$-theory of truncated polynomial algebras, revisited (2020)](https://arxiv.org/pdf/1901.10602#page=3) — Theorem 1, Lemma 2 with proof, §4 through Lemma 6(2) for the weights in relative $\mathrm{THH}$, and the proof of Theorem 14. The counting rule rewrites the two cases in the lemma.
- [Lars Hesselholt · On the $p$-typical curves in Quillen's $K$-theory (1996)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/hesselholt96a.pdf#page=6) — §1.1, especially (1.1.3)–(1.1.4), for the finite-field calculation, and Proposition 1.4.6 for the circle operator under linearization.
