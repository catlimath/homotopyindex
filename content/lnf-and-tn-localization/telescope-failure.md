---
kind: Homotopy groups
objects: [kn, sphere, v-one]
names:
  - Telescope conjecture
  - Ravenel’s telescope conjecture
  - T(n) acyclic spectra
  - Telescope conjecture counterexamples
  - name: Telescope conjecture for V(1)
    heading: Example. The Smith–Toda complex $V(1)$
---

# The telescope conjecture

## Result

Both $T(n)$- and $K(n)$-localization isolate height $n$. If they agreed, we could compute $v_n$-periodic homotopy groups using Morava $E$-theory. Ravenel conjectured that the natural comparison
$$L_{T(n)}X\longrightarrow L_{K(n)}X$$
is an equivalence for every spectrum $X$. It suffices to test this on any one finite $p$-local spectrum $F$ of type $n\ge1$. For a $v_n$-self-map $v$ of $F$, the comparison takes the form
$$F[v^{-1}]\simeq L_{T(n)}F\longrightarrow L_{K(n)}F\simeq L_nF.$$ {.primary}

At height one this is an equivalence. In 2023 Burklund, Hahn, Levy, and Schlank disproved the conjecture at every prime and every height $n\ge2$. For every such $F$, the comparison induces an isomorphism on [$\mathrm{BP}$-homology](#reference/lnf-and-tn-localization?at=finite-localization), yet its fiber $X$ satisfies
$$L_{K(n)}X\simeq0,\qquad L_{T(n)}X\simeq X\not\simeq0.$$

## Details

### Computing the $K(n)$-local groups {.explanation}

Let $E_n$ and $\mathbb G_n$ be the Morava $E$-theory and extended Morava stabilizer group of the Honda formal group over $\mathbb F_{p^n}$. For a finite $p$-local spectrum $F$ we have
$$L_{K(n)}F\simeq (E_n\otimes F)^{h\mathbb G_n}.$$
The action of $\mathbb G_n$ on $E_n$ induces an action on the $E_n$-homology of $F$. Taking continuous group cohomology gives the $E_2$-term of the descent spectral sequence
$$E_2^{s,t}=H^s_{\mathrm{cts}}(\mathbb G_n;\pi_t(E_n\otimes F))\Longrightarrow\pi_{t-s}L_{K(n)}F.$$
If $F$ has type $n$, the telescope conjecture would have identified the abutment with $\pi_{t-s}(F[v^{-1}])$.

To see how the descent spectral sequence works, consider the group containing [the image of $\alpha_3$](#reference/lnf-and-tn-localization?at=telescope-completion&heading=Example.+The+%24%5Calpha%24-family+at+height+one) at $p=3$. Take $n=1$ and $F=\mathbb S_{(3)}$. Since $\mathbb G_1=\mathbb Z_3^\times$ has $3$-cohomological dimension $1$, only $s=0,1$ occur. Moreover, $\pi_{11}E_1=0$, so the only contribution to stem $11$ comes from $(s,t)=(1,12)$. Henn’s calculation of the continuous cohomology gives
$$\begin{aligned}
\pi_{11}L_{K(1)}\mathbb S &\cong H^1_{\mathrm{cts}}(\mathbb Z_3^\times;\pi_{12}E_1)\\
&\cong\mathbb Z/9.
\end{aligned}$$

### Testing the conjecture on $F$ {.explanation}

The Bousfield class of $F[v^{-1}]$ is that of $T(n)$, and the Bousfield class of $L_nF$ is that of $K(n)$. An equivalence would therefore imply $L_{T(n)}X\simeq L_{K(n)}X$ for every $X$.

For $n\ge2$ the fiber is therefore nonzero. It is $T(n)$-local since both terms are $T(n)$-local, and $K(n)$-acyclic since the comparison is a $K(n)$-equivalence.

### Example. The Smith–Toda complex $V(1)$

Let $p\ge5$. The [Adams self-map](#reference/finite-periodic-self-maps?at=moore-v1-two) $v_1$ of $\mathbb S/p$ has cofiber $V(1)=\mathbb S/(p,v_1)$, which in turn admits a $v_2$-self-map of degree $2(p^2-1)$. We have
$$\begin{aligned}
(\mathbb S/p)[v_1^{-1}]&\xrightarrow{\sim} L_{K(1)}(\mathbb S/p),\\
V(1)[v_2^{-1}]&\longrightarrow L_{K(2)}V(1).
\end{aligned}$$
Only the first map is an equivalence. In particular, the [twelve generators of $\pi_*L_{K(2)}V(1)$](#reference/height-two-finite-spectra?at=k2-v1-large) over $\mathbb F_p[v_2^{\pm1}]$ describe the target of the second map.

### The calculation for $V(1)$ {.explanation}

The map $V(1)[v_2^{-1}]\to L_{K(2)}V(1)$ induces an isomorphism on $\mathrm{BP}$-homology. Thus the $\mathrm{BP}$-based Adams–Novikov spectral sequences for these two spectra agree from $E_2$ onwards. For $L_{K(2)}V(1)$ the spectral sequence collapses at $E_2$ and converges to $\pi_*L_{K(2)}V(1)$. The failure of the telescope conjecture means that this collapse does not give a calculation of $\pi_*(V(1)[v_2^{-1}])$.

## Sources

- [Barthel · A short introduction to the telescope and chromatic splitting conjectures (preprint, 2019)](https://arxiv.org/pdf/1902.05046) — Proposition 3.2, Theorem 3.5, and Proposition 3.6(2)–(3) for the finite spectrum criterion.
- [Land–Mathew–Meier–Tamme · Purity in chromatically localized algebraic K-theory (preprint, 2020)](https://arxiv.org/pdf/2001.10425) — Lemma 2.2(iv) for the comparison of acyclics.
- [Burklund–Hahn–Levy–Schlank · K-theoretic counterexamples to Ravenel’s telescope conjecture (preprint, 2023)](https://arxiv.org/pdf/2310.17459) — §1 and Theorem A. The conclusion for every finite type $n$ spectrum follows by the criterion above.
- [Behrens–Davis · The homotopy fixed point spectra of profinite Galois extensions (2010)](https://academicweb.nd.edu/~mbehren1/papers/funcspec18.pdf#page=55) — Corollary 8.2.4, (8.3), and Theorem 8.2.5 with $H=\mathbb G_n$ for the descent spectral sequence.
- [Henn · A mini-course on Morava stabilizer groups and their cohomology (preprint, 2017)](https://arxiv.org/pdf/1702.05033#page=20) — §6.1.1, Theorems 6.1 and 6.2 with $p=3$ and $t=12$.
- [Hovey–Strickland · Morava K-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf#page=41) — Lemma 7.2 identifies $L_nF$ with $L_{K(n)}F$.
- [Ravenel · Progress report on the telescope conjecture (1992)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/jfa.pdf#page=2) — §1, pp. 2–3, and §3, pp. 6–7, including (3.4) for the Adams–Novikov calculation and its target.
- [Behrens · The homotopy groups of the E(2)-local sphere at p ≥ 5 revisited (2012)](https://arxiv.org/pdf/1002.0807#page=4) — Theorem 2.1 for the six basis elements and exterior factor.
