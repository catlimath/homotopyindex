---
kind: Cohomology
objects: [finite-gl]
aliases: ['stable cohomology of finite general linear groups', 'H^*(BGL(F_q); F_ell)', 'Quillen stable GL cohomology away from the characteristic', 'restriction from stable GL to finite-rank GL']
related: [finite-gl-mod-ell-ring, finite-gl-diagonal-restriction, finite-gl-block-sum]
names:
  - Quillen generators under stabilization of finite general linear groups
  - stable mod ell cohomology of GL(F_q)
index:
  - stable range
  - Chern class
  - exterior algebra
---

# Stable mod-$\ell$ cohomology of $B\mathrm{GL}(\mathbb F_q)$ and restriction to rank $d$

## Scope

Let $G=\operatorname*{colim}_{d\ge1}\mathrm{GL}_d(\mathbb F_q)$ under $g\mapsto\operatorname{diag}(g,1)$. Fix a prime $\ell\nmid q$, and let $r$ be the order of $q$ modulo $\ell$. Let $c_0=1$. The [Quillen generators](#reference/ordinary-finite-general-linear?at=finite-gl-mod-ell-ring) have $|c_i|=2i$ and $|e_i|=2i-1$.

## Result

For odd $\ell$, or for $\ell=2$ and $q\equiv1\pmod4$, we have

$$H^*(BG;\mathbb F_\ell)\cong
\mathbb F_\ell[c_{jr}:j\ge1]\otimes\Lambda(e_{jr}:j\ge1).$$ {.computation}

For $\ell=2$ and $q\equiv3\pmod4$, we have

$$\begin{aligned}
H^*(BG;\mathbb F_2)&\cong\mathbb F_2[c_i,e_i:i\ge1]/I,\\
I&=\left(e_i^2-\sum_{a=0}^{i-1}c_a c_{2i-1-a}:i\ge1\right).
\end{aligned}$$ {.primary}

For $G_d=\mathrm{GL}_d(\mathbb F_q)$ let $I_d=(c_{jr},e_{jr}\mid jr>d)$. [Restriction to rank $d$](#reference/ordinary-finite-general-linear?at=finite-gl-mod-ell-ring) is
$$\begin{aligned}
H^*(BG;\mathbb F_\ell)&\longrightarrow H^*(BG_d;\mathbb F_\ell)\cong H^*(BG;\mathbb F_\ell)/I_d\\
(c_i,e_i)&\longmapsto\begin{cases}(c_i,e_i)&i\le d,\\(0,0)&i>d.\end{cases}
\end{aligned}$$ {.computation}

Let $N=r(1+\lfloor d/r\rfloor)$. The restriction is an isomorphism through degree $2N-2$. Its kernel in degree $2N-1$ is $\mathbb F_\ell\{e_N\}$.

## Details

### Explanation {.explanation}

The square-free monomials in the odd generators form a basis over the polynomial ring in the even generators. In the exceptional case the relations express each square as a polynomial in the even classes. They do not kill $e_N$. Every generator discarded by rank restriction has degree at least $2N-1$. Thus the ideal cannot contain a lower-degree homogeneous class.

## Sources

- [Mitchell · Notes on the K-theory of finite fields (n.d.)](https://sites.math.northwestern.edu/~jnkf/Mitchell-finitefieldsKtheory.pdf) — §8, Theorem 8.1(a,b), p. 32, and the compatible odd classes on pp. 33–34. The proof of Theorem 8.6 gives surjectivity of restriction and the index cutoff; Theorem 8.8, pp. 34–35, gives the two finite-rank cases at $\ell=2$. The sharp degree range follows from these generator degrees.
