---
title: Generators and relations for Morava $K$-theory cooperations
kind: Cooperations
objects:
  - kn
  - bp
names:
  - K(n)_*K(n) at odd primes
  - Morava K-theory cooperations at odd primes
  - K(n)_*K(n) at 2
  - Morava K-theory cooperations at 2
  - squares in the Morava K cooperation algebra at 2
  - name: Squares in 2-primary Morava K cooperations with opposite multiplication
    heading: Opposite multiplication at $p=2$
  - name: Morava stabilizer algebra in K(n)_*K(n)
    heading: The Morava stabilizer algebra
index:
  - Morava stabilizer algebra
  - exterior algebra
  - Brown–Peterson cooperations
  - opposite multiplication
browse: homology
aliases:
  - Classical Morava K-theory cooperations at 2
  - K(n)_*K(n)
  - K(n)_*BP
  - Morava K cooperations prime 2
  - 2 primary Morava K cooperations
  - Würgler square relations
  - The cooperations $K(n)_*K(n)$ at $p=2$
  - Idempotent splitting of K(1)_*K(1) at 2
  - Even and odd generators in the cooperation algebra $K(n)_*K(n)$ at odd primes
---

# Generators and relations

## Result

Let $n\ge1$, $q=p^n$, and $R=K(n)_*=\mathbb F_p[v_n^{\pm1}]$, with $|v_n|=2(q-1)$. Both factors of $K(n)\otimes K(n)$ have the same multiplication induced from $P(n)=\mathrm{BP}/(p,v_1,\ldots,v_{n-1})$. The indices run over $0\le i<n$ and $j\ge1$. As a graded $R$-algebra,

$$
\begin{gathered}
K(n)_*K(n)\cong
\begin{cases}
\Lambda_{\Sigma(n)}(a_i) & p>2,\\
\Sigma(n)[a_i]/J & p=2,
\end{cases}\\[4pt]
\Sigma(n)=R[t_j]/(t_j^q-v_n^{p^j-1}t_j),\\
J=(a_i^2-t_{i+1}\mid i<n-1)+(a_{n-1}^2-t_n-v_n).
\end{gathered}
$$ {.primary}

The $t_j$ come from $\mathrm{BP}_*\mathrm{BP}$ and have degree $2(p^j-1)$. The $a_i$ have degree $2p^i-1$ and are dual to the [Bocksteins](#reference/morava-k-cooperations?at=kn-bocksteins) $Q_i$.

## Details

### Opposite multiplication at $p=2$ {.paragraph}

Reversing the multiplication on the second factor changes only the top square.

$$
\begin{aligned}
a_{n-1}^2&=t_n+v_n &&\text{in }K(n)_*K(n),\\
a_{n-1}^2&=t_n &&\text{in }K(n)_*(K(n)^{\mathrm{op}}).
\end{aligned}
$$ {.computation}

The second product makes the [coproduct and counit](#reference/morava-k-cooperations?at=kn-stable-operations) multiplicative. For the first product, $\epsilon(a_{n-1})=0$ but $\epsilon(a_{n-1}^2)=v_n$.

### Basis {.paragraph}

For either product an $R$-basis consists of the monomials

$$
\Bigl(\prod_{j\ge1}t_j^{e_j}\Bigr)a_{i_1}\cdots a_{i_r},
\qquad 0\le e_j<q,
$$

where $0\le i_1<\cdots<i_r<n$ and all but finitely many $e_j$ vanish. Empty products are allowed. Over $\Sigma(n)$ the $2^n$ squarefree monomials in the $a_i$ form a basis. For $n\ge2$ the even class $a_0a_1$ lies outside $\Sigma(n)$.

### The Morava stabilizer algebra {.paragraph}

The image of $K(n)_*\mathrm{BP}\to K(n)_*K(n)$ is

$$
\Sigma(n)=R\otimes_{\mathrm{BP}_*}\mathrm{BP}_*\mathrm{BP}
             \otimes_{\mathrm{BP}_*}R.
$$

Extending scalars on the left gives $K(n)_*\mathrm{BP}=R[t_1,t_2,\ldots]$. Extending scalars on the right imposes the relations $t_j^q=v_n^{p^j-1}t_j$.

Older work on chromatic change of rings sometimes calls $\Sigma(n)$ itself $K(n)_*K(n)$. This is the algebra in the Miller–Ravenel isomorphism for $I_n=(p,v_1,\ldots,v_{n-1})$,

$$
\operatorname{Ext}_{\mathrm{BP}_*\mathrm{BP}}
  (\mathrm{BP}_*,v_n^{-1}\mathrm{BP}_*/I_n)
\cong\operatorname{Ext}_{\Sigma(n)}(R,R).
$$

## Sources

- [A. Baker and U. Würgler · Bockstein operations in Morava K-theories (1991)](https://www.maths.gla.ac.uk/~ajb/dvi-ps/bockst.pdf#page=2) — Theorem 1.1 and Proposition 1.2, at odd primes
- [C. Nassau · On the structure of P(n)∗P((n)) for p = 2 (2002)](https://www.jstor.org/stable/2693716) — equations (1)–(4), proof of Theorem 2, and Lemmas 8–9 on pp. 1755–56 for the two products
- [D. Ravenel · Complex Cobordism and Stable Homotopy Groups of Spheres (2004)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mybooks/ravenel.pdf#page=171) — Definition 5.1.13 and Theorem 5.1.14 for the notation and change of rings, Lemma 6.1.12 and Corollary 6.1.16 for the two base changes. The basis follows from the monic relations.
