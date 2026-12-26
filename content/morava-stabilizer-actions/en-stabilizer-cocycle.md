---
kind: Group actions
objects:
  - morava-stabilizer
  - en
names:
  - Lubin Tate action on the periodicity generator
  - Morava stabilizer cocycle t0
title: The action in every degree
---

# The action in every degree

## Result

Fix a prime $p$ and a height $n\ge1$, and put $q=p^n$. For Morava $E$-theory $E=E_n$ associated to the Honda law $\Gamma_n$ over $k=\mathbb F_q$, write $E_*=E_0[u^{\pm1}]$ with $E_0=W(k)[[u_1,\ldots,u_{n-1}]]$ and $|u|=-2$.

An element $\alpha=(g,\tau)$ of the [extended Morava stabilizer group](#reference/morava-stabilizer-groups?at=honda-stabilizer-units) $\mathbb G_n$ acts on $u$ by $\alpha_*(u)=t_0(\alpha)u$. Thus the continuous left action on $E_{2d}$ for $d\in\mathbb Z$ is given by
$$
\begin{aligned}
\alpha_*:E_0 u^{-d}&\longrightarrow E_0 u^{-d},\\
r u^{-d}&\longmapsto\alpha_*(r)\,t_0(\alpha)^{-d}u^{-d}.
\end{aligned}
$$ {.primary}

To describe both $\alpha_*:E_0\to E_0$ and the unit $t_0(\alpha)$, let $F$ be the universal deformation of $\Gamma_n$ and write $\mathfrak m=(p,u_1,\ldots,u_{n-1})$. There is a unique pair consisting of a ring automorphism $\alpha_*$ extending the Witt lift of $\tau$ and an isomorphism
$$
h_\alpha:\alpha_*F\xrightarrow{\ \cong\ }F,\qquad
h_\alpha\bmod\mathfrak m=g,\qquad t_0(\alpha)=h_\alpha'(0).
$$
Here $\alpha_*F$ is obtained by applying $\alpha_*$ to the coefficients of $F$. We use Araki coordinates, in which $F$ is $p$-typical with $p$-series
$$
[p]_F(x)=px+_F\sum^{F}_{1\le i<n}u_i x^{p^i}+_F x^q .
$$
Here the sum is taken in $F$. At height one the formula reads $[p]_F(x)=px+_F x^p$.

## Details

### The cocycle $t_0$ {.paragraph}

If $g$ has [digit expansion](#reference/morava-stabilizer-groups?at=honda-stabilizer-units) $\sum_{i\ge0}[a_i]S^i$, where $[a_i]$ denotes the Teichmüller lift of $a_i$, then the corresponding expansion of $h_\alpha$ is
$$
\begin{aligned}
h_\alpha(x)&=t_0(\alpha)x+_F t_1(\alpha)x^p+_F t_2(\alpha)x^{p^2}+_F\cdots,\\
t_i(\alpha)&\equiv a_i\pmod{\mathfrak m}.
\end{aligned}
$$
The linear coefficient defines a crossed homomorphism $t_0:\mathbb G_n\to E_0^\times$,
$$
t_0(\alpha\beta)=t_0(\alpha)\,\alpha_*(t_0(\beta)).
$$
Since $\widetilde E_0(S^2)=E_{-2}=E_0u$, the cocycle for a double suspension is $t_0$. For the [determinant twist](#reference/morava-stabilizer-groups?at=stabilizer-determinant) the cocycle is $\alpha\mapsto\det(\alpha)$.

### Explanation {.explanation}

For $g\in\mathbb S_n$, choose any power series $\widetilde g$ lifting $g$ with zero constant term. Since $g$ is an automorphism of $\Gamma_n$, the law $\widetilde g^{-1}F(\widetilde g(x),\widetilde g(y))$ is again a deformation of $\Gamma_n$. By Lubin–Tate theory there is a unique classifying map $g_*$ together with an isomorphism from $g_*F$ to this law reducing to the identity. Composing that isomorphism with $\widetilde g$ gives $h_g$. For a general element $(g,\tau)$ we still have $h_{(g,\tau)}=h_g$, since $\tau$ acts on Witt coefficients and fixes the parameters.

The chosen coordinate identifies $u\in E_{-2}$ with a generator of the Lie algebra of the universal deformation. Thus $\alpha_*(u)$ is given by the differential of $h_\alpha$, namely $\alpha_*(u)=t_0(\alpha)u$. By uniqueness we have $h_{\alpha\beta}=h_\alpha\circ\alpha_*h_\beta$, and differentiating at zero gives the cocycle identity.

### Example. Reduction to the residue field

On $E_*/\mathfrak m=k[u^{\pm1}]$ the action reduces to $c u^{-d}\mapsto\tau(c)a_0^{-d}u^{-d}$. In particular, the [strict stabilizer](#reference/morava-stabilizer-groups?at=honda-stabilizer-filtration) acts trivially on this quotient.

## Sources

- [Devinatz–Hopkins · The action of the Morava stabilizer group on the Lubin–Tate moduli space of lifts (1995)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/dh95.pdf) — §1, pp. 672–674, on the graded lift. Their generators are Hazewinkel’s (p. 669)
- [Goerss–Hopkins · Comparing dualities in the $K(n)$-local category (2020)](https://arxiv.org/pdf/2011.02011) — (1.1), Remarks 1.3–1.6, (1.7), and Remark 3.1
- [Lader · Une résolution projective pour le second groupe de Morava pour $p\ge 5$ et applications (2013)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Lader.pdf) — §1.1, (1.2)–(1.5), for the series and its reduction
- [Barthel–Schlank–Stapleton–Weinstein · On Hopkins’ Picard group (2025)](https://math.bu.edu/people/jsweinst/OnHopkinsPicardGroup.pdf) — §2.2 and Remark 2.5.3, for the Lie algebra and the two twists over $\overline{\mathbb F}_p$
