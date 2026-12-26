---
kind: Homotopy groups
objects: [ku-periodic, moore, sphere]
related: [spectrum-completion, ku-localizations, finite-type-localization]
names:
  - T(n) localization via finite localization
  - name: T(1) localization of the alpha family
    heading: Example. The $\alpha$-family at height one
  - L_T(n) versus L_n^f
  - Telescopic localization with finite coefficients
  - name: T(1) localization of KU
    heading: Example. $\mathrm{KU}$ and $\mathrm{KU}/p$
  - name: L1f KU/p
    heading: Example. $\mathrm{KU}$ and $\mathrm{KU}/p$
---

# From $L_n^fX$ to $L_{T(n)}X$

## Result

For an arbitrary spectrum $X$, we can obtain $L_{T(n)}X$ from $L_n^fX$ by localizing at any finite $p$-local spectrum $F$ of type $n\ge1$. Explicitly,
$$L_{T(n)}X\simeq L_F L_n^fX.$$ {.primary}
In particular, the comparison $L_n^fX\to L_{T(n)}X$ becomes an equivalence after tensoring with $F$. If $v$ is a $v_n$-self-map of $F$, this gives
$$\begin{aligned}
F\otimes L_{T(n)}X&\simeq F\otimes L_n^fX\\
&\simeq F[v^{-1}]\otimes X.
\end{aligned}$$
Thus we can compute $\pi_*(F\otimes L_{T(n)}X)$ by [inverting $v$](#reference/lnf-and-tn-localization?at=telescope-survival) on $\pi_*(F\otimes X)$.

## Details

### Explanation {.explanation}

Tensoring $T(0)\vee\cdots\vee T(n)$ with $F$ annihilates the summands $T(i)$ for $i<n$. Taking $T(n)=F[v^{-1}]$, we see that $F\otimes T(n)$ is itself the telescope of a $v_n$-self-map, namely $1\otimes v$ on $F\otimes F$. Hovey’s composition formula gives $L_{T(n)}X\simeq L_FL_n^fX$. For the last equivalence use that $L_n^f$ is smashing and $L_n^fF\simeq F[v^{-1}]$. Taking $X=\mathbb S$ gives $L_{T(n)}F\simeq F[v^{-1}]$, since tensoring with a finite $p$-local spectrum commutes with localization in $p$-local spectra.

### Example. The $\alpha$-family at height one

Let $p$ be odd and $d=2(p-1)$. For $k\ge1$, the image of [the Moore spectrum composite $\alpha_k$](#reference/lnf-and-tn-localization?at=telescope-survival&heading=Example.+The+Moore+spectrum+%24%5Cmathbb+S%2Fp%24) generates the subgroup of order $p$ in
$$\pi_{kd-1}L_{T(1)}\mathbb S\cong\mathbb Z/p^{1+\nu_p(k)}.$$
For instance, at $p=3$ the image of $\alpha_3$ has order $3$ in $\pi_{11}L_{T(1)}\mathbb S\cong\mathbb Z/9$.

### The image of $\alpha_k$ {.explanation}

At height one we have $L_{T(1)}\simeq L_{K(1)}$. In particular, [the calculation of $\pi_*L_{K(1)}\mathbb S$](#reference/local-sphere-homotopy?at=k1-sphere-odd) gives $\pi_{kd}L_{T(1)}\mathbb S=0$. Applying $L_{T(1)}$ to the Moore cofiber sequence therefore gives an exact sequence
$$0\to\pi_{kd}L_{T(1)}(\mathbb S/p)\xrightarrow{\partial_*}\pi_{kd-1}L_{T(1)}\mathbb S\xrightarrow{p}\pi_{kd-1}L_{T(1)}\mathbb S.$$
Since $v_1^k\circ\Sigma^{kd}\iota$ survives in the telescope, its image under $\partial_*$ generates the kernel of multiplication by $p$.

### Example. $\mathrm{KU}$ and $\mathrm{KU}/p$

At height one we may take $F=\mathbb S/p$. Localization at $\mathbb S/p$ is [$p$-completion](#reference/localization-completion?at=spectrum-completion), so
$$L_{T(1)}X\simeq(L_1^fX)^\wedge_p.$$
For instance, $L_1^f\mathrm{KU}\simeq L_1\mathrm{KU}\simeq\mathrm{KU}_{(p)}$. In terms of the Bott class $u\in\pi_2\mathrm{KU}$, the comparison induces
$$\begin{aligned}
\pi_*L_1^f\mathrm{KU}&\longrightarrow\pi_*L_{T(1)}\mathrm{KU}\\
\mathbb Z_{(p)}[u^{\pm1}]&\hookrightarrow\mathbb Z_p[u^{\pm1}]\\
u&\longmapsto u.
\end{aligned}$$
Taking cofibers of multiplication by $p$ gives an equivalence
$$L_1^f(\mathrm{KU}/p)\xrightarrow{\sim} L_{T(1)}(\mathrm{KU}/p),$$
with the identity on $\mathbb F_p[u^{\pm1}]$ in homotopy.

## Sources

- [Hovey · Bousfield localization functors and Hopkins’ chromatic splitting conjecture (preprint, 1993)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/chromatic-splitting.pdf#page=10) — Corollary 2.2 with $E=T(0)\vee\cdots\vee T(n)$.
- [Kuhn · A guide to telescopic functors (2008)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kuhn-telescopes.pdf#page=8) — Lemma 2.8 and its proof for the comparison after tensoring with $F$.
- [Rognes · Galois extensions of structured ring spectra](https://arxiv.org/pdf/math/0502183) — §5.5.1 for periodic complex $K$-theory and $p$-completion. The mod-$p$ comparison follows by exactness.
- [Henn · A mini-course on Morava stabilizer groups and their cohomology](https://arxiv.org/html/1702.05033) — Theorem 6.2 for $\pi_*L_{K(1)}\mathbb S$ at odd primes.
- [Guillou · Chromatic homotopy theory](https://www.ms.uky.edu/~guillou/S24/751Notes.pdf) — Proposition 5.8 and Theorem 5.18. The image of $\alpha_k$ follows from the Moore cofiber sequence.
