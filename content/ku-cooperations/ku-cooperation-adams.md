---
title: The Adams pairing on complex $K$-theory cooperations
kind: Cooperations
objects:
  - ku-periodic
names:
  - Adams operations on KU cooperations
  - name: left and right Adams operations in KU_*KU
    heading: Action on each factor
index:
  - Adams operations
  - Kronecker pairing
---

# Pairing with Adams operations

## Result

Let $u=\beta\otimes1$, $v=1\otimes\beta$, and $w=v/u$ for the Bott generator $\beta$. For a nonzero integer $k$, the stable Adams operation $\psi^k\colon\mathrm{KU}\to\mathrm{KU}[1/k]$ evaluates $w$ at $k$. The pairing is induced by $\mu\circ(1\otimes\psi^k)$, where $\mu$ is multiplication.

$$
\begin{aligned}
\langle\psi^k,-\rangle
 \colon\mathrm{KU}_*\mathrm{KU}&\longrightarrow \mathbb Z[1/k][\beta^{\pm1}]\\
F(u,v)&\longmapsto F(\beta,k\beta)\\
u^d f(w)&\longmapsto \beta^d f(k).
\end{aligned}
$$ {.primary}

## Details

### Action on each factor {.paragraph}

Before applying $\mu$, the two actions take values in $(\mathrm{KU}_*\mathrm{KU})[1/k]$. For $d\in\mathbb Z$ they are

$$
\begin{aligned}
(\psi^k\otimes 1)_*(u^d f(w))&=k^d u^d f(w/k),\\
(1\otimes\psi^k)_*(u^d f(w))&=u^d f(kw).
\end{aligned}
$$

### Explanation {.explanation}

The operation sends $\beta$ to $k\beta$. Inverting $k$ makes this image invertible, as required by Bott periodicity. Acting on the first factor scales $u$, and acting on the second scales $v$. Multiplication identifies both Bott classes with $\beta$.

### Example. Evaluation and translation

For $f(w)=(w^2-1)/24$,

$$
\begin{aligned}
(1\otimes\psi^3)_*f&=f(3w)=9f(w)+1/3,\\
\langle\psi^3,f\rangle&=1/3.
\end{aligned}
$$

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH.pdf#page=107) — Part II, §13, stabilization of $\psi^k$ and (13.1)–(13.3). The two actions follow by applying $\psi^k$ to the respective Bott classes.
- [Baker · Power operations in $K$-theory completed at a prime (preprint, 2020)](https://arxiv.org/pdf/1406.5620#page=4) — §2, pairing and left action following (2.1).
