---
kind: Homology
browse: maps
objects: [en, em-spaces]
aliases: ['coefficient matrix in completed E homology of K(A,q)', 'pushforward between abelian Eilenberg Mac Lane spaces in Lubin Tate theory']
related: [en-finite-abelian-eilenberg-maclane-maps, en-eilenberg-maclane-completed-homology]
names:
  - name: E_n homology free summand
    heading: The torus factor of $B(\mathbb Z^d\oplus P)$
  - Coefficient group map on completed E-homology of K(A,q)
  - Pushforward of a coefficient matrix in Morava E-homology
  - name: completed E homology of the classifying space of Z^d plus a finite abelian group
    heading: The torus factor of $B(\mathbb Z^d\oplus P)$
index:
  - Kronecker pairing
  - p-divisible group
  - exterior powers
---

# Maps induced by homomorphisms of abelian groups

## Result

Let $E=E_n$ at $p$ and $q\ge1$. For a homomorphism $f\colon A\to B$ of finite abelian groups, write
$$A_p=\bigoplus_{i=1}^a\mathbb Z/p^{r_i},\qquad B_p=\bigoplus_{j=1}^b\mathbb Z/p^{s_j},\qquad f(e_i)=\sum_j m_{ji}e'_j$$
where $e_i,e'_j$ are the standard generators and $m_{ji}\in\mathbb Z$. Choose $\binom{n-1}{q-1}$ coordinates $x$ on $H_q=\operatorname{Spf}E^0K(\mathbb Z,q+1)$. For the projections $\mathrm{pr}_i\colon A\to\mathbb Z/p^{r_i}$ and $\mathrm{pr}'_j\colon B\to\mathbb Z/p^{s_j}$, let
$$z_i=(\delta_{r_i}\circ K(\mathrm{pr}_i,q))^*x,\qquad
w_j=(\delta_{s_j}\circ K(\mathrm{pr}'_j,q))^*x,$$
where $\delta_s\colon K(\mathbb Z/p^s,q)\to K(\mathbb Z,q+1)$ is the [integral Bockstein](#reference/morava-e-eilenberg-maclane-cohomology?at=en-em-bockstein&heading=The+integral+Bockstein). As in the [cohomology calculation](#reference/morava-e-eilenberg-maclane-cohomology?at=en-finite-abelian-eilenberg-maclane-maps&heading=Pullback+of+a+coefficient+matrix), put
$$c_{ji}=\frac{p^{r_i}m_{ji}}{p^{s_j}}\in\mathbb Z,\qquad
P_j=K(f,q)^*w_j=[c_{j1}]_{H_q}(z_1)+_{H_q}\cdots+_{H_q}[c_{ja}]_{H_q}(z_a).$$
With $M^\vee=\operatorname{Hom}_{E_0}(M,E_0)$,
$$\begin{aligned}
K(f,q)_*\colon E^\vee_0 K(A,q)&\longrightarrow E^\vee_0 K(B,q)\\
\bigl(E_0[[z_1,\ldots,z_a]]/([p^{r_i}]_{H_q}(z_i))_i\bigr)^\vee
&\longrightarrow\bigl(E_0[[w_1,\ldots,w_b]]/([p^{s_j}]_{H_q}(w_j))_j\bigr)^\vee\\
\phi&\longmapsto\bigl(g(w_1,\ldots,w_b)\mapsto\phi(g(P_1,\ldots,P_b))\bigr).
\end{aligned}$$ {.primary}

## Details

### The torus factor of $B(\mathbb Z^d\oplus P)$

Let $E=E_n$ at $p$, and let $P$ be a finite abelian group. For the inclusion $\iota_i\colon S^1\hookrightarrow (S^1)^d\simeq B\mathbb Z^d$ of the $i$th factor, let
$$u_i=(\iota_i)_*(\Sigma 1)\in E^\vee_1 B\mathbb Z^d,\qquad \Sigma 1\in\widetilde E_1(S^1)\cong E_0.$$
The external product gives
$$E^\vee_*B(\mathbb Z^d\oplus P)\cong E^\vee_*B(P)\otimes_{E_*}\Lambda_{E_*}(u_1,\ldots,u_d),\qquad |u_i|=1.$$ {.computation}
Define $u'_j$ similarly for $B\mathbb Z^{d'}$. For a homomorphism $M\colon\mathbb Z^d\to\mathbb Z^{d'}$,
$$\begin{aligned}
(BM)_*\colon E^\vee_*B\mathbb Z^d&\longrightarrow E^\vee_*B\mathbb Z^{d'}\\
\Lambda_{E_*}(u_1,\ldots,u_d)&\longrightarrow\Lambda_{E_*}(u'_1,\ldots,u'_{d'})\\
u_i&\longmapsto\sum_j M_{ji}u'_j.
\end{aligned}$$

## Sources

- [Peterson · Coalgebraic formal curve spectra and spectral jet spaces (2020)](https://doi.org/10.2140/gt.2020.24.1) — Remark 3.3.3, p. 25, and Theorem 3.3.5 with Remark 3.3.6, pp. 27–28: use the natural continuous dual on the finite factors at odd primes. The all-prime torsion description and the normalization of the maps are as follows.
- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory (preprint)](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 3.4.1, Proposition 3.4.3 and Remark 3.4.5; Corollary 3.5.5 and Example 3.5.6 for the Bockstein torsion inclusions. Write a cyclic generator as $1/p^{r_i}$ to get the rescaling, then dualize each finite free factor.
- [Hesselholt–Nikolaus · Topological cyclic homology](https://arxiv.org/abs/1905.08984) — §1.1.3, stable splitting and multiplication of the circle; specialize to the even-periodic coefficient spectrum, where the image of $\eta$ is zero.
