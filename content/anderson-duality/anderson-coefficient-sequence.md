---
kind: Duality
crossReferenceTitle: 'The universal coefficient sequence for Anderson duality'
objects: [hz, hf, sphere, kn]
related: [brown-comenetz-characters, brown-comenetz-kn]
names:
  - Anderson dual universal coefficient sequence
  - name: Anderson dual of an Eilenberg MacLane spectrum
    heading: Example. Eilenberg–MacLane spectra
  - name: Anderson dual of reduction mod p
    heading: Example. Reduction modulo $p$
  - name: Anderson dual of a torsion spectrum
    heading: Comparison with Brown–Comenetz duality
  - name: Anderson dual of Morava K theory
    heading: Example. Morava $K$-theory
index:
  - term: Anderson duality
    principal: true
  - universal coefficient sequence
  - integral Bockstein
---

# The universal coefficient sequence for Anderson duality

## Result

Let $I_{\mathbb Z}$ denote the Anderson dual of the sphere. For any spectrum $X$, the homotopy groups of its integral Anderson dual $I_{\mathbb Z}X=F(X,I_{\mathbb Z})$ fit into a natural short exact sequence
$$0\to\operatorname{Ext}^1_{\mathbb Z}(\pi_{q-1}X,\mathbb Z)\to\pi_{-q}I_{\mathbb Z}X\to\operatorname{Hom}(\pi_q X,\mathbb Z)\to0.$$ {.primary}
The sequence splits noncanonically as a sequence of abelian groups. If the homotopy groups of $X$ are finitely generated, then a free summand of $\pi_q X$ contributes to $\pi_{-q}I_{\mathbb Z}X$, whereas a torsion summand contributes to $\pi_{-q-1}I_{\mathbb Z}X$.

For a map $f\colon X\to Y$, the dual map $I_{\mathbb Z}f\colon I_{\mathbb Z}Y\to I_{\mathbb Z}X$ is given by precomposition with $f$.

## Details

### Explanation {.explanation}

For an injective abelian group $A$, let $I_A$ represent $X\mapsto\operatorname{Hom}(\pi_0 X,A)$. The Anderson dual of the sphere is the fiber of the map $I_{\mathbb Q}\to I_{\mathbb Q/\mathbb Z}$ induced by the quotient $\mathbb Q\to\mathbb Q/\mathbb Z$. The short exact sequence follows by applying $F(X,-)$ and taking homotopy groups.

More generally, applying $F(E\otimes X,-)$ gives the universal coefficient sequence
$$0\to\operatorname{Ext}^1_{\mathbb Z}(E_{q-1}(X),\mathbb Z)\to(I_{\mathbb Z}E)^q(X)\to\operatorname{Hom}(E_q(X),\mathbb Z)\to0.$$

### Example. Eilenberg–MacLane spectra

For the Eilenberg–MacLane spectra of $\mathbb Z$ and $\mathbb Z/p^r$, we have
$$I_{\mathbb Z}\mathbb Z\simeq\mathbb Z,\qquad I_{\mathbb Z}(\mathbb Z/p^r)\simeq\Sigma^{-1}\mathbb Z/p^r.$$
Indeed, $\operatorname{Hom}(\mathbb Z/p^r,\mathbb Z)=0$, whereas $\operatorname{Ext}^1_{\mathbb Z}(\mathbb Z/p^r,\mathbb Z)\cong\mathbb Z/p^r$.

### Example. Reduction modulo $p$

Let $\rho\colon\mathbb Z\to\mathbb F_p$ be reduction modulo $p$. Its Anderson dual is the desuspended integral Bockstein
$$I_{\mathbb Z}\rho\colon\Sigma^{-1}\mathbb F_p\xrightarrow{\ \beta\ }\mathbb Z.$$
Indeed, dualizing $\mathbb Z\xrightarrow{p}\mathbb Z\xrightarrow{\rho}\mathbb F_p$ identifies $I_{\mathbb Z}\rho$ with the inclusion of the fiber of $p$. This fixes the choice of $\beta$.

The source and target have homotopy in different degrees, so $\beta$ induces zero on all homotopy groups. The map $\beta$ is nonzero, since otherwise reduction $\mathbb Z\to\mathbb F_p$ would split on $\pi_0$. Compare the [Brown–Comenetz dual of reduction](#reference/brown-comenetz-duality?at=brown-comenetz-characters&heading=Example.+Reduction+modulo+%24p%24).

### Comparison with Brown–Comenetz duality {.paragraph}

For any spectrum $X$ there is a fiber sequence
$$I_{\mathbb Z}X\longrightarrow I_{\mathbb Q}X\longrightarrow IX,$$
where $IX$ is the [Brown–Comenetz dual](#reference/brown-comenetz-duality?at=brown-comenetz-characters) of $X$ and $\pi_{-q}I_{\mathbb Q}X\cong\operatorname{Hom}(\pi_q X,\mathbb Q)$. If every $\pi_q X$ is torsion, then $I_{\mathbb Q}X\simeq0$, so
$$I_{\mathbb Z}X\simeq\Sigma^{-1}IX.$$

For the corresponding calculation of $I(X/p)$ from $I_{\mathbb Z}X$, see [the Brown–Comenetz dual of $X/p$](#reference/brown-comenetz-duality?at=brown-comenetz-mod-p).

### Example. Morava $K$-theory

For $n\ge1$, the homotopy groups of $K(n)$ are killed by $p$. Thus [Brown–Comenetz self-duality](#reference/brown-comenetz-duality?at=brown-comenetz-kn) gives
$$I_{\mathbb Z}K(n)\simeq\Sigma^{-1}IK(n)\simeq\Sigma^{-1}K(n).$$

## Sources

- [Hopkins–Singer · Quadratic functions in geometry, topology, and M-theory (preprint, 2002)](https://arxiv.org/pdf/math/0211216#page=85) — Appendix B.1, (B.1)–(B.3), the splitting and the dual of reduction at $p=2$. The same fiber calculation gives the Bockstein for any prime.
- [Heard–Stojanoska · K-theory, reality, and duality (preprint, 2014)](https://arxiv.org/pdf/1401.2581#page=3) — Example 2.1 and (2.a) for the finite abelian case and comparison sequence.
- [Hovey–Strickland · Morava K-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf#page=54) — Proof of Theorem 10.2(c) for $IK(n)$. The Anderson dual follows by the torsion comparison.
