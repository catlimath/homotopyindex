---
title: 'Completed $E_n$-homology of $K(\mathbb Z/p^r,q)$'
kind: Homology
objects: [en, em-spaces]
aliases:
  - 'Completed Morava E-homology of K(Z/p^r,q)'
  - 'The completed Morava $E$-homology $E^\vee_*K(\mathbb Z/p^r,q)$'
  - 'K(n)-local E_n homology of Eilenberg Mac Lane spaces'
  - 'E_0^vee K(Z/p^r,q)'
  - 'E-completed homology of finite cyclic Eilenberg Mac Lane spaces'
  - 'alternating characters on formal group torsion'
  - 'completed Morava E homology of K(A,q) for finite abelian p-groups'
  - 'completed Morava E homology of K(A,q) for a finite abelian group'
related: [en-eilenberg-maclane-cohomology, kn-eilenberg-maclane-hopf-ring, morava-e-coefficients]
names:
  - Alternating characters and the Pontryagin ring of K(Z/p^r,q)
  - Rank of completed Morava E-homology of K(Z/p^r,q)
  - name: completed Morava E Pontryagin rings of K(A,q) for finite abelian A
    heading: Finite abelian coefficient groups
  - name: alternating character scheme in completed Morava E homology of Eilenberg Mac Lane spaces
    heading: Alternating characters
index:
  - term: alternating characters
    principal: true
  - Cartier dual
  - term: Pontryagin product
    principal: true
  - Hopf algebra
---

# The Pontryagin algebra of $K(\mathbb Z/p^r,q)$

## Result

Let $E=E_n$ be Morava $E$-theory at $p$. Write $E^\vee_*X=\pi_*L_{K(n)}(E\otimes\Sigma^\infty_+X)$ and $M^\vee=\operatorname{Hom}_{E_0}(M,E_0)$.

