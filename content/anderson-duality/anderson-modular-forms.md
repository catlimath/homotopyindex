---
kind: Duality
objects: [tmf-compactified, tmf-periodic, tmf-connective]
related: [tmf-delta-image]
names:
  - name: 'Anderson duality and the first two groups below degree -21 of Tmf'
    heading: 'Example. $\pi_{-22}\mathrm{Tmf}$ and $\pi_{-23}\mathrm{Tmf}$'
  - 'Anderson duals of topological modular forms'
  - Duals of compactified and periodic topological modular forms
  - Anderson duality for topological modular forms
  - Anderson dual of compactified Tmf
  - name: Anderson dual of periodic TMF
    heading: Periodic topological modular forms
index:
  - Anderson duality
  - Tate curve
---

# Anderson duals of $\mathrm{Tmf}$ and $\mathrm{TMF}$

## Result

**Compactified topological modular forms.** The Anderson dual of the compactified spectrum $\mathrm{Tmf}$ is given by
$$I_{\mathbb Z}\mathrm{Tmf}\simeq\Sigma^{21}\mathrm{Tmf}$$ {.primary}
as a $\mathrm{Tmf}$-module. In negative degrees we have
$$\pi_j\mathrm{Tmf}=0\quad(-20\le j\le-1),\qquad \pi_{-21}\mathrm{Tmf}\cong\mathbb Z.$$
For $k\ge1$, self-duality gives the remaining groups in terms of the connective cover $\mathrm{tmf}$.
$$0\to\operatorname{Ext}^1_{\mathbb Z}(\pi_{k-1}\mathrm{tmf},\mathbb Z)\to\pi_{-21-k}\mathrm{Tmf}\to\operatorname{Hom}(\pi_k\mathrm{tmf},\mathbb Z)\to0.$$

## Details

### Example. $\pi_{-22}\mathrm{Tmf}$ and $\pi_{-23}\mathrm{Tmf}$

Taking $k=1,2$ and using $\pi_0\mathrm{tmf}=\mathbb Z$ and $\pi_1\mathrm{tmf}\cong\pi_2\mathrm{tmf}\cong\mathbb Z/2$, we obtain
$$\begin{aligned}
\pi_{-22}\mathrm{Tmf}&=0,\\
\pi_{-23}\mathrm{Tmf}&\cong\operatorname{Ext}^1_{\mathbb Z}(\pi_1\mathrm{tmf},\mathbb Z)\cong\mathbb Z/2.
\end{aligned}$$

### The pairing on modular forms {.paragraph}

After inverting $6$ in the integral equivalence, normalize the trace by sending $1/(c_4c_6)$ in degree $-21$ to $1$. In the fraction presentation of the negative groups, multiplication gives the following dual basis to the monomials in $\mathbb Z[1/6][c_4,c_6]$.
$$\left(c_4^a c_6^b\right)^\vee=\frac{1}{c_4^{a+1}c_6^{b+1}}\in\pi_{-21-8a-12b}\mathrm{Tmf}[1/6].$$

### Periodic topological modular forms {.paragraph}

For $\mathrm{TMF}$ the corresponding calculation involves the map to real $K$-theory given by the Tate curve.
$$I_{\mathbb Z}\mathrm{TMF}\simeq\Sigma^{20}\operatorname{cofib}\bigl(\mathrm{TMF}\longrightarrow\mathrm{KO}((q))\bigr).$$

## Sources

- [Tachikawa–Yamashita · Anderson duality of topological modular forms and its differential-geometric manifestations (preprint, 2023)](https://arxiv.org/pdf/2305.06196#page=16) — Theorem 2.32 for the periodic spectrum, Fact B.43 and (B.45) for the integral compactified result.
- [Henriques · The homotopy groups of tmf and of its localizations (2014)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/TMF-DFHH.pdf#page=210) — Introduction, p. 3 for the gap, Chapter 13, §1, p. 207 for the first connective groups and §4, pp. 217–218 for the negative groups.
- [Meier · (Topological) modular forms with level structures, decompositions and duality (preprint, 2016)](https://arxiv.org/html/1609.09264) — Proposition 2.3 and Examples 3.1. The dual monomials follow from multiplication in this presentation.
