---
kind: Homotopy groups
objects: [hz, c2-bredon]
related: [geometric-inversion, c2-integral-coefficients, tate-cofiber]
crossReferenceTitle: 'Geometric fixed points of constant integral coefficients for $C_2$'
names:
  - name: Geometric fixed points of constant integral coefficients
    heading: Example. Constant integral coefficients for $C_2$
  - name: Geometric fixed points of HZ
    heading: Example. Constant integral coefficients for $C_2$
  - Borel completion and Tate fixed points
  - Geometric fixed points and Tate fixed points for cyclic groups
index:
  - constant Mackey functor
  - Borel completion
  - sign representation
---

# Geometric fixed points and the Tate construction

## Result

For $G=C_p$ the only proper subgroup is the trivial group. In this case discarding all proper orbits means discarding the free orbits, and we can compare geometric and Tate fixed points directly.

Let $X$ be a genuine $C_p$-spectrum. Write $X^{C_p}$ for its categorical fixed points and $X^{hC_p}$ for the homotopy fixed points of the underlying action. There is a map of cofiber sequences
$$\begin{array}{ccccc}
X_{hC_p}&\longrightarrow&X^{C_p}&\longrightarrow&\Phi^{C_p}X\\
\Vert&&\downarrow&&\downarrow\\
X_{hC_p}&\xrightarrow{\mathrm{Nm}}&X^{hC_p}&\longrightarrow&X^{tC_p}.
\end{array}$$ {.primary}
The lower row is obtained from the upper one by replacing $X$ by its Borel completion $\widehat X=\operatorname{map}(\Sigma^\infty_{C_p,+}EC_p,X)$, where $\operatorname{map}$ is the internal mapping spectrum of genuine $C_p$-spectra. In particular,
$$\Phi^{C_p}\widehat X\simeq X^{tC_p}.$$ {.computation}

## Details

### Example. Constant integral coefficients for $C_2$

The genuine spectra $\underline{\mathbb Z}$ and $\widehat{\underline{\mathbb Z}}$ have the same underlying spectrum $\mathbb Z$ with trivial $C_2$-action. Borel completion inverts the [class $b=u_{2\sigma}/a_\sigma^2$](#reference/geometric-fixed-points?at=geometric-inversion) in the homotopy of geometric fixed points,
$$\begin{aligned}
\pi_*\Phi^{C_2}\underline{\mathbb Z}&\longrightarrow
\pi_*\Phi^{C_2}\widehat{\underline{\mathbb Z}}\cong\pi_*(\mathbb Z^{tC_2})\\
\mathbb F_2[b]&\longrightarrow\mathbb F_2[z^{\pm1}]\\
b&\longmapsto z^{-1}.
\end{aligned}$$
Here $z\in H^2(BC_2;\mathbb Z)$ is the [restriction of $c_1(L)$ from $\mathbb{CP}^\infty$](#reference/chromatic-tate-fixed-points?at=tate-cofiber), where $L$ is the tautological line bundle.

### Explanation {.explanation}

In the middle column the categorical fixed points are $\mathbb Z$, and the homotopy fixed points have homotopy groups $H^*(BC_2;\mathbb Z)$. Both spectra have zero homotopy groups in positive degrees. In degree two both boundary maps in the right column therefore give isomorphisms onto $H_1(BC_2;\mathbb Z)\cong\mathbb F_2$. The unique nonzero class $b$ must map to $z^{-1}$.

## Sources

- [Hill–Hopkins–Ravenel · On the nonexistence of elements of Kervaire invariant one (2016)](https://arxiv.org/pdf/0908.3724#page=42) — Proposition 3.18 for Euler class inversion and the polynomial ring.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=43) — Theorem II.2.7 and its proof for Borel completion, the comparison after Proposition II.2.13 for $C_p$, and p. 14 for Tate cohomology with trivial integral coefficients.
