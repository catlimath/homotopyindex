---
title: '$\mathrm{KU}$- and $\mathrm{KO}$-homology of Moore spectra and their connective versions'
kind: Homology
browse: homology
objects: [moore, ku-periodic, ku-connective, ko-periodic, ko-connective]
aliases:
  - 'Topological K-homology of Moore spectra'
  - 'KU homology of S/p'
  - 'ku homology of Moore spectrum'
  - 'KU/p^r'
  - 'ku/p^r'
related: [real-projective-ko-groups, moore-morava-k-homology, ko-connective-coefficients]
names:
  - name: Moore spectrum KO generator
    heading: A generator of $\mathrm{KO}_2(\mathbb S/2)$
  - homotopy groups of ko/2
  - homotopy groups of KO/2
  - ko homology of S/2
  - KO homology of S/2
  - name: KU-homology of a Moore spectrum
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: KU homology of the Moore spectrum
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: KU homology of S/p
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: KU_*(S/p^r)
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: ku_*(S/p^r)
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: Connective complex K-homology of a Moore spectrum
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - KO-homology of the mod 2 Moore spectrum
  - ko_*(S/2)
  - name: Connective cover map ku to KU on homology of a Moore spectrum
    heading: $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$
  - name: Nonsplit extension in KO_2 of the mod 2 Moore spectrum
    heading: A generator of $\mathrm{KO}_2(\mathbb S/2)$
index:
  - additive extension
  - Bott periodicity
---

# Topological $K$-theory

## Result

For the bottom-cell inclusion $i\colon\mathbb S\to\mathbb S/2$ and boundary $\partial\colon\mathbb S/2\to\Sigma\mathbb S$, the [cofiber sequence](#reference/moore-spectrum-homology?at=moore-general-homology) gives a nonsplit extension
$$0\longrightarrow\underbrace{\mathbb Z/2}_{\mathrm{KO}_2}
\xrightarrow{i_*}\underbrace{\mathbb Z/4}_{\mathrm{KO}_2(\mathbb S/2)}
\xrightarrow{\partial_*}\underbrace{\mathbb Z/2}_{\mathrm{KO}_1}\longrightarrow0.$$ {.primary}

## Table

The connective cover induces $ko_t(\mathbb S/2)\xrightarrow{\sim}\mathrm{KO}_t(\mathbb S/2)$ for $t\ge0$, and $ko_t(\mathbb S/2)=0$ for $t<0$.

Data: [moore-topological-k-homology.csv](moore-topological-k-homology.csv)

## Details

### A generator of $\mathrm{KO}_2(\mathbb S/2)$

Let $L$ denote the tautological real line on $\mathbb{RP}^2$. Then
$$\mathrm{KO}_2(\mathbb S/2)\cong\mathrm{KO}^{-1}(\mathbb S/2)
\cong\widetilde{\mathrm{KO}}^0(\mathbb{RP}^2)\xrightarrow{[L]-1\,\mapsto\,1}\mathbb Z/4.$$ {.computation}

### Explanation {.explanation}

The first isomorphism is [Moore duality](#reference/moore-spectrum-homology?at=moore-general-homology&heading=Cohomology+and+the+dual+Moore+spectrum). We have $\Sigma^\infty\mathbb{RP}^2\simeq\Sigma(\mathbb S/2)$ with $\mathbb{RP}^2$ based at a point. In [Adams’s calculation](#reference/lens-projective-cohomology?at=real-projective-ko-groups), both $1$ and $2$ count toward the exponent of $2$ in the order of $[L]-1$. In the other residue classes at most one end of the cofiber short exact sequence is nonzero. The connective comparison also holds in degree zero since $\mathrm{KO}_{-1}=0$.

### $\mathrm{KU}_*(\mathbb{S}/p^r)$ and $ku_*(\mathbb{S}/p^r)$

For any prime $p$ and $r\ge1$ let $e_0=i_*(1)$ for $i\colon\mathbb S\to\mathbb S/p^r$, and write $u$ for the Bott class in $ku_2$ and its image in $\mathrm{KU}_2$. The connective cover induces the inclusion
$$\begin{aligned}
ku_*(\mathbb S/p^r)&\hookrightarrow\mathrm{KU}_*(\mathbb S/p^r)\\
(\mathbb Z/p^r)\{u^k e_0\mid k\ge0\}&\hookrightarrow(\mathbb Z/p^r)\{u^k e_0\mid k\in\mathbb Z\}\\
u^k e_0&\longmapsto u^k e_0.
\end{aligned}$$ {.computation}

## Sources

- [Adams · Stable Homotopy and Generalised Homology (1974)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/Adams-SHGH-latex2.pdf) — III §6, (iii), (v), (vii), and (ix), pp. 245–248 of the retypeset edition, for the coefficient groups and connective covers.

- [Adams · Vector Fields on Spheres (1962)](https://www.jstor.org/stable/1970213) — §7, p. 621 and Theorem 7.4, p. 625, with $m=0$ and $n=2$, for the reduced group of the projective plane. The Moore group follows by suspension and duality.

- [Bhattacharya · Higher associativity of Moore spectra](https://arxiv.org/abs/1607.02702v2) — Abstract: the mod-p^r Moore spectrum is the cofiber of degree p^r on the sphere spectrum.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Lemma 4.5: periodic coefficient rings; §7, p. 18: the KU/p^r cofibers; §8, p. 19: the periodic homotopy groups of KO/2, including the nonsplit extension.
- [Bruner · On the Postnikov towers for real and complex connective K-theory](https://arxiv.org/html/1208.2232) — §1: the connective-cover convention; §2: the complex connective coefficient ring.
