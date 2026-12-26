---
kind: Cohomology
objects: [cp, ko-periodic, ku-periodic]
aliases:
  - 'KO^*(CP∞)'
  - 'real K-theory of BU(1)'
  - 'periodic real K-cohomology of K(Z,2)'
related: [cp-finite-ko, cp-general-cohomology, cp-real-k-homology, ku-ko-coefficients]
names:
  - KO cohomology of CP infinity
  - complexification on KO of CP infinity
  - real K theory of infinite complex projective space
  - name: complexification on reduced KO cohomology of CP∞
    heading: Complexification on the reduced part
index:
  - realification
  - term: complexification
    principal: true
  - complex conjugation
---

# Real $K$-theory of $\mathbb{CP}^\infty$

## Result

Let $x=[L]-1\in\mathrm{KU}^0(\mathbb{CP}^\infty)$ for the tautological complex line $L$, and let $u\in\mathrm{KU}^{-2}(*)$ be the Bott unit. Set $y_i=r(u^ix)$, $|y_i|=-2i$, for $i\in\mathbb Z$, where $r$ is realification.

The reduced groups and their cup products are

$$\begin{aligned}
\widetilde{\mathrm{KO}}^{-2i}(\mathbb{CP}^\infty)&=y_i\,\mathbb Z[[y_0]],&\qquad \widetilde{\mathrm{KO}}^{1-2i}(\mathbb{CP}^\infty)&=0,\\
y_i y_j&=\begin{cases}(y_0+4)y_{i+j},&i,j\text{ both odd},\\ y_0y_{i+j},&\text{otherwise}.\end{cases}
\end{aligned}$$ {.primary}

The basepoint summand is

$$\mathrm{KO}^*(*)=\mathbb Z[\eta,\alpha,\beta^{\pm1}]/(2\eta,\eta^3,\eta\alpha,\alpha^2-4\beta),\qquad (|\eta|,|\alpha|,|\beta|)=(-1,-4,-8).$$

With $c(\alpha)=2u^2$ and $c(\beta)=u^4$ under complexification, the coefficient action is $\eta y_i=0$, $\alpha y_i=2y_{i+2}$, $\beta y_i=y_{i+4}$. In particular $\mathrm{KO}^0(\mathbb{CP}^\infty)=\mathbb Z[[y_0]]$.

## Details

### Complexification on the reduced part

Let $L$ be the tautological line on $\mathbb{CP}^\infty$ and $u\in\mathrm{KU}^{-2}(*)$ the Bott unit. Write $x=[L]-1$, $y_i=r(u^ix)$ for realification $r$, and $\bar x=(1+x)^{-1}-1$. Complexification is injective on the reduced groups and acts by

$$\begin{aligned}
c\colon\widetilde{\mathrm{KO}}^{-2i}(\mathbb{CP}^\infty)&\longrightarrow\widetilde{\mathrm{KU}}^{-2i}(\mathbb{CP}^\infty)\\
y_i\,\mathbb Z[[y_0]]&\longrightarrow u^i x\,\mathbb Z[[x]]\\
y_i&\longmapsto u^i\bigl(x+(-1)^i\bar x\bigr),\\
y_i f(y_0)&\longmapsto u^i\bigl(x+(-1)^i\bar x\bigr) f(x+\bar x).
\end{aligned}$$ {.computation}

The coefficient maps on the basepoint summand are in [complexification and realification](#reference/periodic-topological-k-theory?at=ku-ko-coefficients).

## Sources

- [Civan–Ray · Homotopy decompositions and K-theory of Bott towers (2005)](https://arxiv.org/abs/math/0408261v1) — before (2.14), p. 6, for $[L]-1$ and conjugation on $v$; §5, (5.1)–(5.4), pp. 12–13, for realification, the completed presentation and the even-degree groups. They write $K^*(X)$ and $KO^*(X)$ for reduced cohomology (p. 1). Their product relations $u_i u_j=u_{i-2}u_{j+2}$ and the odd-odd relation give the two displayed cases.
- [Astey et al. · The $KO^*$-rings of $BT^m$, the Davis–Januszkiewicz spaces and certain toric manifolds (2014)](https://arxiv.org/abs/1007.0069v1) — (1.7)–(1.8) for the Bott sequence and $cr=1+\text{conjugation}$; Lemma 4.3, p. 19, for the coefficient action on realifications. The reduced groups above are torsion-free, so $rc=2$ makes complexification injective there.
