---
kind: Cohomology
objects: [bsu, ku-periodic, bu, torus]
aliases:
  - '$\mathrm{KU}^0(BSU(n))$ and $\mathrm{KU}^0(BSp(n))$ in exterior powers'
  - '$K^0(BSU(n))$ and $K^0(BSp(n))$ in exterior powers'
  - 'KU^*(BSU(n))'
  - 'K^0(BSU(n))'
  - 'K-theory of BSU(n) or BSp(n)'
related:
  - bsp-general-cohomology
  - ku-special-symplectic-finite-duals
  - ku-special-unitary-pushforward
  - ku-bu-n-representation
  - bsu-general-cohomology
  - ku-stable-bsu
names:
  - determinant one relation on exterior powers
  - restriction from BU(n) to BSU(n) in K theory
  - KU cohomology of BSU(n)
  - exterior power generators of K theory of BSU(n)
index:
  - completed representation ring
  - term: exterior powers
    principal: true
  - determinant line bundle
  - Gysin sequence
---

# Exterior powers in $\mathrm{KU}^0(BSU(n))$

## Result

Let $V$ be the universal $n$-plane on $BU(n)$ and $t_i=[\Lambda^iV]-\binom ni$. For the inclusion $j\colon BSU(n)\to BU(n)$ write $\bar t_i=j^*t_i$. Then
$$\mathrm{KU}^0(BSU(n))=\mathbb Z[[\bar t_1,\ldots,\bar t_{n-1}]],\qquad \mathrm{KU}^1(BSU(n))=0.$$ {.primary}
Restriction is given by
$$\begin{aligned}
j^*\colon \mathrm{KU}^0(BU(n))&\longrightarrow \mathrm{KU}^0(BSU(n))\\
\mathbb Z[[t_1,\ldots,t_n]]&\longrightarrow\mathbb Z[[\bar t_1,\ldots,\bar t_{n-1}]]\\
t_i&\longmapsto\begin{cases}\bar t_i&i<n,\\0&i=n.\end{cases}
\end{aligned}$$ {.computation}

## Details

### Explanation {.explanation}

In the [exterior power presentation for $BU(n)$](#reference/cohomology-bu?at=ku-bu-n-representation), $t_n=[\det V]-1$. For the orientation $u c_1^{\mathrm{KU}}(L)=[L]-1$ this is the determinant Euler class times the Bott unit $u$. The Gysin sequence gives the quotient.

## Sources

- [Conrad · Representation ring and algebraicity of compact Lie groups](https://math.stanford.edu/~conrad/210CPage/handouts/repring.pdf) — Example 1.1 and Proposition 2.1: exterior powers on $SU(n)$ and the polynomial representation ring. Corollary 2.2 identifies characters with Weyl invariants.
- [Atiyah–Segal · Equivariant K-theory and completion](https://projecteuclid.org/journals/journal-of-differential-geometry/volume-3/issue-1-2/Equivariant-K-theory-and-completion/10.4310/jdg/1214428815.full) — Proposition 4.2 and Proposition 6.1(i)–(ii): completion and the torus and unitary rings used before restriction.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §4, opening paragraphs before Proposition 4.1, for the determinant quotient.
