---
kind: Group actions
objects: [sphere, bcp]
related: [norm-modules, tate-cofiber]
names:
  - Homotopy fixed points of an induced spectrum
  - Homotopy orbits of a trivial action
  - Homotopy fixed points of a trivial action
  - Shapiro lemma for spectra
index:
  - induction
  - norm map
  - restriction
---

# Trivial and induced actions

## Result

Both homotopy orbits and homotopy fixed points can be computed using a contractible free $G$-space $EG$. For a spectrum $X$ with $G$-action we have
$$X_{hG}\simeq(\Sigma^\infty_+ EG\otimes X)/G,\qquad
X^{hG}\simeq\operatorname{map}_G(\Sigma^\infty_+ EG,X),$$
where $G$ acts diagonally on the left and $\operatorname{map}_G$ denotes the spectrum of equivariant maps. The homotopy groups of $X_{hG}$ and $X^{hG}$ are the homology and cohomology of $BG$ with coefficients in the local system determined by the action on $X$.

For a trivial action we obtain the usual formulas for $X$-homology and $X$-cohomology of $BG$,
$$\begin{aligned}
X_{hG}&\simeq X\otimes\Sigma^\infty_+ BG,& \pi_q X_{hG}&\cong X_q(BG),\\
X^{hG}&\simeq\operatorname{map}(\Sigma^\infty_+ BG,X),& \pi_q X^{hG}&\cong X^{-q}(BG).
\end{aligned}$$ {.primary}
The inclusion of the basepoint of $BG$ induces $j$ on homology and restriction on cohomology. In particular $j$ is split injective and restriction is split surjective.

## Details

### Induced actions

If $G$ permutes copies of $Y$ transitively, both calculations reduce to the action of the stabilizer on one copy. For a subgroup $H\le G$ and a spectrum $Y$ with $H$-action,
$$(\operatorname{Ind}_H^G Y)_{hG}\simeq Y_{hH},\qquad
(\operatorname{Ind}_H^G Y)^{hG}\simeq Y^{hH}.$$ {.computation}
For instance, the homotopy groups for the permutation module $\mathbb Z[G/H]$ are $H_*(BH;\mathbb Z)$ and $H^*(BH;\mathbb Z)$, respectively.

For a free orbit of copies of $Y$, both homotopy orbits and homotopy fixed points are equivalent to $Y$. Under these equivalences we have
$$\bigoplus_{g\in G}Y\xrightarrow[j]{\mathrm{fold}}Y
\xrightarrow[\mathrm{Nm}]{\mathrm{id}}Y\xrightarrow[\mathrm{res}]{\mathrm{diag}}\bigoplus_{g\in G}Y.$$
In particular, the [Tate construction](#reference/chromatic-tate-fixed-points?at=tate-cofiber) vanishes.

### Explanation {.explanation}

Taking homotopy orbits is left adjoint to giving a spectrum the trivial action. Since induction is left adjoint to restriction, taking $G$-homotopy orbits after induction gives $H$-homotopy orbits. The same argument with right adjoints gives the fixed point formula for coinduction. For finite $G$, induction and coinduction agree.

For an arbitrary $G$-action on $X$, applying naturality to the equivariant map $\bigoplus_{g\in G} X\to X$ given by $g$ on the $g$th summand gives the formula $\mathrm{res}\,\mathrm{Nm}\,j(x)=\sum_{g\in G}gx$.

### Triviality on homotopy groups {.continuation}

An action on $X$ can induce the trivial action on $\pi_*X$ without itself being trivial. In this case $j$ need not be injective and restriction need not be surjective.

## Sources

- [Hilman–Ramzi · Copenhagen Masterclass on Higher Representation Theory (2023)](https://www.math.ku.dk/english/calendar/events/higher-representation-theory/Masterclass_Higher_Rep_Exercise_.pdf#page=27) — Remark 4.4. The trivial and induced action formulas follow by adjunction.
- [Nikolaus–Scholze · On topological cyclic homology (2018)](https://arxiv.org/pdf/1707.01799#page=13) — Example I.1.11, Definition I.1.13, and proof of Lemma I.3.8(i) for the norm on a free orbit. The composite on classes follows by naturality.
- [Freed–Hopkins · Reflection positivity and invertible topological phases (2021)](https://arxiv.org/pdf/1604.06527#page=45) — §6.2.1 for the two models using $EG$.
