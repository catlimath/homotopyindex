---
kind: Group actions
objects:
  - en
  - morava-stabilizer
aliases:
  - Explicit action of G24 (quaternions i, j, k and omega) on the height-2 Morava E-theory coefficients at p = 2
  - G24 action on E_2 at p = 2
  - action of Q8 on E_2 coefficients
  - quaternion action on Lubin-Tate ring p = 2
  - i_*(u_1) = (u_1+2)/(u_1-1)
  - Strickland curve y^2+3u1xy+(u1^3-1)y=x^3
  - Beaudry elliptic curve formal group action
  - action of i, j, k, omega on u_1 and u
  - G24 action on v_1 and u^{-1}
  - Aut of supersingular curve y^2+y=x^3 acting on E_2
  - '$G_{24}=Q_8\rtimes C_3$ acting on $\pi_*E_2$ at $p=2$: exact formulas for $\omega$ and $i$'
  - 'The action of $G_{24}$ on $\pi_*E_2$ at $p=2$: $i$, $j$, $k$ and $\omega$'
names:
  - G24 action at p=2
  - G24 action on E_2 at 2
  - Q8 action on E_2 at 2
  - quaternion action on height two Lubin–Tate coefficients
  - quaternion generators j and k on height two Morava E-theory in elliptic coordinates at 2
  - quaternion action modulo 2 on the elliptic Lubin–Tate parameter at height two
  - c4 c6 and Delta as G24 invariants of height two Morava E-theory at 2
  - Frobenius conjugation of quaternion generators in the extended elliptic stabilizer at 2
  - comparison of elliptic and Honda formal groups over F4 at height two
index:
  - supersingular elliptic curve
  - quaternion group
  - modular discriminant
  - Honda formal group
  - Galois action
title: The elliptic $G_{24}$ action at height two and $p=2$
---

# The elliptic $G_{24}$ action at height two and $p=2$

## Result

Let $C$ be the supersingular elliptic curve $y^2+y=x^3$ over $\mathbb F_4$. For the Morava $E$-theory $E_C$ of its formal group, take the deformation
$y^2+3u_1xy+(u_1^3-1)y=x^3$.
Then $(E_C)_*=W(\mathbb F_4)[[u_1]][u^{\pm1}]$ with $|u|=-2$. Here $u_1$ is the parameter of this curve, distinct from the [Honda parameter in Araki coordinates](#reference/morava-stabilizer-actions?at=en-stabilizer-cocycle).

Fix a primitive cube root $\zeta\in\mathbb F_4$ and write $\zeta$ also for its Teichmüller lift. The generators $\omega(x,y)=(\zeta x,y)$ and $i(x,y)=(x+1,y+x+\zeta)$ of $G_{24}=\operatorname{Aut}_{\mathbb F_4}(C)\cong Q_8\rtimes C_3$ act on the left by
$$
\begin{aligned}
\omega_*(u_1)&=\zeta u_1,&\omega_*(u)&=\zeta u,\\
i_*(u_1)&=\frac{u_1+2}{u_1-1},&
i_*(u)&=\frac{\zeta^2-\zeta}{u_1-1}\,u .
\end{aligned}
$$ {.primary}

Both fix $W(\mathbb F_4)$. Replacing $i$ by $i^{-1}$ leaves the action on $u_1$ unchanged and reverses the sign on $u$.

## Details

### Explanation {.explanation}

In Beaudry’s notation the left actions of $\omega$ and $i$ are the right actions of $a=\omega^{-1}$ and $b=i^{-1}$. The changes of Weierstrass coordinates for $a$ and $b$ have scale factors $\zeta$ and $(\zeta^2-\zeta)/(u_1-1)$. Their derivatives at the identity are the reciprocals of these factors, so the right action multiplies $u$ by the scale factors themselves.

The substitution $f(u_1)=(u_1+2)/(u_1-1)$ is an involution. Since $f(u_1)-1=3/(u_1-1)$ and $(\zeta^2-\zeta)^2=-3$, applying $i_*$ twice sends $u$ to $-u$, as required by $i^2=[-1]_C$.

### Example. A class in degree two

The element $u_1u^{-1}\in\pi_2 E_C$ is fixed by $\omega$, and
$$
i_*(u_1u^{-1})=\frac{u_1+2}{\zeta^2-\zeta}\,u^{-1}.
$$
Since $\zeta^2-\zeta\equiv1\pmod2$, the reduction of this class modulo $2$ is fixed by $G_{24}$.

## Sources

- [Beaudry · Towards the homotopy of the $K(2)$-local Moore spectrum at $p=2$ (2017)](https://arxiv.org/pdf/1501.06082) — Theorem 2.1.1, (2.2.1)–(2.2.2), (2.3.1), and §2.4 for the left action. See also Warning 4.1.4 on coordinates
