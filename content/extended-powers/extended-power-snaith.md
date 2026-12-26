---
kind: Homology
objects: [sphere, infinite-loop-sphere]
related: [qsn-mod2-homology, extended-power-spheres]
names:
  - name: Integral homology of QS^d in degree 2d
    heading: Example. The homology of $QS^d$
  - Snaith splitting of QX
  - Stable splitting of QS^d
index:
  - Snaith splitting
  - infinite loop space
---

# The Snaith splitting

## Result

The $m$th extended power of a spectrum $Y$ is
$$D_mY=(Y^{\otimes m})_{h\Sigma_m},$$
where $\Sigma_m$ permutes the factors. In particular, $D_0Y=\mathbb S$ and $D_1Y=Y$.

Let $X$ be a connected based space and write $QX=\Omega^\infty\Sigma^\infty X$. By the Snaith splitting,
$$\Sigma^\infty_+QX\simeq\bigoplus_{m\ge0}D_m(\Sigma^\infty X).$$ {.primary}

## Details

### Example. The homology of $QS^d$

For $d>0$, the $m$th summand of $\Sigma^\infty_+QS^d$ has bottom cell in degree $md$. Only the [extended square](#reference/extended-powers?at=extended-power-spheres&heading=The+orientation+character) contributes in degree $2d$, so
$$H_{2d}(QS^d,\mathbb Z)\cong H_{2d}(D_2(\Sigma^d\mathbb S),\mathbb Z)\cong
\begin{cases}\mathbb Z&d\text{ even},\\
\mathbb Z/2&d\text{ odd}.\end{cases}$$

## Sources

- [Strickland · Morava E-theory of symmetric groups (1998)](https://arxiv.org/pdf/math/9801125#page=9) — Theorems 6.1 and 6.2, and the description of the summands for spheres in §6.