For $1\le q\le n$, choose coordinates $x=(x_1,\ldots,x_c)$ on $H_q=\operatorname{Spf} E^0K(\mathbb Z,q+1)$, where $c=\binom{n-1}{q-1}$. For $r\ge1$, let $z=(z_1,\ldots,z_c)=\delta_r^*x$ for the [integral Bockstein](#reference/morava-e-eilenberg-maclane-cohomology?at=en-em-bockstein&heading=The+integral+Bockstein) $\delta_r\colon K(\mathbb Z/p^r,q)\to K(\mathbb Z,q+1)$. Then
$$E^\vee_*K(\mathbb Z/p^r,q)\cong
\begin{cases}
E_*\otimes_{E_0}\bigl(E_0[[z_1,\ldots,z_c]]/([p^r]_{H_q}(z)_1,\ldots,[p^r]_{H_q}(z)_c)\bigr)^\vee&1\le q\le n,\\
E_*&q>n.
\end{cases}$$ {.primary}
This is free of rank $p^{r\binom nq}$ over $E_*$. For $1\le q\le n$, let $X=K(\mathbb Z/p^r,q)$. Write $\mu\colon X\times X\to X$ for addition and $\Delta\colon X\to X\times X$ for the diagonal. For $\phi,\psi\in E^\vee_0X$ and $f,g\in E^0X$, the Pontryagin product and coproduct are given by
$$\begin{aligned}
(\phi\psi)(f)&=(\phi\otimes\psi)(\mu^*f)=(\phi\otimes\psi)\bigl(f(z+_{H_q}w)\bigr),\\
(\Delta_*\phi)(f\otimes g)&=\phi(fg),
\end{aligned}$$ {.computation}
where $z=\mathrm{pr}_1^*(\delta_r^*x)$ and $w=\mathrm{pr}_2^*(\delta_r^*x)$ on $X\times X$.

## Details

### Explanation {.explanation}

For $X=K(\mathbb Z/p^r,q)$, Hopkins–Lurie give an equivalence of $E$-modules and a reduction isomorphism
$$L_{K(n)}(E\otimes\Sigma^\infty_+X)\simeq E^{\oplus p^{r\binom nq}},\qquad
E^\vee_0X/\mathfrak m\cong (E/\mathfrak m)_0X,$$
where $\mathfrak m$ is the maximal ideal of $E_0$. The Kronecker pairing identifies $E^\vee_0X$ with the dual of the [cohomology ring](#reference/morava-e-eilenberg-maclane-cohomology?at=en-eilenberg-maclane-cohomology). We have $\mu^*(\delta_r^*x)=z+_{H_q}w$ and $\Delta^*(f\otimes g)=fg$.

### Products and coproducts in a dual basis

Let $E=E_n$ and $X=K(\mathbb Z/p^r,q)$. Choose an $E_0$-basis $(a_i)$ of $E^0X$ and let $(b_i)$ be the dual basis of $E^\vee_0X$. For addition $\mu\colon X\times X\to X$ and the diagonal $\Delta\colon X\to X\times X$,
$$\begin{aligned}
\mu^*a_k=\sum_{i,j}u_{ij}^k\,a_i\otimes a_j
&\quad\Longrightarrow\quad b_i b_j=\sum_k u_{ij}^k b_k,\\
a_i a_j=\sum_k m_{ij}^k a_k
&\quad\Longrightarrow\quad \Delta_* b_k=\sum_{i,j}m_{ij}^k\,b_i\otimes b_j.
\end{aligned}$$

### Alternating characters

Let $\mathbb G$ be the formal group of $E=E_n$, and let $D$ denote Cartier duality. For $q,r\ge1$, the Pontryagin algebra is the coordinate ring of the Cartier dual of the [cohomology scheme](#reference/morava-e-eilenberg-maclane-cohomology?at=en-eilenberg-maclane-cohomology),
$$\operatorname{Spec}E^\vee_0K(\mathbb Z/p^r,q)
\cong D(H_q[p^r])\cong\operatorname{Alt}^{(q)}_{\mathbb G[p^r]},\qquad H_q=\operatorname{Spf}E^0K(\mathbb Z,q+1).$$ {.computation}
Here $\operatorname{Alt}^{(q)}_{\mathbb G[p^r]}$ parametrizes maps $a\colon \mathbb G[p^r]^q\to\mathbb G_m$ that are homomorphisms in each variable, with
$$a(\ldots,x,y,\ldots)=a(\ldots,y,x,\ldots)^{-1}.$$
For $q=1$ this gives $D(\mathbb G[p^r])$. At $p=2$ and $q\ge2$ there is an additional condition. After any base change and any choice of $q-2$ inputs, the remaining pairing must be fppf-locally of the form $a(x,y)=c(x,y)/c(y,x)$ for a regular $\mathbb G_m$-valued group $2$-cocycle $c$ on $\mathbb G[p^r]$.

### Example. A multiplicative coordinate for $q=n$

Suppose $H_n=\operatorname{Spf}E^0K(\mathbb Z,n+1)\cong\widehat{\mathbb G}_m$ over $E_0$. For a [multiplicative coordinate](#reference/morava-e-eilenberg-maclane-cohomology?at=en-em-bockstein&heading=Example.+A+multiplicative+coordinate+for+%24q%3Dn%24) $T_r$ on $H_n[p^r]\cong\mu_{p^r}$,
$$E^\vee_0 K(\mathbb Z/p^r,n)\cong\operatorname{Map}(\mathbb Z/p^r,E_0)$$
with pointwise multiplication. The characteristic function of $j$ is dual to $T_r^j$.

### Finite abelian coefficient groups

Let $E=E_n$ at $p$, and let $A$ be finite abelian with $p$-primary subgroup $A_p=\bigoplus_i\mathbb Z/p^{r_i}$. For $q\ge1$, the inclusions $\iota_i\colon\mathbb Z/p^{r_i}\hookrightarrow A$ induce an isomorphism of Pontryagin algebras
$$\begin{aligned}
\bigotimes_i E^\vee_*K(\mathbb Z/p^{r_i},q)&\xrightarrow{\sim} E^\vee_*K(A,q)\\
\bigotimes_i b_i&\longmapsto\prod_i K(\iota_i,q)_*b_i.
\end{aligned}$$ {.computation}
The tensor product over $E_*$ is free of rank $|A_p|^{\binom nq}$.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 3.4.1 and Proposition 3.4.3, p. 83, for the Hopf algebra, module rank, evenness, and duality. Example 3.4.6, Construction 3.4.7, and Proposition 3.4.8, pp. 84–85, identify the cup product pairing; Definition 3.2.5, Construction 3.2.11 and Remarks 3.2.13–16, pp. 70–73, specify alternation, including at $p=2$. Remarks 5.3.3–4 and Example 5.3.36 for the top group and a multiplicative normalization. The function ring follows by Cartier duality.
