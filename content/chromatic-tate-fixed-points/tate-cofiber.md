---
kind: Group cohomology
objects: [hz, bcp]
related: [orbits-induced, norm-modules, geometric-integral]
names:
  - Cofiber of the norm
  - Tate cohomology of cyclic groups
  - Tate cohomology of C_p
  - Tate cohomology of Cp
  - name: Tate construction of the integers
    heading: Example. The integers
  - name: Tate of HZ
    heading: Example. The integers
  - name: Tate fixed points of the integers
    heading: Example. The integers
  - Tate cohomology of Eilenberg–MacLane spectra
index:
  - Tate cohomology
  - norm map
---

# The norm and Tate cohomology

## Result

For a finite group $G$ acting on a spectrum $X$, the Tate construction is the cofiber of the [norm](#reference/homotopy-orbits-fixed-points?at=norm-modules),
$$X_{hG}\xrightarrow{\mathrm{Nm}}X^{hG}\longrightarrow X^{tG}.$$

For the Eilenberg–MacLane spectrum of a $G$-module $M$, this gives the classical Tate cohomology groups. Write $N\colon M_G\to M^G$ for the [norm on coinvariants](#reference/homotopy-orbits-fixed-points?at=norm-modules). Then
$$\pi_{-q}(M^{tG})\cong\widehat H^q(G;M)=
\begin{cases}
H^q(G;M)&q>0,\\
\operatorname{coker}N&q=0,\\
\ker N&q=-1,\\
H_{-q-1}(G;M)&q<-1.
\end{cases}$$ {.primary}

## Details

### Example. The integers

Let $C_p$ act trivially on $\mathbb Z$. In degree zero the norm is multiplication by $p$. In all other degrees at least one of its [source and target groups](#reference/homotopy-orbits-fixed-points?at=norm-modules) vanishes.

Let $L$ be the tautological line bundle on $\mathbb{CP}^\infty$. Along $BC_p\to BS^1\simeq\mathbb{CP}^\infty$, $c_1(L)$ restricts to a generator $z\in H^2(BC_p;\mathbb Z)$. The map from homotopy fixed points to Tate fixed points is
$$\begin{aligned}
\pi_*(\mathbb Z^{hC_p})\cong H^*(BC_p;\mathbb Z)&\longrightarrow \pi_*(\mathbb Z^{tC_p})\\
\mathbb Z[z]/(pz)&\longrightarrow\mathbb F_p[z^{\pm1}]\\
z&\longmapsto z.
\end{aligned}$$
Inverting $z$ forces $p=0$, killing exactly the image $p\mathbb Z$ of the norm. The negative powers of $z$ account for the positive-degree homology of $BC_p$. For $j\ge1$ the boundary map is an isomorphism
$$\partial\colon\pi_{2j}(\mathbb Z^{tC_p})=\mathbb F_p\{z^{-j}\}
\xrightarrow{\ \cong\ } H_{2j-1}(BC_p;\mathbb Z).$$

### Free orbits

For the regular module $\mathbb Z[C_p]$ the norm is an equivalence. More generally, for any spectrum $Y$ with $G$ acting by left translation on the summands,
$$\Bigl(\bigoplus_{g\in G}Y\Bigr)^{tG}\simeq0.$$
The [norm on a free orbit](#reference/homotopy-orbits-fixed-points?at=orbits-induced) identifies with the identity of $Y$.

For $G=C_p$, killing free orbits also describes [geometric fixed points](#reference/geometric-fixed-points?at=geometric-integral). In this case $X^{tC_p}$ is the spectrum of geometric fixed points of the Borel completion of $X$.

### Dependence on the action {.continuation}

For fixed $G$ and $X$, the norm $X_{hG}\to X^{hG}$ can be an equivalence for one action of $G$ on $X$ and fail to be one for another.

## Sources

- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=13) — Definition I.1.13, the following example on p. 14, and Lemma I.3.8(i). The degree-two homotopy generator is inverse to the degree-two cohomology generator.
- [Hedenlund · The Tate construction and spectral sequences (2018)](https://www.math.ru.nl/~sagave/east2018/tate_construction_talk_EAST2018.pdf#page=2) — §1.2, including Example 1.3.
