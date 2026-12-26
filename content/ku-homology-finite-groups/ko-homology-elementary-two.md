---
kind: Homology
objects: [finite-abelian, real-projective, bcp, ko-periodic]
aliases:
  - 'KO_*(RP^∞)'
  - 'KO homology of BO(1)'
  - 'periodic KO-homology of an elementary abelian 2-group'
  - 'action of eta on real K-homology of real projective space'
related: [ko-b-elementary-two, ko-anderson, ku-bg-finite-homology, ku-ko-coefficients]
names:
  - KO-homology of elementary abelian 2-groups
  - Real K-homology of RP infinity
index:
  - Anderson duality
  - sign representation
  - Prüfer group
  - stable Hopf map
---

# $\mathrm{KO}_*(B(C_2)^r)$ and the coefficient action

## Scope

Let $r\ge0$ and let $\mathbb Z/2^\infty=\mathbb Z[1/2]/\mathbb Z$ be the Prüfer $2$-group. Then

## Result

$$\widetilde{\mathrm{KO}}_d(B(C_2)^r)\cong\begin{cases}
(\mathbb Z/2)^{2^r-1},&d\equiv1,2\pmod8,\\
(\mathbb Z/2^\infty)^{2^r-1},&d\equiv3,7\pmod8,\\
0,&d\equiv0,4,5,6\pmod8.
\end{cases}$$ {.primary}

## Details

### Multiplication by the coefficient classes

Let $\eta,\alpha,\beta$ denote the classes in $\mathrm{KO}_1,\mathrm{KO}_4,\mathrm{KO}_8$. The summands of the reduced homology groups correspond to nonempty subsets $S\subseteq\{1,\ldots,r\}$ under the duality
$$\widetilde{\mathrm{KO}}_d(B(C_2)^r)\cong\operatorname{Hom}_{\mathrm{cts}}\left(\widetilde{\mathrm{KO}}^{d+5}(B(C_2)^r),\mathbb Q/\mathbb Z\right).$$

The cohomology group has the augmentation-adic topology and $\mathbb Q/\mathbb Z$ is discrete. Let $y_S=\prod_{i\in S}([\lambda_i]-1)$ for the [sign lines](#reference/k-theory-finite-abelian-groups?at=ko-b-elementary-two) $\lambda_i$ on $B(C_2)^r$. In the summand indexed by $S$, a character is determined by its value on the corresponding class below. In degrees $1$ and $2$, the nonzero value is $\tfrac12\bmod\mathbb Z$.

$$\begin{array}{c|cccc}
d&1&2&3&7\\\hline
\text{class in degree }d+5&\eta^2\beta^{-1}y_S&\eta\beta^{-1}y_S&\beta^{-1}y_S&\alpha\beta^{-2}y_S
\end{array}$$

On each summand the nonzero actions of $\eta$ and $\alpha$, up to periodicity by $\beta$, are

$$\begin{array}{c|cccc}
\text{degrees}&\text{source}&&\text{target}&\text{map}\\\hline
1\to2&\mathbb Z/2&\xrightarrow{\eta}&\mathbb Z/2&x\longmapsto x\\
2\to3&\mathbb Z/2&\xrightarrow{\eta}&\mathbb Z/2^\infty&1\longmapsto\tfrac12\bmod\mathbb Z\\
3\to7&\mathbb Z/2^\infty&\xrightarrow{\alpha}&\mathbb Z/2^\infty&z\longmapsto4z\\
7\to11&\mathbb Z/2^\infty&\xrightarrow{\alpha}&\mathbb Z/2^\infty&z\longmapsto z
\end{array}$$ {.computation}

### The duality shift {.explanation}

Fix a $\mathrm{KO}$-module equivalence $I_{\mathbb Z}\mathrm{KO}\simeq\Sigma^4\mathrm{KO}$. For a finite based complex $X$, apply the Anderson universal coefficient sequence to $\mathrm{KO}\otimes D X$, where $DX$ is the Spanier–Whitehead dual of the reduced suspension spectrum of $X$. Its Anderson dual is $\Sigma^4\mathrm{KO}\otimes\Sigma^\infty X$. Thus $\widetilde{\mathrm{KO}}_d(X)$ lies in the natural exact sequence

$$\begin{aligned}
0&\longrightarrow\operatorname{Ext}^1_{\mathbb Z}(\widetilde{\mathrm{KO}}^{d+5}(X),\mathbb Z)\\
&\longrightarrow\widetilde{\mathrm{KO}}_d(X)\\
&\longrightarrow\operatorname{Hom}_{\mathbb Z}(\widetilde{\mathrm{KO}}^{d+4}(X),\mathbb Z)\longrightarrow0.
\end{aligned}$$

For the finite join approximations of $B(C_2)^r$, the real completion theorem identifies the pro-system of reduced cohomology groups with the reduced augmentation quotients. These quotients are finite. In degree zero they are $I/I^n$, where $I\subset\mathrm{RO}((C_2)^r)$ is the augmentation ideal. The filtered colimit therefore kills the Hom term and identifies the Ext term with the continuous dual of $\widetilde{\mathrm{KO}}^{d+5}(B(C_2)^r)$ with discrete target $\mathbb Q/\mathbb Z$.

The coefficient action is dual to multiplication on those coordinates. In particular $\alpha\cdot\alpha\beta^{-2}=4\beta^{-1}$ accounts for the factor $4$ in the degree-$3$ action, and $\eta\cdot\beta^{-1}=\eta\beta^{-1}$ reduces its integral coordinate modulo $2$.

### Example. Real projective space

For $B C_2=\mathbb{RP}^\infty$,
$$\ker\left(\mathrm{KO}_3(\mathbb{RP}^\infty)\xrightarrow{\alpha}\mathrm{KO}_7(\mathbb{RP}^\infty)\right)\cong\mathbb Z/4,\qquad
\mathrm{KO}_7(\mathbb{RP}^\infty)\xrightarrow[\sim]{\alpha}\mathrm{KO}_{11}(\mathbb{RP}^\infty).$$

## Sources

- [Heard–Stojanoska · K-theory, reality, and duality (2014)](https://arxiv.org/abs/1401.2581v2) — §2, (2.a–b) and Proposition 2.2, and Theorem 8.1 for integral Anderson self-duality as a $\mathrm{KO}$-module. Apply the finite-complex duality sequence before passing to $B(C_2)^r$.
- [Atiyah–Segal · Equivariant K-theory and completion (1969)](https://doi.org/10.4310/jdg/1214428815) — §2, p. 3, for the finite join model; Theorem 7.1, p. 14, for the isomorphism of pro-rings, not just their limits; Proposition 8.1, p. 15, for the real-type decomposition.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Lemma 4.5, p. 12, for the coefficient actions, including $2\eta=0$ and $\alpha^2=4\beta$.
