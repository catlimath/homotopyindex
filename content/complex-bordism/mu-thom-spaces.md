---
kind: Maps
objects: [mu, bu, hz]
alsoIn: [homology]
related: [bu-finite-rank-homology, mu-cyclic-power-thom-classes]
names:
  - MU(n)
  - MU(n) to MU
  - Homology of the Thom space MU(n)
  - Stabilization of the Thom spaces of complex bordism
index:
  - Thom isomorphism
  - universal complex vector bundle
---
# The Thom spaces $\mathrm{MU}(n)$ and stabilization

## Result

Let $\mathrm{MU}(n)=\operatorname{Th}(\xi_n)$ be the Thom space of the universal complex $n$-plane bundle over $BU(n)$. Adding a trivial line gives the structure maps $\Sigma^2\mathrm{MU}(n)\to\mathrm{MU}(n+1)$. The resulting map
$$j_n\colon\Sigma^{-2n}\Sigma^\infty\mathrm{MU}(n)\longrightarrow\mathrm{MU}$$
represents the [universal Thom class](#reference/mu-power-operations?at=mu-cyclic-power-thom-classes).

Let $\lambda\colon\mathbb{CP}^\infty\to BU$ classify $L-1$ for the tautological line $L$, and let $\beta_i$ be dual to $c_1(L)^i$. Under the integral Thom isomorphism, write $b_i=\lambda_*(\beta_i)$ in $H_{2i}(BU;\mathbb Z)\cong H_{2i}(\mathrm{MU};\mathbb Z)$. Then
$$\begin{aligned}
(j_n)_*\colon\widetilde H_{*+2n}(\mathrm{MU}(n);\mathbb Z)&\hookrightarrow H_*(\mathrm{MU};\mathbb Z)=\mathbb Z[b_1,b_2,\ldots],\\
\operatorname{im}(j_n)_*&=\mathbb Z\{b_{i_1}\cdots b_{i_r}\mid 0\le r\le n,\ 1\le i_1\le\cdots\le i_r\}.
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

By naturality of the Thom isomorphism, $(j_n)_*$ corresponds to [stabilization on integral homology](#reference/homology-bu?at=bu-finite-rank-homology) for $BU(n)\to BU$, $\xi_n\mapsto\xi_n-n$. A sum of $n$ lines gives products of at most $n$ positive-degree classes. These products form a basis by the splitting principle and the pairing with monomial symmetric functions in the Chern roots.

### Example

In degree four, $\operatorname{im}(j_1)_*=\mathbb Z\{b_2\}$ and $\operatorname{im}(j_2)_*=\mathbb Z\{b_2,b_1^2\}$.

## Sources

- [Adams · Stable Homotopy and Generalised Homology](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — Part II, Lemma 4.1(i)–(ii) and Lemma 4.3 give the finite-rank basis and its stabilization. The displayed image follows by the Thom isomorphism.
- [Bruner–Catanzaro–May · Characteristic classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter V, §4, for the homology Thom isomorphism.
- [Laures · Characteristic numbers from 2-cocycles on formal groups](https://math.ruhr-uni-bochum.de/fileadmin/content/Mathematik/Arbeitsbereiche/Gruppe_Laures/Characteristic_numbers_from_2-cocyles_on_formal_groups.pdf) — §3, paragraph preceding Proposition 3.4, for the $L-1$ convention.
