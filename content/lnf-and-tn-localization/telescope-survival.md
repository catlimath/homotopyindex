---
kind: Homotopy groups
objects: [moore, bp, sphere]
related: [moore-v1-two]
names:
  - Telescope survival
  - name: Alpha family from the Adams self-map
    heading: Example. The Moore spectrum $\mathbb S/p$
  - name: Alpha family in the stable stems
    heading: Example. The Moore spectrum $\mathbb S/p$
  - name: Moore bottom cell
    heading: Example. The Moore spectrum $\mathbb S/p$
  - name: Moore spectrum finite localization
    heading: Example. The Moore spectrum $\mathbb S/p$
---

# Which classes survive localization?

## Result

Let $F$ be a finite $p$-local spectrum of type $n\ge1$ with a $v_n$-self-map $v\colon\Sigma^dF\to F$. Homotopy groups commute with filtered colimits, so the localization map from stage $0$ of the [telescope](#reference/lnf-and-tn-localization?at=finite-type-localization) induces
$$\begin{aligned}
\pi_q F&\longrightarrow\pi_q L_n^f F\cong\varinjlim_{j\ge0}\pi_{q+jd}F\\
x&\longmapsto[x,0].
\end{aligned}$$ {.primary}
Here $[y,j]$ denotes the class represented at stage $j$ by $y\in\pi_q(\Sigma^{-jd}F)\cong\pi_{q+jd}F$. Since $[y,j]=[v\circ\Sigma^d y,j+1]$, $x$ survives if and only if $v^j\circ\Sigma^{jd}x\ne0$ for all $j\ge0$.

## Details

### Example. The Moore spectrum $\mathbb S/p$

Let $\iota\colon\mathbb S\to\mathbb S/p$ be the inclusion of the bottom cell. For any $v_1$-self-map $v\colon\Sigma^d(\mathbb S/p)\to\mathbb S/p$, the classes
$$v^k\circ\Sigma^{kd}\iota\in\pi_{kd}(\mathbb S/p)$$
are nonzero for all $k\ge0$. Thus $\iota$ survives $L_1^f$-localization.

For $p$ odd, take $v=v_1$ to be the [Adams self-map](#reference/finite-periodic-self-maps?at=moore-v1-two) of degree $d=2(p-1)$. Let $\partial\colon\mathbb S/p\to\Sigma\mathbb S$ be the pinch map onto the top cell. Composing the powers of $v_1$ with the two cell maps gives the **$\alpha$-family** in the stable stems. For $k\ge1$, its $k$th element $\alpha_k\in\pi_{kd-1}\mathbb S$ is represented by the composite
$$\alpha_k\colon\Sigma^{kd}\mathbb S\xrightarrow{\Sigma^{kd}\iota}\Sigma^{kd}(\mathbb S/p)\xrightarrow{v_1^k}\mathbb S/p\xrightarrow{\partial}\Sigma\mathbb S.$$
Adams showed that each $\alpha_k$ has order $p$. This $v_1$-periodic family lies in the [image of $J$](#reference/periodic-stable-families?at=image-j-bernoulli) (see also [the $T(1)$-local calculation](#reference/lnf-and-tn-localization?at=telescope-completion&heading=Example.+The+%24%5Calpha%24-family+at+height+one)).

### Detecting the bottom cell {.explanation}

Since $L_1^f$ is smashing, the [calculation for $\mathrm{BP}/p$](#reference/lnf-and-tn-localization?at=finite-localization) gives
$$\mathrm{BP}\otimes L_1^f(\mathbb S/p)\simeq L_1^f(\mathrm{BP}/p)\simeq(\mathrm{BP}/p)[v_1^{-1}].$$
The map on $\mathrm{BP}$-homology is therefore
$$\mathbb F_p[v_1,v_2,\ldots]\hookrightarrow\mathbb F_p[v_1^{\pm1},v_2,\ldots],\qquad v_i\longmapsto v_i.$$
The bottom cell maps to $1$, so it survives in the telescope. At stage $1$ the same cell represents a nonzero class $[\iota,1]\in\pi_{-d}L_1^f(\mathbb S/p)$. For the Adams self-map at an odd prime its image in $\mathrm{BP}$-homology is $v_1^{-1}$.

The pinch map $\partial$ induces zero on $\mathrm{BP}$-homology. The nonvanishing of the composites defining $\alpha_k$ is a separate result of Adams.

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Definition 3.1 and the following paragraph, Proposition 3.2, the discussion following Theorem 3.3, and the discussion of telescopes in §3.
- [Nave · The Smith–Toda complex $V((p+1)/2)$ does not exist](https://annals.math.princeton.edu/wp-content/uploads/annals-v171-n1-p10-p.pdf) — §1, pp. 491–492, for the degree and normalization of the Adams self-map. The classes $[\iota,0]$ and $[\iota,1]$ follow from the colimit.
- [Adams · On the groups J(X) IV (1966)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-JX4.pdf#page=45) — §12, the construction preceding (12.6) and Proposition 12.7 with $m=p$ and $r=p-1$ for the order and nonvanishing of the composites.
- [Ravenel · What is the telescope conjecture? Lecture 4 (2023)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/Talks/ECHT4-print.pdf#page=2) — §2 for the $v_1$-periodic family $(\alpha_k)_{k\ge1}$ and its description using the two cell maps.
- [Andrews · Pre-Talbot ANSS (2013)](https://math.mit.edu/juvitop/old/notes/2013_Spring/Pre_Talbot_ANSS_Essentials.pdf#page=1) — §1 for the image of $J$. With $k=sp^a$ and $p\nmid s$, this is the class denoted by $\alpha_{sp^a/1}$ there.
