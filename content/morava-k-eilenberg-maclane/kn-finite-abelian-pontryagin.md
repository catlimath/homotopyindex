---
kind: Homology
objects: [kn, em-spaces]
aliases:
  - 'K(n)_*K(A,q)'
  - 'K(n) homology of a finite abelian product'
  - 'Pontryagin algebra of a finite abelian Eilenberg Mac Lane space'
  - 'K(n)_* K(A,q) for a finite abelian p-group'
related:
  - kn-finite-abelian-eilenberg-maclane
  - kn-eilenberg-maclane-below-height
  - kn-two-middle-pontryagin
  - kn-two-top-pontryagin
names:
  - Morava K-homology of K(A,q) for a finite abelian coefficient group
  - Pontryagin ring of K(A,q) in Morava K-homology
index:
  - Künneth theorem
  - p-primary decomposition
  - graded field
---

# The Pontryagin algebra $K(n)_*K(A,q)$ for finite abelian $A$

## Scope

Let $p$ be prime and $n,q\ge1$. Let $A$ be finite abelian. Choose a decomposition $A_p\cong\bigoplus_{i=1}^a\mathbb Z/p^{r_i}$ of its $p$-primary subgroup, with $r_i\ge1$.

## Result

The external product gives an isomorphism of graded Pontryagin algebras over $K(n)_*=\mathbb F_p[v_n^{\pm1}]$ with $|v_n|=2(p^n-1)$.
$$K(n)_*K(A,q)\cong\bigotimes_{i=1}^a K(n)_*K(\mathbb Z/p^{r_i},q),\qquad \operatorname{rank}_{K(n)_*} K(n)_*K(A,q)=|A_p|^{\binom nq}.$$ {.primary}

For the finite cyclic factors see [odd primes](#reference/morava-k-eilenberg-maclane?at=kn-eilenberg-maclane-below-height), [higher powers of odd primes](#reference/morava-k-eilenberg-maclane?at=kn-eilenberg-maclane-prime-powers), and [the prime $2$](#reference/morava-k-eilenberg-maclane?at=kn-two-middle-pontryagin). For the free factors see [$K(\mathbb Z,q)$](#reference/morava-k-eilenberg-maclane?at=kn-integral-eilenberg-maclane-middle-homology). The [dimensions in each degree](#reference/morava-k-finite-eilenberg-maclane-cohomology?at=kn-finite-abelian-eilenberg-maclane) agree with those in cohomology.

For a chosen splitting $\mathbb Z^b\oplus A$ with $b>0$, take the algebraic tensor product over $K(n)_*$.
$$K(n)_*K(\mathbb Z^b\oplus A,q)\cong K(n)_*K(\mathbb Z,q)^{\otimes b}\otimes_{K(n)_*}K(n)_*K(A,q).$$ {.computation}
For $q=1$ each free summand contributes $K(n)_*S^1\cong\Lambda_{K(n)_*}(e)$ with $|e|=1$. For $2\le q\le n+1$ each nonzero degree is a countable direct sum of copies of $\mathbb F_p$.

## Details

### Why the presentations tensor {.explanation}

For finite $A$, projection $A\to A_p$ gives a mod-$p$ homology equivalence on $K(-,q)$: the prime-to-$p$ factor is acyclic in positive degrees, by the [ordinary calculation](#reference/ordinary-abelian-eilenberg-maclane-maps?at=em-abelian-mod-p-cup). Let $C$ be the cofiber on suspension spectra. Then $C\otimes\mathbb S/p$ is bounded below with zero integral homology, so it is contractible by stable Hurewicz. Consequently $p$ acts invertibly on $C$, and $K(n)_*C=0$ since $p=0$ in the coefficients. Thus the projection induces isomorphisms in $K(n)$-homology and its graded dual cohomology. It respects the addition and the diagonal of the spaces, so it preserves both products.

The chosen decomposition of $A_p$ now gives a product decomposition of $K(A_p,q)$. The external product is the field-coefficient Künneth isomorphism in $K(n)$-homology. All factors are even, and the product decomposition preserves addition on these spaces, so it gives the Pontryagin algebra isomorphism.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Remarks 2.1.21–22, Proposition 2.1.23 and Remark 2.1.27, pp. 38–40, for the external product on even spaces at all primes; Theorem 2.4.10, pp. 53–54, and proof of Proposition 2.4.13, pp. 58–61, for the cyclic inputs in the two-periodic theory. The two-periodic computation does not pair classical degrees with geometric truncations.
- [Ravenel–Wilson · The Morava K-theories of Eilenberg–Mac Lane spaces and the Conner–Floyd conjecture](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/emspace.pdf) — Theorem 12.4(a),(b), p. 744, and Corollary 13.1, p. 745, for the odd-primary cyclic input; §7, p. 717, and the paragraph following Corollary 13.1 for the topology and finite-level duality. Lemma 6.10(b), p. 716, Theorems 9.4(c), 11.1(b) and 11.5(c), pp. 721–722, 734, 737–738, and the proof of 11.1 on p. 738 identify the additive digit generators of the associated graded. The displayed degree counts are consequences, not statements quoted from that paper.
- [Johnson–Wilson · The Brown–Peterson homology of elementary $p$-groups](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/jw-epg.pdf) — Appendix, pp. 451–452: the same even bar spectral sequence calculation at $p=2$; the extra repeated-circle-square relation concerns the free Hopf ring, not the additive degrees here.
- [Hesselholt–Nikolaus · Topological cyclic homology](https://arxiv.org/abs/1905.08984) — §1.3, opening display and following sentence, for the circle multiplication.
