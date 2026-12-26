---
kind: Duality
objects: [ku-periodic, ko-periodic]
related: [ku-ko-coefficients, anderson-k-theory]
names:
  - Anderson dual of complexification
index:
  - complexification
  - realification
---

# The dual of complexification

## Result

Normalize the [traces](#reference/anderson-duality?at=anderson-k-theory) by $1\mapsto1$ on $\mathrm{KU}_0$ and $\alpha\beta^{-1}\mapsto1$ on $\mathrm{KO}_{-4}$. For $u\in\mathrm{KU}_2$ the [Bott class](#reference/periodic-topological-k-theory?at=ku-ko-coefficients), the Anderson dual of complexification $c\colon\mathrm{KO}\to\mathrm{KU}$ is given by realification $r$ after multiplication by $u^{-2}$.
$$I_{\mathbb Z}c\colon\mathrm{KU}\xrightarrow{u^{-2}}\Sigma^4\mathrm{KU}\xrightarrow{\Sigma^4 r}\Sigma^4\mathrm{KO}.$$ {.primary}
In particular, on homotopy groups we have
$$\begin{aligned}
\mathrm{KU}_*&\longrightarrow\mathrm{KO}_{*-4}\\
1&\longmapsto\alpha\beta^{-1}\\
u^2&\longmapsto2\\
u^3&\longmapsto\eta^2.
\end{aligned}$$

## Details

### Explanation {.explanation}

By adjunction and the universal coefficient sequence,
$$[\mathrm{KU},I_{\mathbb Z}\mathrm{KO}]_{\mathrm{KO}}\cong[\mathrm{KU},I_{\mathbb Z}]\cong\operatorname{Hom}(\mathrm{KU}_0,\mathbb Z).$$
The functional for $I_{\mathbb Z}c$ sends $1$ to the complex trace of $c(1)$, which is $1$. For the displayed composite, $r(u^{-2})=\beta^{-1}r(u^2)=\alpha\beta^{-1}$, on which the real trace is also $1$.

## Sources

- [Rognes · Topological K-theory (2023)](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf#page=12) — Lemma 4.5 and Remark 4.6 for the coefficient maps. The dual map follows by adjunction with the traces above.
- [Davies · Constructing and calculating Adams operations on dualisable topological modular forms (preprint, 2021)](https://arxiv.org/pdf/2104.13407#page=23) — Definition 2.6 and Example 2.7.
