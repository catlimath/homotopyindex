---
kind: Group actions
objects:
  - morava-stabilizer
  - en
names:
  - Congruence filtration of the Morava stabilizer group
  - Strict Morava stabilizer group
title: The strict stabilizer and its filtration
---

# The strict stabilizer and its filtration

## Result

The strict Morava stabilizer group $S_n$ consists of the automorphisms of the Honda law over $k=\mathbb F_{p^n}$ with linear coefficient $1$. Since the linear coefficient of $g$ is its reduction modulo $S$ in the [endomorphism ring](#reference/morava-stabilizer-groups?at=honda-stabilizer-units), we have a split exact sequence

$$
\begin{aligned}
1\longrightarrow S_n\longrightarrow\mathbb S_n
 &\xrightarrow{\ g\mapsto g'(0)\ } k^\times\longrightarrow 1,\\
S_n&=1+S\mathcal O_n,\\
\mathbb S_n&\cong S_n\rtimes k^\times .
\end{aligned}
$$ {.primary}

Here the splitting sends $a$ to the Teichmüller unit $[a]$, which acts by $x\mapsto ax$. The kernel $S_n$ is the unique pro-$p$ Sylow subgroup of $\mathbb S_n$.

## Details

### Congruence subgroups {.paragraph}

For $i\ge1$, the open normal subgroups $F_{i/n}=1+S^i\mathcal O_n$ form a neighborhood basis of the identity, with $F_{1/n}=S_n$. Each successive quotient is the additive group of $k$, via
$$
\begin{aligned}
F_{i/n}/F_{(i+1)/n}&\xrightarrow{\ \cong\ } (k,+),\\
1+[a]S^i&\longmapsto a .
\end{aligned}
$$
The coset of $g=\sum_{j\ge0}[a_j]S^j$ modulo $F_{i/n}$ is determined by its first $i$ digits, and distinct choices of these digits give distinct cosets. Thus $\mathbb S_n/F_{i/n}$ has order $(p^n-1)p^{n(i-1)}$, and $\mathbb S_n$ is the inverse limit of these finite quotients.

### Conjugation by Teichmüller units {.paragraph}

On $F_{i/n}/F_{(i+1)/n}$, conjugation $g\mapsto[c]g[c]^{-1}$ for $c\in k^\times$ sends
$$
a\longmapsto c^{1-p^i}a.
$$
For $1\le i<n$ the exponent is the negative of the [weight of the deformation parameter $u_i$](#reference/morava-stabilizer-actions?at=en-teichmuller-action).

### Commutators {.paragraph}

If $g\in F_{i/n}$ and $h\in F_{j/n}$ represent $a,b\in k$ in the respective quotients above, then their commutator $ghg^{-1}h^{-1}$ lies in $F_{(i+j)/n}$ and represents
$$
ab^{p^i}-ba^{p^j}\in k
$$
modulo $F_{(i+j+1)/n}$.

### Explanation {.explanation}

Since $S^n=p$, the $S$-adic topology agrees with the $p$-adic topology of the finite free $\mathbb Z_p$-module $\mathcal O_n$. Modulo $S^{i+1}$ the product of $1+[a]S^i$ and $1+[b]S^i$ is $1+[a+b]S^i$, since $2i\ge i+1$ and $[a]+[b]\equiv[a+b]\pmod p$. Thus the successive quotients are additive copies of $k$, so $S_n$ is pro-$p$. Its index $p^n-1$ in $\mathbb S_n$ is prime to $p$.

Conjugating $[a]S^i$ by $[c]$ gives $[ca]S^i[c^{-1}]=[ac^{1-p^i}]S^i$. For the commutator,
$$
ghg^{-1}h^{-1}-1
=\big((g-1)(h-1)-(h-1)(g-1)\big)g^{-1}h^{-1}.
$$
Modulo $S^{i+j+1}$ we can replace $g-1$ and $h-1$ by $[a]S^i$ and $[b]S^j$ and omit the factor $g^{-1}h^{-1}$. The two powers of Frobenius in the formula come from $S^i[b]=[b^{p^i}]S^i$ and $S^j[a]=[a^{p^j}]S^j$.

### Example. A commutator at height two

For $a\in\mathbb F_{p^2}\setminus\mathbb F_p$, the commutator of $1+S$ and $1+[a]S$ has class $a^p-a\ne0$ in $F_1/F_{3/2}$. Thus the commutator is congruent to $1$ modulo $p=S^2$, but not modulo $S^3$.

## Sources

- [Henn · A mini-course on Morava stabilizer groups and their cohomology (2017)](https://arxiv.org/pdf/1702.05033) — §§4.1–4.2, (4.2)–(4.3) and Proposition 4.3(a)
- [Bujard · Finite subgroups of extended Morava stabilizer groups (2012)](https://arxiv.org/pdf/1206.1951) — §1.1, pp. 11–12, through Proposition 1.2
