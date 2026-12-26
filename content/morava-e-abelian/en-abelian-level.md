---
title: 'Drinfeld level structures and torsion in the transfer quotient'
group: Classifying spaces and power operations
keywords: Morava E theory elementary abelian group full level structures Euler classes Drinfeld
objects: [en, ba-finite, finite-abelian]
related: [en-abelian-transfer, en-abelian-ring, en-free-loop-transfer]
legacy: proposal
names:
  - rank of the Drinfeld level ring
  - torsion in abelian transfer quotients
  - Drinfeld level structures in Morava E-theory
  - name: Full rank Drinfeld level structure on (C_p)^n
    heading: Full level $p$ structure
index:
  - term: level structure
    principal: true
  - p-series
  - Euler class
  - finite flat group scheme
---

# Drinfeld level structures

## Result

Let $A=\prod_{i=1}^r C_{p^{k_i}}$ with $k_i\ge1$, and let $A^\vee$ be its character group. Write $\mathbb G$ for the formal group of $E=E_n$ and $I_A$ for the ideal of transfers from all proper subgroups of $A$.

Let $Q=E^0(BA)/I_A$. The ring of functions on the scheme of $A^\vee$-level structures is
$$\mathcal O(\operatorname{Level}(A^\vee,\mathbb G))
\cong Q/Q[p^\infty]
\cong\operatorname{im}\bigl(Q\longrightarrow Q[1/p]\bigr).$$ {.primary}

The $p$-power torsion subgroup $Q[p^\infty]$ is nonzero for $r\ge2$. The level ring is finite free over $E_0$ of rank
$$\begin{cases}
p^{n\sum_i(k_i-1)}\displaystyle\prod_{j=0}^{r-1}(p^n-p^j)&r\le n,\\
0&r>n.
\end{cases}$$ {.computation}

## Details

### Explanation {.explanation}

The rank counts injections $A^\vee\hookrightarrow(\mathbb Q_p/\mathbb Z_p)^n$. The order-$p$ elements obtained from the cyclic generators must have independent images. On the $i$th factor there are $p^{n(k_i-1)}$ lifts of each such image.

### Full level $p$ structure

For $A=(C_p)^n$, choose a coordinate $t$ on $\mathbb G$ and let $g(t)$ be the monic Weierstrass polynomial of $[p]_{\mathbb G}(t)$. Put $z_\chi=(B\chi)^*t$ for each character $\chi\in A^\vee$, including the trivial character. Then
$$\begin{aligned}
\mathcal O(\operatorname{Level}(A^\vee,\mathbb G))&\cong E^0(BA)/J,\\
J&=\Bigl(\text{coefficients of }g(t)-\prod_{\chi\in A^\vee}(t-z_\chi)\Bigr).
\end{aligned}$$ {.computation}

### Example. $C_4\times C_2$ at height two

For $E=E_2$ at $p=2$, $E^0(B(C_4\times C_2))$ has rank $8^2=64$ over $E_0$. The transfer quotient has nonzero $2$-torsion, and the level ring has rank $4(4-1)(4-2)=24$.

## Sources

- [Ando–Hopkins–Strickland, The sigma orientation is an H∞ map](https://arxiv.org/pdf/math/0204053) — §7, (7.1)–(7.2) and Proposition 7.3; §9, Lemma 9.11, Proposition 9.14(i), Example 9.3, (9.4), and coefficient equations (9.28)–(9.29).
- [Huan–Stapleton · Level structures on $p$-divisible groups from the Morava $E$-theory of abelian groups (2023)](https://arxiv.org/pdf/2001.10075v2) — Proposition 2.1 and (2.1), p. 4, for the full ring and the torsion-free quotient; Remark 3.5 and proof of Theorem 5.2 at $h=0$ for the rank count by injections.
- [Barthel–Stapleton · Transfer ideals and torsion in the Morava $E$-theory of abelian groups (2020)](https://arxiv.org/pdf/2002.12639v1) — Theorem 3.1, p. 4, for nonzero $p$-torsion at $p$-rank at least two.
