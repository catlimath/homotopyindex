---
kind: Operations
objects: [tmf-connective, en]
related: [tmf-delta-image, rezk-log-e2]
names:
  - Rezk logarithm in tmf
  - logarithm on modular forms
  - Hecke operators on tmf
  - name: Rezk logarithm on Delta
    heading: Example. Weight $12$ at $p=2$
  - name: Rezk logarithm on Eisenstein series
    heading: Example. Weight $12$ at $p=2$
index:
  - Rezk logarithm
  - Hecke operators
  - Eisenstein series
  - modular discriminant
---

# The logarithm in $\mathrm{tmf}$

## Result

The height-two logarithm on $\mathrm{tmf}$ factors as
$$\mathrm{gl}_1\mathrm{tmf}\xrightarrow{\ \ell_{\mathrm{tmf}}\ }\mathrm{tmf}_p^\wedge\longrightarrow L_{K(2)}\mathrm{tmf}.$$
For $k>0$, the induced map on $\pi_{2k}$ after rationalization is given on [level-one modular forms](#reference/topological-modular-forms?at=tmf-delta-image) by
$$\begin{aligned}
(\ell_{\mathrm{tmf}})_*\colon\mathrm{MF}_k(\mathbb Q)&\longrightarrow\mathrm{MF}_k(\mathbb Q_p)\\
f&\longmapsto (1+p^{k-1})f-T_p(f).
\end{aligned}$$ {.primary}
In the [height-two formula](#reference/rezk-logarithm?at=rezk-log-e2&heading=The+action+on+homotopy+groups), the lines give the classical Hecke operator $T_p$ and the full $p$-torsion contributes $p^{k-1}f$. For $f(q)=\sum_{m\ge0}a_mq^m$,
$$T_p(f)(q)=\sum_{m\ge0}a_{pm}q^m+p^{k-1}f(q^p).$$
In particular, the constant term of the logarithm vanishes. On a $T_p$-eigenform of eigenvalue $\lambda_p$, the logarithm acts by $1+p^{k-1}-\lambda_p$.

## Details

### The two Hecke terms {.explanation}

The classical Hecke operator sums over the $p+1$ subgroups of order $p$ and divides by $p$. The quotient by the full $p$-torsion is given by multiplication by $p$ on the elliptic curve. This multiplies an invariant differential by $p$, so $pT_{2,p}$ acts in weight $k$ by $p^k/p=p^{k-1}$. The classical Hecke operator of index $p^2$ also includes cyclic subgroups.

### Example. Weight $12$ at $p=2$

The Eisenstein series $E_{12}$ and the discriminant $\Delta=q-24q^2+\cdots$ form a basis in weight $12$. Both are eigenforms, with $T_2$-eigenvalues $1+2^{11}=2049$ and $-24$, respectively. In degree $24$ we obtain
$$\begin{aligned}
(\ell_{\mathrm{tmf}})_*(E_{12})&=0,\\
(\ell_{\mathrm{tmf}})_*(\Delta)&=(2049+24)\Delta=2073\Delta.
\end{aligned}$$
The computation is on rationalized homotopy groups. Integrally, the [least positive multiple of $\Delta$ that lifts to $\pi_{24}\mathrm{tmf}$](#reference/topological-modular-forms?at=tmf-delta-image) is $24\Delta$.

## Sources

- [Rezk · Elliptic cohomology and elliptic curves, Felix Klein lectures (2015)](https://www.rezk.web.illinois.edu/felix-klein-lectures-notes.pdf#page=42) — §5.30 for the height-two logarithm and its factorization.
- [Rezk · Isogenies, power operations, and homotopy theory (2014)](https://rezk.web.illinois.edu/rezk-icm-talk-posted.pdf#page=10) — §3.4, Remarks 3.2–3.3 for the lift to the completion and the action on eigenforms.
- [Ando–Hopkins–Rezk · Multiplicative orientations of KO-theory and of the spectrum of topological modular forms (preprint, 2010)](https://rezk.web.illinois.edu/koandtmf.pdf#page=14) — Proposition 4.8 and Example 4.9 for the elliptic calculation and Proposition 11.1 for the rational homotopy groups of $\mathrm{tmf}$ and its $p$-completion.
- [Stein · Modular Forms, a Computational Approach (2007)](https://www.wstein.org/books/modform/modform/level_one.html#computing-hecke-operators) — Proposition 2.31 for the Fourier expansion of $T_p(f)$ and Examples 2.35 and 2.38 for its action in weight $12$. The displayed values follow by substitution.
- [Hopkins · Algebraic topology and modular forms (2002)](https://arxiv.org/pdf/math/0212397#page=10) — Proposition 4.6 for the integral image.
