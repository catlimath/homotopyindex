---
kind: Homology
browse: maps
objects: [en, bcp, em-spaces]
aliases: ['alternating evaluation cup map in completed Morava E homology', 'iterated cup of BC_(p^r) to K(C_(p^r),q)']
related: [en-eilenberg-maclane-completed-homology, en-eilenberg-maclane-cohomology]
names:
  - Cup product map from cyclic classifying spaces in Morava E-homology
  - Iterated cup product map from cyclic classifying spaces on completed Morava E-homology
index:
  - term: alternating characters
    principal: true
  - Cartier dual
  - term: cup-product pairing
    principal: true
  - Kronecker pairing
---

# The iterated cup product

## Result

Let $\mathbb G$ be the formal group of $E=E_n$ at $p$. For $q,r\ge1$, let $C_{p^r}=\mathbb Z/p^r$ and let $\iota\in H^1(BC_{p^r};\mathbb Z/p^r)\cong\operatorname{Hom}(C_{p^r},\mathbb Z/p^r)$ correspond to $\mathrm{id}_{C_{p^r}}$. Let $u\colon(BC_{p^r})^q\to K(\mathbb Z/p^r,q)$ represent $\mathrm{pr}_1^*\iota\smile\cdots\smile\mathrm{pr}_q^*\iota$. For $\chi\colon C_{p^r}\hookrightarrow S^1$, $1\mapsto\exp(2\pi i/p^r)$, the map $B\chi$ induces $\operatorname{Spec}E^0BC_{p^r}\cong\mathbb G[p^r]\hookrightarrow\mathbb G$. On cohomology schemes $u$ induces evaluation on [alternating characters](#reference/morava-e-eilenberg-maclane-homology?at=en-eilenberg-maclane-completed-homology&heading=Alternating+characters),
$$\begin{aligned}
\operatorname{ev}\colon \mathbb G[p^r]^q&\longrightarrow D(\operatorname{Alt}^{(q)}_{\mathbb G[p^r]})\\
(g_1,\ldots,g_q)&\longmapsto(a\mapsto a(g_1,\ldots,g_q)),
\end{aligned}$$ {.computation}
where $D$ denotes Cartier duality. For $M^\vee=\operatorname{Hom}_{E_0}(M,E_0)$ the map on completed homology is
$$\begin{aligned}
u_*\colon E^\vee_0((BC_{p^r})^q)&\longrightarrow E^\vee_0K(\mathbb Z/p^r,q)\\
\mathcal O(\mathbb G[p^r]^q)^\vee&\longrightarrow\mathcal O(D(\operatorname{Alt}^{(q)}_{\mathbb G[p^r]}))^\vee\\
\phi&\longmapsto\phi\circ\operatorname{ev}^*.
\end{aligned}$$ {.primary}

## Sources

- [Peterson · Coalgebraic formal curve spectra and spectral jet spaces (2020)](https://doi.org/10.2140/gt.2020.24.1) — Remark 3.3.3 and the construction before Theorem 3.3.5, pp. 25–27: the continuous dual and the cup-product map to the alternating power at odd primes. For the all-prime alternating-character description use the following theorem.
- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory (preprint)](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 3.4.1, Proposition 3.4.3(1)–(3), Example 3.4.6, Construction 3.4.7, and Proposition 3.4.8, pp. 83–85. Dualize the evaluation pullback between these finite free modules.
