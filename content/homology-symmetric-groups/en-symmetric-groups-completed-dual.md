---
kind: Homology
browse: homology
objects: [en, bsigma]
aliases:
  - 'completed E_n homology of BΣ_m'
  - 'completed Morava E homology of symmetric groups'
  - 'rank of E_n homology of B Sigma m'
related: [en-symmetric-groups-additive, en-sigma-transfer]
names:
  - name: E_2 homology of BΣ_4
    heading: Example. Weight four at height two
  - Completed Morava E-homology of symmetric groups
  - Rank of completed E_n-homology of BΣ_m
index:
  - Kronecker pairing
  - transitive group action
---

# Completed $E_n$-homology and block sum

## Result

Let $E=E_n$ be Morava $E$-theory of height $n$ at $p$, and let $E^\vee_q(X)=\pi_q L_{K(n)}(E\otimes\Sigma^\infty_+X)$. For $m\ge 0$,
$$\begin{gathered}
E^\vee_q(B\Sigma_m)\cong
\begin{cases}
E_0^{\oplus N_m}&q\text{ even},\\
0&q\text{ odd},
\end{cases}\\
N_m=[t^m]\prod_{k\ge0}(1-t^{p^k})^{-c_k},\qquad
c_k=\prod_{i=1}^{n-1}\frac{p^{k+i}-1}{p^i-1}.
\end{gathered}$$ {.primary}

Here $[t^m]$ denotes the coefficient of $t^m$. For $m=p^k$, the [quotient of $E^0(B\Sigma_m)$ by block transfers](#reference/morava-e-finite-subgroups?at=en-sigma-transfer) has rank $c_k$.

## Details

### The block sum product

Under the product induced by block sum $B\Sigma_a\times B\Sigma_b\to B\Sigma_{a+b}$,
$$\bigoplus_{m\ge0}E^\vee_0(B\Sigma_m)
\cong E_0[x_{k,j}\mid k\ge0,\ 1\le j\le c_k],\qquad
\operatorname{wt}(x_{k,j})=p^k.$$ {.computation}

The monomials of weight $m$ form an $E_0$-basis of $E^\vee_0(B\Sigma_m)$.

For $m=p^k$, let [$J_m\subseteq E^0(B\Sigma_m)$](#reference/cohomology-symmetric-groups?at=en-symmetric-groups-additive) consist of classes restricting to zero on every $\Sigma_i\times\Sigma_{m-i}$ with $0<i<m$. Under the evaluation pairing
$$E^\vee_0(B\Sigma_m)\cong\operatorname{Hom}_{E_0}\bigl(E^0(B\Sigma_m),E_0\bigr),$$
the generators $x_{k,1},\ldots,x_{k,c_k}$ may be any lifts of a basis of $\operatorname{Hom}_{E_0}(J_m,E_0)$. In particular $x_{0,1}$ may be taken to be the point class on one letter.

### Choosing polynomial generators {.explanation}

Modulo the maximal ideal of $E_0$, Strickland’s polynomiality theorem gives a polynomial algebra. Its [rank series](#reference/cohomology-symmetric-groups?at=en-symmetric-groups-additive) determines the numbers of homogeneous generators recursively, giving $c_k$ in weight $p^k$ and none in other positive weights.

Since $J_m$ is a direct summand of cohomology, its reduction injects into the dual of homology over the residue field. Block products pair trivially with $J_m$ by naturality. For $m=p^k$, both the reduction of $J_m$ and the dual of the indecomposables have dimension $c_k$ by [multiplication by the Euler class](#reference/cohomology-symmetric-groups?at=en-symmetric-groups-additive), so they agree. The chosen lifts therefore generate modulo the maximal ideal. Their monomials give a basis by Nakayama’s lemma in each finite free weight.

### Example. Weight four at height two

At $p=n=2$, the monomials are $x_{0,1}^4$, $x_{0,1}^2x_{1,i}$, $x_{1,i}x_{1,j}$ for $i\le j$, and $x_{2,i}$, with $c_1=3$ and $c_2=7$. Thus the rank is $1+3+6+7=17$.

## Sources

- [Strickland · Morava E-theory of symmetric groups](https://arxiv.org/pdf/math/9801125) — §2 for completed homology; Definition 3.1 and Theorem 3.2, p. 3, give the transitive orbit counts, full rank and parity. The coefficient product groups the finite actions by their transitive orbits. Proposition 3.7 and Corollary 3.8, p. 5, give the local norm and duality. Proposition 5.1 and Corollary 5.3 give polynomiality modulo the maximal ideal and after completion. The weightwise statement follows by lifting homogeneous generators. See also Theorems 8.5–8.6 for the common kernel of restrictions.
