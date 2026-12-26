---
kind: Homotopy groups
objects:
  - kn
index:
  - telescope
names:
  - Telescope of a vn self map
  - Bousfield class of T(n)
title: Inverting a $v_n$-self-map
---

# Inverting a $v_n$-self-map

## Result

Let $v\colon\Sigma^d F\to F$ be a $v_n$-self-map of a finite $p$-local spectrum $F$ of type $n>0$. The telescope of $v$ computes $L_n^f F$, the localization of $F$ away from finite spectra of type at least $n+1$.
$$
L_n^f F\simeq F[v^{-1}]
=\operatorname*{colim}\bigl(
F\xrightarrow{\Sigma^{-d}v}\Sigma^{-d}F
\xrightarrow{\Sigma^{-2d}v}\Sigma^{-2d}F\longrightarrow\cdots
\bigr).
$$ {.primary}

For any spectrum $X$ we therefore have
$$
\pi_s(F[v^{-1}]\otimes X)
\cong\operatorname*{colim}_{j\ge 0}\pi_{s+jd}(F\otimes X)
$$
with transition maps induced by $v\otimes 1_X$. At height zero, inverting $p$ gives the rationalization of $F$.

## Details

### Independence of the map {.paragraph}

Suppose $w\colon\Sigma^e G\to G$ is a $v_n$-self-map of another finite $p$-local spectrum of type $n$. We can choose positive integers $r,s$ with $rd=se=D$ so that for every map $f\colon F\to G$,
$$
f\circ v^r\simeq w^s\circ\Sigma^D f.
$$

In particular, taking $G=F$ and $f=1_F$ shows that any two $v_n$-self-maps of $F$ have homotopic powers and hence equivalent telescopes.

### Independence of the Bousfield class {.paragraph}

One often writes $T(n)$ for a choice of $F[v^{-1}]$. Even if we vary $F$ among finite spectra of type $n$, the spectra $X$ for which $T(n)\otimes X\simeq 0$ are the same. Thus $L_{T(n)}$ depends only on the prime and the height. It agrees with $L_{K(n)}$ at heights zero and one and differs from it at every height $n\ge2$.

### Explanation {.explanation}

Since tensoring with $X$ and taking homotopy groups both commute with filtered colimits, the $j$th term in the formula for $\pi_s$ is $\pi_s(\Sigma^{-jd}F\otimes X)=\pi_{s+jd}(F\otimes X)$. Replacing $v$ by $v^r$ leaves the telescope unchanged since we simply take every $r$th term of the defining diagram, a cofinal subsequence.

To see why the Bousfield class is independent of $F$, fix $X$. The finite $p$-local spectra $G$ for which $L_n^f G\otimes X\simeq 0$ form a thick subcategory. By the thick subcategory theorem, if it contains one spectrum of type $n$, it contains every finite spectrum of type $n$.

## Sources

- [Hopkins and Smith · Nilpotence and stable homotopy theory II (1998)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HS.pdf) — Theorem 7 and Corollaries 3.7–3.8.
- [Lurie · Telescopic Localization (2010)](https://www.math.ias.edu/~lurie/252xnotes/Lecture28.pdf) — Proposition 1, with $L_n^t$ for $L_n^f$.
- [Kuhn · A guide to telescopic functors (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kuhn-telescopes.pdf) — pp. 297–298, Theorem 2.5 and following discussion.
- [Burklund, Hahn, Levy, and Schlank · $K$-theoretic counterexamples to Ravenel’s telescope conjecture (preprint, 2023)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/BHLS.pdf) — p. 3, introduction and Theorem A.
