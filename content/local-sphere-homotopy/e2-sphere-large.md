---
kind: Homotopy groups
objects:
  - sphere
  - johnson-wilson
aliases:
  - Uncompleted L2 sphere at large odd primes
  - Johnson Wilson E(2) local sphere homotopy groups
  - Shimomura Yabe homotopy groups of L2 S
  - $\pi_*L_{E(2)}\mathbb{S}$ at $p\ge5$
  - Integral homotopy groups of $L_{E(2)}\mathbb{S}$ at $p\ge5$
related:
  - k2-sphere-large
names:
  - Homotopy groups of the E(2)-local sphere at large primes
  - Uncompleted height two local sphere at p at least five
  - comparing negative stems of the E(2) and K(2) local spheres at 5
index:
  - Prüfer group
  - chromatic localization
crossReferenceTitle: Homotopy groups of $L_{E(n)}\mathbb{S}$ and $L_{K(n)}\mathbb{S}$ · Height two in arbitrary stems at $p\ge5$
title: Height two in arbitrary stems at $p\ge5$
---

# Height two in arbitrary stems at $p\ge5$

## Result

Let $p\ge5$ and $q=2(p-1)$. The [groups near degree zero](#reference/local-sphere-homotopy?at=k2-sphere-large) cover the range $-q<d<q-4$. In every other stem $d$, put $r=\lceil d/q\rceil$. Both groups vanish unless $qr-d$ is $1,2,3$ or $4$. In these four cases the groups are finite and the table gives their additive decompositions, with the same $X,Y,G$ in both columns.

Put $b=1+\nu_p(r)$ and $C=\mathbb Z/p^b$. For $r>0$ take $(C_+,C_-)=(C,0)$, and for $r<0$ take $(C_+,C_-)=(0,C)$. The $C_+$ summand in stem $qr-1$ comes from the image of $J$. Its product with the determinant class $\zeta_2$ gives the $C_+$ in stem $qr-2$ of the $K(2)$-local sphere.

## Table

Additive groups for $r\ne0$

Data: [e2-sphere-large.csv](e2-sphere-large.csv)

## Details

### Computing $X,Y,G$ {.paragraph}

Start with zero groups. Each contribution below adds a direct summand, even when another of the same order has already occurred. The bounds use
$$
\begin{aligned}
a_0&=1,\qquad a_i=(p+1)p^{i-1}-1\quad(i\ge1),\\
A_i&=(p+1)(p^i-1)/(p-1)\quad(i\ge0).
\end{aligned}
$$

For each $n\ge0$ with $(p-1)p^n\le |r|$ put
$$
s=\left\lceil\frac{r}{(p+1)p^n}\right\rceil,
\qquad z=(p+1)sp^n-r.
$$
Skip $n$ if $p\mid s$, including $s=0$. Put $N=n-1$ if $s\equiv-1\pmod p$ and $N=n$ otherwise. Apply both rules independently.

1. If $1\le z\le a_n$, let $i$ be the least index with $z\le a_i$. Add $\mathbb Z/p^{\min(b,n+1-i)}$ to $X$. If $z\ge2$, add a copy to $Y$ as well.
2. If $N\ge0$ and $z\le A_N+1$, let $i$ be the least index with $z\le A_i+1$. Add $\mathbb Z/p^{\min(b,N+1-i)}$ to $Y$. Add a copy to $G$ as well unless $z=A_i+1$.

For $r\le-2$ always add $C$ to $Y$. Add $C$ to $G$ as well if $-r$ is not of the form $A_i+1$ with $i\ge0$. These additions apply even if no $n$ contributed.

### Explanation {.explanation}

This is an additive reindexing of Behrens’s calculation. In internal degree $qr$ his Theorems 7.6 and 7.7 place $X^\infty$ in stem $qr-2$, the three $Y$ families in $qr-3$, and $G^\infty$ and $G^\infty_\infty[1]$ in $qr-4$. These give $X,Y,G$, respectively. The extra $Y^\infty_{0,\infty}[1]$ for $E(2)$ has index $j=1-r\ge2$ and gives $C_-$. In the notation of Theorem 5.8 the largest admissible $k$ gives one cyclic group of order $p^k$ by Remark 5.9.

For $r>0$ a generator of the image of $J$ in stem $qr-1$ has order $p^b$ at $p$ by the [height-one calculation](#reference/local-sphere-homotopy?at=k1-sphere-odd). It retains this order in $L_1L_{K(2)}\mathbb S$ by the [split inclusion](#reference/chromatic-splitting?at=k1-k2-sphere-three) of the unit. Multiplication by $\zeta_2$ takes this generator to the desuspended copy, again with order $p^b$.

For a nonzero $v_2$ exponent $m=sp^n$, $p\nmid s$, the degree formula of §9 gives $z=(p+1)m-r$. The four labels $1,h_0,h_1,G_i$ in Theorem 9.1 have respective values
$$
z=j,\quad j-1,\quad j+1,\quad
\begin{cases}
j-1 & i=0,\\
j+A_{i-1}+1 & i\ge1.
\end{cases}
$$
Here the first three labels contribute to $X,Y,Y$, respectively, and the last to $G$. Each test $p^{k-1}\mid z$ is equivalent to $k\le b$ in the allowed range $k\le n+1$. The first rule combines $1$ and $h_1$, for which $z\le a_{n-k+1}$ with lower bounds $1$ and $2$. For $h_0$ the bound is $z\le A_{N-k+1}+1$. For $G_0$ we have $z=0$, and for $G_i$ with $i\ge1$ the interval is $A_{i-1}+2\le z\le A_i$. This removes exactly the endpoints $A_i+1$ from the second rule. On each such interval $\nu_p(z)\le i$, so the additional bound $k\le i+1$ is automatic.

The bounds give $0\le z<2p^n$. Hence $|r|\ge(p-1)p^n$ and the only possible $s$ is the ceiling above. This makes the search finite even for negative $r$.

The display for $Y(1)^\infty$ in §9 uses $p\nmid s$, so the zero exponent needs separate care. At $m=0$ the $G_i$ intervals for $i\ge1$ give precisely the stated contribution to $G$ with $z=-r$. For $Y$ one can check the original indices before the reorganization in §9. For $2\le -r\le p$ the class is $(h_1)_{0/j,k}$ with $j=-r-1$. For $a_{i-1}<-r\le a_i$, $i\ge2$, it is
$$
(h_0)_{-p^{i-2}/j,k},\qquad j=-r-a_{i-1}.
$$
These are the $s=0$ cases of $Y$ and the first interval of $Y_1$ in Theorem 3.3. The factorization of $s$ in Theorem 5.8 for $Y_1^\infty$ does not cover zero, so we check the order directly. The projective Bockstein sequence (4.6) starts with $b$ powers in internal degree $qr$. The leading terms in Lemma 5.2 do not hit these classes (see Remark 5.6), and Lemmas 5.3 and 5.5 give no outgoing differential in this interval. Thus all $b$ powers survive.

The remaining interval of $Y_1^\infty$ is already in the $s\equiv-1\pmod p$ case of the second rule after reindexing. In the original $Y_0^\infty$ family one must exclude $s\equiv-1\pmod p$ as in Theorem 3.3 and the dictionary in §6, even though Theorem 5.8 prints only $p\nmid s$ there.

### Example. Stem $38$ at $p=5$

Here $q=8$ and $38=5q-2$, so $r=5$ and $C_+=\mathbb Z/25$. Only $n=0$ is possible. It gives $s=1$ and $z=1=a_0$, so $X=\mathbb Z/5$ generated by $\beta_1$. Thus
$$
\begin{aligned}
\pi_{38} L_{K(2)}\mathbb S
&\cong\mathbb Z/5\oplus\mathbb Z/25,\\
\pi_{38} L_{E(2)}\mathbb S
&\cong\mathbb Z/5.
\end{aligned}
$$
The second summand in the first line is generated by the product of $\zeta_2$ with a generator in stem $39$.

### Example. Two copies of $\mathbb Z/5$ in stem $197$

At $p=5$ we have $197=25q-3$, so $r=25$. Skip $n=0$ since $s=5$. At $n=1$ we have $s=1$, $N=1$ and $z=5$. Since $a_1=5$ and $A_1+1=7$, both rules contribute to $Y$ with $i=1$. Each gives one $\mathbb Z/5$, so the group for each localization is $(\mathbb Z/5)^2$.

### Example. Negative stems at $p=5$

Take $r=-5$. Then the only candidate $n=0$ gives $s=0$. The extra contribution for negative $r$ gives $Y=G=\mathbb Z/25$ since $-r=5$ lies strictly between $A_0+1=1$ and $A_1+1=7$. In stem $-43$ this gives $\mathbb Z/25$ for $K(2)$ and $(\mathbb Z/25)^2$ for $E(2)$, including $C_-$. In stem $-44$ both give $\mathbb Z/25$.

With $r=-7$ instead, $n=0$ gives $s=-1$, $z=1$ and $N=-1$. Since $7=A_1+1$, there is no extra copy in $G$. Thus $G=0$ and both groups in stem $-60$ vanish.

## Sources

- [Behrens · The homotopy groups of $S_{E(2)}$ at $p\ge5$ revisited (2012)](https://arxiv.org/pdf/1002.0807#page=27) — Theorems 7.6–7.7 and the definitions immediately preceding them. The finite search and examples above are deductions from Theorem 2.1, §3 including Theorem 3.3, (4.6), Lemmas 4.8 and 5.2–5.5, Remark 5.6, Theorem 5.8, Remark 5.9, and the reindexings in §§6 and 9.
