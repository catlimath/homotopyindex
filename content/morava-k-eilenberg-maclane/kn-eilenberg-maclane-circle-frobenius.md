---
title: 'p-th powers of circle products in K(n)_* K(Z/p^j,q): worked examples'
kind: Hopf rings
browse: homology
objects: [kn, em-spaces]
aliases:
  - 'p-th power a_I Morava K-theory Eilenberg-Mac Lane'
  - 'Frobenius on circle products Hopf ring'
  - 'K(2)_* K(Z/p,2)'
  - 'K(3)_* K(Z/p,2) circle product'
  - 'K(2)_* K(Z/p^2,2)'
related:
  - kn-eilenberg-maclane-hopf-ring
  - kn-eilenberg-maclane-below-height
  - kn-eilenberg-maclane-prime-powers
names:
  - Frobenius on circle product generators of K(n)_*K(Z/p^j,q)
  - Pontryagin pth powers of Ravenel Wilson circle products
  - name: Pontryagin p-th power in K(2)_*K(Z/p,2) at odd primes
    heading: Example. $K(2)_*K(\mathbb Z/p,2)$
  - name: Pontryagin power relations in K(3)_*K(Z/p,2) at odd primes
    heading: Example. $K(3)_*K(\mathbb Z/p,2)$
  - name: Frobenius on K(2)_*K(Z/p^2,2) at odd primes
    heading: Example. $K(2)_*K(\mathbb Z/p^2,2)$
index:
  - term: Frobenius
    principal: true
  - circle product
  - Hopf ring distributivity
  - truncation height
---

# $p$th powers of circle products $a_I$

## Answer

Pushing the $p$th power through the circle factors gives $a_I^{*p}=0$ if $i_q<n-1$ and $a_I^{*p}=v_n^{p^{i_q-n+1}}a_{(i_1+1)}\circ\cdots\circ a_{(i_{q-1}+1)}\circ a_{(i_q-n+1)}$ otherwise. At $j=1$ this is $(-1)^{q-1}v_n\,a_{(0,i_1+1,\ldots,i_{q-1}+1)}$ when $i_q=n-1$, and zero otherwise.

## Scope

Let $p$ be odd and $n,j,q\ge1$. Write $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$.

## Result

Let $z\in K(n)^2(BC_{p^j})$ be the first Chern class of the standard character and let $a_{(i)}$ be dual to $z^{p^i}$ for $0\le i<nj$. Write $*$ for the product induced by addition. For $0\le i_1<\cdots<i_q<nj$ the circle product $a_I=a_{(i_1)}\circ\cdots\circ a_{(i_q)}$ in $K(n)_*K(\mathbb Z/p^j,q)$ satisfies
$$a_I^{*p}=\begin{cases}0,& i_q<n-1,\\ v_n^{\,p^{\,i_q-n+1}}\;a_{(i_1+1)}\circ\cdots\circ a_{(i_{q-1}+1)}\circ a_{(i_q-n+1)},& i_q\ge n-1.\end{cases}$$ {.primary}
For $j=1$ this simplifies to
$$a_I^{*p}=\begin{cases}(-1)^{q-1}v_n\,a_{(0,\,i_1+1,\,\ldots,\,i_{q-1}+1)},& i_q=n-1,\\ 0,& i_q<n-1.\end{cases}$$ {.computation}
For $j\ge2$, bring the right side to normal form with the shift relation $a_{(i)}\circ a_{(k)}=v_n^{p^{i-n}-p^k}a_{(i-n)}\circ a_{(k+n)}$ ($i\ge n$, $k<n(j-1)$).

## Coverage

Star $p$th powers of every circle monomial $a_I$, with worked cases at heights two and three. Iterated powers beyond these examples, and the coproduct, are on the linked records.

## Details

### Example. $K(2)_*K(\mathbb Z/p,2)$

The generator $a_{(0,1)}$ has degree $2(1+p)$ and $a_{(0,1)}^{*p}=-v_2a_{(0,1)}$. The algebra has rank $p$.

### Example. $K(3)_*K(\mathbb Z/p,2)$

The generator $a_{(1,2)}$ has degree $2(p+p^2)$. Its successive $p$th powers are
$$a_{(1,2)}^{*p}=-v_3a_{(0,2)},\qquad a_{(1,2)}^{*p^2}=v_3^{p+1}a_{(0,1)},\qquad a_{(1,2)}^{*p^3}=0.$$

### Example. $K(2)_*K(\mathbb Z/p^2,2)$

The two normal forms satisfy
$$a_{(0,3)}^{*p}=-v_2^{p^2-p+1}a_{(0,3)},\qquad a_{(2,3)}^{*p}=-v_2^{p^2}a_{(2,3)}.$$
The algebra has rank $p^2$.

### Powers and signs {.explanation}

First, $(a_{(r)}\circ y)^{*p}=a_{(r+1)}\circ y^{*p}$ for even-degree $y$ (distributivity plus the cyclic coproduct of $a_{p^{r+1}}$). Second, in $K(n)_*BC_{p^j}$, $a_{(m)}^{*p}=0$ for $m<n-1$ and $a_{(m)}^{*p}=v_n^{p^{m-n+1}}a_{(m-n+1)}$ for $m\ge n-1$. Third, $a_{(i)}\circ a_{(k)}=-a_{(k)}\circ a_{(i)}$ in degree two. Apply the first $q-1$ times to move the $p$th power onto the last factor, then the second; the third gives the sign at $j=1$. Notation and Hopf ring structure: [the Hopf ring $K(n)_*K(\mathbb Z/p^j,*)$](#reference/morava-k-eilenberg-maclane?at=kn-eilenberg-maclane-hopf-ring).

Here $0\le i<4$, and the normal forms are $a_{(0,3)}$ and $a_{(2,3)}$. The shift relation gives $a_{(2)}\circ a_{(0)}=a_{(0)}\circ a_{(2)}$, so antisymmetry forces $a_{(0,2)}=0$; it also gives $a_{(2)}\circ a_{(1)}=v_2^{1-p}a_{(0,3)}$. With $a_{(3)}^{*p}=v_2^{p^2}a_{(2)}$,
$$a_{(0,3)}^{*p}=v_2^{p^2}a_{(1)}\circ a_{(2)}=-v_2^{\,p^2-p+1}a_{(0,3)},\qquad a_{(2,3)}^{*p}=v_2^{p^2}a_{(3)}\circ a_{(2)}=-v_2^{\,p^2}a_{(2,3)}.$$

## Sources

- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 9.2(a), (c), p. 720, with the computation in the proof, p. 722 (cyclic grading, $v_n$ shown); Theorem 11.1(a)–(c), pp. 733–734; Lemma 7.1(c), (e), p. 717, and its proof, p. 718: $x\circ F(y)=F(V(x)\circ y)$; Theorem 5.7(c), (d), p. 711; Lemma 11.2, p. 735.
- [Ravenel–Wilson · The Hopf ring for complex cobordism](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hopfring.pdf) — Lemma 1.12(c)(vi), p. 248: distributivity.
