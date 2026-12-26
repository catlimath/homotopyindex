---
kind: Group actions
objects:
  - morava-stabilizer
  - en
names:
  - Invariant ideals of Morava E theory
  - Stabilizer action on the classes vi
title: Invariant ideals and the classes $v_i$
---

# Invariant ideals and the classes $v_i$

## Result

In [Araki coordinates](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle) for $E=E_n$, put $u_n=1$. Each ideal $I_i=(p,u_1,\ldots,u_{i-1})$ for $1\le i\le n$ is invariant under $\mathbb G_n$. For $\alpha\in\mathbb G_n$ we have in $E_*/I_i$
$$
\begin{aligned}
\alpha_*(u_i)&=t_0(\alpha)^{p^i-1}u_i,\\
\alpha_*(v_i)&=v_i,\qquad v_i=u_i u^{1-p^i}\in E_{2(p^i-1)}/I_i.
\end{aligned}
$$ {.primary}

Here $u$ is the periodicity generator of degree $-2$. Since $\alpha_*(u)=t_0(\alpha)u$, the factors of $t_0(\alpha)$ in the actions on $u_i$ and $u^{1-p^i}$ cancel. In particular $v_n=u^{1-p^n}$ is invariant modulo the maximal ideal.

## Details

### Explanation {.explanation}

The lifted coordinate change $h_\alpha:\alpha_*F\to F$ satisfies
$$
h_\alpha([p]_{\alpha_*F}(x))=[p]_F(h_\alpha(x)).
$$
We argue by induction, starting with the invariant ideal $I_1=(p)$. If $I_i$ is invariant, the two $p$-series modulo $I_i$ begin with $\alpha_*(u_i)x^{p^i}$ and $u_i x^{p^i}$, respectively. Comparing coefficients of $x^{p^i}$ in the identity above gives $t_0\alpha_*(u_i)=u_i t_0^{p^i}$. Since $t_0$ is a unit, this gives the formula for $\alpha_*(u_i)$ and, for $i<n$, shows that $I_{i+1}=I_i+(u_i)$ is invariant.

### The first parameter before reduction {.paragraph}

For $n\ge2$, write $h_\alpha(x)=t_0x+_F t_1x^p+_F\cdots$. Then in $E_0$ we have
$$
\alpha_*(u_1)=t_0^{p-1}u_1+(p-p^p)\frac{t_1}{t_0}.
$$
The factor $p-p^p$ in the correction term depends on the choice of Araki coordinates.

### Explanation {.explanation}

Before reducing modulo $p$ we must retain the linear term $px$ in both $p$-series. Comparing coefficients of $x^p$ now gives
$$
t_0\alpha_*(u_1)+p^p t_1=pt_1+u_1 t_0^p.
$$
No mixed terms contribute, since in the formal sum of a linear term and a term of degree $p$ they all have degree at least $p+1$.

### Example. The class $v_1$ at height two

For $g=1+S\in\mathbb S_2$ both initial digits are $1$, so $t_0\equiv t_1\equiv1$ modulo $(p,u_1)$. Applying the formula in $E_0$ to the representative $v_1=u_1u^{1-p}$ gives
$$
g_*(v_1)-v_1=(p-p^p)t_1t_0^{-p}u^{1-p}.
$$
Since $t_0$ and $t_1$ are units, this difference vanishes modulo $p$ but remains nonzero modulo $p^2$.

## Sources

- [Goerss–Hopkins · Comparing dualities in the $K(n)$-local category (2020)](https://arxiv.org/pdf/2011.02011) — (1.1) and (1.7), for the $v_i$ and $t_0$
- [Davis · A computation of the action of the Morava stabilizer group on the Lubin–Tate deformation ring (2022)](https://arxiv.org/pdf/2201.08913) — (4.1) and Theorem 4.2 for $i=n-1$. The comparison above works successively for every $i$
- [Lader · Une résolution projective pour le second groupe de Morava pour $p\ge 5$ et applications (2013)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Lader.pdf) — Lemma 1.6 at height two. The degree-$p$ calculation is unchanged at higher heights
