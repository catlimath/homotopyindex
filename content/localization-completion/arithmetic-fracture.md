---
kind: Homotopy groups
objects: [sphere, moore, hz]
related: [arithmetic-localization, spectrum-completion, chromatic-fracture]
names:
  - Arithmetic fracture square
  - Arithmetic square for spectra
  - Sullivan arithmetic square
  - name: Arithmetic square for the Prüfer group
    heading: Example. Recovering the Prüfer group
---

# The arithmetic fracture square

## Result

A spectrum $X$ can be recovered from its rationalization and its completions at all primes by the homotopy pullback
$$\begin{array}{ccc}
X &\longrightarrow& \displaystyle\prod_p X^\wedge_p\\
\big\downarrow &&\big\downarrow\\
X_{\mathbb Q} &\longrightarrow& \displaystyle\left(\prod_p X^\wedge_p\right)_{\mathbb Q}.
\end{array}$$ {.primary}
The bottom map is the rationalization of the product of the completion maps. In particular, the product is formed before rationalizing.

If $X$ is $p$-local, then $X^\wedge_\ell\simeq0$ for $\ell\ne p$, so
$$X\simeq X_{\mathbb Q}\times_{(X^\wedge_p)_{\mathbb Q}}X^\wedge_p.$$ {.computation}

## Details

### Example. Recovering the Prüfer group

Let $X$ be the Eilenberg–MacLane spectrum of $\mathbb Z/p^\infty$. Since $X$ is $p$-local and rationally trivial, the [calculation of its $p$-completion](#reference/localization-completion?at=spectrum-completion&heading=Example.+The+Pr%C3%BCfer+group) gives the arithmetic square
$$\begin{array}{ccc}
\mathbb Z/p^\infty &\longrightarrow& \Sigma\mathbb Z_p\\[3pt]
\big\downarrow &&\big\downarrow\\[3pt]
0 &\longrightarrow& \Sigma\mathbb Q_p.
\end{array}$$
All three other corners have trivial $\pi_0$. To recover $\pi_0X$, we use the boundary map in the long exact sequence of the right column, whose fiber is $X$.
$$0\longrightarrow\mathbb Z_p\longrightarrow\mathbb Q_p\xrightarrow{\partial}\pi_0 X\longrightarrow0.$$
Thus $\partial$ induces an isomorphism $\mathbb Q_p/\mathbb Z_p\cong\pi_0 X$, and $\partial(p^{-r})$ generates the subgroup of order $p^r$ for every $r\ge1$.

### Comparison {.continuation}

Compare the [chromatic fracture square](#reference/ln-localization?at=chromatic-fracture) and its [height-one application to $K$-theory](#reference/ln-localization?at=ku-localizations).

## Sources

- [Peterson · Formal Geometry and Bordism Operations (corrected notes)](https://raw.githubusercontent.com/ecpeterson/FormalGeomNotes/master/main.pdf) — “Chromatic fracture and convergence”, corollary on chromatic fracture, right-hand square. For a $p$-local spectrum, multiplication by any other prime is an equivalence.
- [Douglas–Francis–Henriques–Hill · Topological Modular Forms (2014)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/TMF-DFHH.pdf#page=17) — Introduction, p. 11, Sullivan arithmetic square. The Prüfer group calculation follows from the long exact sequence of the fiber.
