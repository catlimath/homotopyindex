---
title: 'Dihedral 2-groups · Restriction to the Klein four-subgroups and the center'
display: '$BE_1,BE_2,BZ\to BD_{2^n}$ on mod-$2$ cohomology · Restriction and detection'
kind: Cohomology
objects: [dihedral-group, finite-abelian, bcp, hf]
related: [dihedral-mod-two-cohomology, finite-abelian-mod-p-cohomology]
aliases:
  - 'restriction from D_8 to Klein four group'
  - 'detection of dihedral cohomology by elementary abelian subgroups'
  - 'restriction to the center of the dihedral group'
  - 'res D_{2^n} to C_2 x C_2'
arrows:
  - {from: finite-abelian, to: dihedral-group, role: named}
  - {from: bcp, to: dihedral-group, role: named}
names:
  - dihedral detection
  - dihedral cohomology restriction to the Klein four groups
  - restriction from D8 to its center in mod 2 cohomology
  - name: restriction from a dihedral 2-group to its rotation subgroup in mod 2 cohomology
    heading: Restriction to the rotation subgroup
index:
  - term: detection on elementary abelian subgroups
    principal: true
  - Stiefel–Whitney class
  - restriction to a cyclic subgroup
---

# Restriction to the Klein four-subgroups, the center, and the rotation subgroup

## Scope

Let $D_{2^n}=\langle r,s\rangle$ be the dihedral group of order $2^n$, with $r$ a rotation of order $2^{n-1}$, $s$ a reflection, and $n\ge3$. Write
$$r_c=r^{2^{n-2}},\qquad Z=\langle r_c\rangle,\qquad E_1=\langle s,r_c\rangle,\qquad E_2=\langle rs,r_c\rangle.$$
Let $x,y$ be dual to the images of $s,rs$ in the abelianization and $w=w_2(\sigma)$ for the standard plane representation.

## Result

Let $v_1,v_2\in H^1(BE_1;\mathbb F_2)$ be dual to $s,r_c$ and $u_1,u_2\in H^1(BE_2;\mathbb F_2)$ dual to $rs,r_c$. Let $t$ generate $H^1(BZ;\mathbb F_2)$.

$$\begin{aligned}
\mathrm{res}\colon H^*(BD_{2^n};\mathbb F_2)&\longrightarrow H^*(BE_1;\mathbb F_2)\times H^*(BE_2;\mathbb F_2)\\
\mathbb F_2[x,y,w]/(xy)&\longrightarrow\mathbb F_2[v_1,v_2]\times\mathbb F_2[u_1,u_2]\\
x&\longmapsto(v_1,\ 0)\\
y&\longmapsto(0,\ u_1)\\
w&\longmapsto\bigl(v_2(v_1+v_2),\ u_2(u_1+u_2)\bigr)
\end{aligned}$$ {.primary}

The pair of restrictions is injective. Restriction to the center is given by

$$\begin{aligned}
\mathrm{res}^{D_{2^n}}_Z\colon H^*(BD_{2^n};\mathbb F_2)&\longrightarrow H^*(BZ;\mathbb F_2)\\
\mathbb F_2[x,y,w]/(xy)&\longrightarrow\mathbb F_2[t]\\
x,\ y&\longmapsto0\\
w&\longmapsto t^2.
\end{aligned}$$ {.computation}

The image of $\mathrm{res}^{D_{2^n}}_Z$ is $\mathbb F_2[t^2]$.

## Details

### Restriction to the rotation subgroup

Let $a$ generate $H^1(B\langle r\rangle;\mathbb F_2)$ and let $z=c_1(\chi)\bmod 2$ for a faithful character $\chi\colon\langle r\rangle\hookrightarrow S^1$. Then
$$\begin{aligned}
H^*(BD_{2^n};\mathbb F_2)&\longrightarrow H^*(BC_{2^{n-1}};\mathbb F_2)\\
\mathbb F_2[x,y,w]/(xy)&\longrightarrow\Lambda(a)\otimes\mathbb F_2[z]\\
x,y&\longmapsto a,\qquad w\longmapsto z.
\end{aligned}$$ {.computation}

### Explanation {.explanation}

The rotation $r$ is the product of the two generating reflections. The restriction of $\sigma$ is the underlying real plane of a faithful complex line.

## Sources

- [Bhalerao–Joshi–Malik · Stiefel–Whitney classes of representations of dihedral groups](https://arxiv.org/abs/2307.14647) — v2, §4.1: definition of $E_1,E_2$ and their characters, Proposition 4.1 (detection) and equation (9) in its proof (restriction of $x,y,w$); the detection statement is also attributed there to Fiedorowicz–Priddy, Proposition 3.3.
- [Adem · Lectures on the cohomology of finite groups](https://arxiv.org/abs/math/0609776) — v1, §2.5, p. 4–5: restriction maps are maps of graded algebras and compose transitively, used for the composite to the center.
