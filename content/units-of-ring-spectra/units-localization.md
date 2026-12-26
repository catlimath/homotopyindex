---
kind: Homotopy groups
objects: [kn, ku-p-complete, ku-connective, ku-units]
related: [k1-rezk-log, ku-units-cp-bcp-mapping]
names:
  - name: 'Rezk logarithm for p complete complex K theory'
    heading: 'Example. Rezk’s logarithm for $\mathrm{KU}_p^\wedge$'
  - '$K(n)$-localization of the spectrum of units'
  - name: p completion of gl1 KU
    heading: Example. $p$-completion of $\mathrm{gl}_1\mathrm{KU}$
  - Morava K localization of the spectrum of units
  - K(n) localization of gl1 R
index:
  - Rezk logarithm
---

# $K(n)$-localization of $\mathrm{gl}_1 R$

## Result

For an $\mathbb E_\infty$ ring $R$ and $n\ge1$, Rezk’s logarithm $\ell_{n,p}\colon\mathrm{gl}_1 R\to L_{K(n)}R$ induces an equivalence
$$L_{K(n)}\mathrm{gl}_1 R\xrightarrow{\sim} L_{K(n)}R.$$ {.primary}

## Details

### Example. Rezk’s logarithm for $\mathrm{KU}_p^\wedge$

Let $b\in\pi_2\mathrm{KU}_p^\wedge$ be the Bott class. The [height-one logarithm](#reference/rezk-logarithm?at=k1-rezk-log) sends
$$\begin{aligned}
1+b&\longmapsto0&&\text{on }S^2,\\
1+b^2&\longmapsto(1-p)b^2&&\text{on }S^4.
\end{aligned}$$
More generally, the scalar in degree $2j>0$ is $1-p^{j-1}$, a $p$-adic unit for $j\ge2$. Thus the logarithm vanishes on $\pi_2$ and induces the equivalence
$$\tau_{\ge4}\mathrm{gl}_1(\mathrm{KU}_p^\wedge)\simeq\tau_{\ge4}\mathrm{KU}_p^\wedge\simeq\Sigma^4\mathrm{ku}_p^\wedge.$$

### Example. $p$-completion of $\mathrm{gl}_1\mathrm{KU}$

For odd $p$, taking units of $\mathrm{KU}$ and then completing gives
$$(\mathrm{gl}_1\mathrm{KU})^\wedge_p\simeq\Sigma^2\mathbb Z_p\oplus\Sigma^4\mathrm{ku}_p^\wedge.$$
The order matters here. For instance, $\pi_0\bigl((\mathrm{gl}_1\mathrm{KU})^\wedge_p\bigr)=0$, whereas $\pi_0\mathrm{gl}_1(\mathrm{KU}_p^\wedge)=\mathbb Z_p^\times$.

### The two summands {.explanation}

In the [splitting of $\mathrm{gl}_1\mathrm{KU}$](#reference/units-of-ring-spectra?at=units-k-theory), the summand $U_{\mathbb C}$ completes to $\Sigma^2\mathbb Z_p$ since $(\mathbb F_2)^\wedge_p=0$. On the other summand the map induced by $\mathrm{KU}\to\mathrm{KU}_p^\wedge$ gives $p$-completion on homotopy groups. The logarithm identifies the resulting cover $\tau_{\ge4}\mathrm{gl}_1(\mathrm{KU}_p^\wedge)$ with $\Sigma^4\mathrm{ku}_p^\wedge$.

## Sources

- [Rezk · The units of a ring spectrum and a logarithmic cohomology operation (preprint, 2004)](https://arxiv.org/pdf/math/0407022#page=4) — §1.7, Theorem 1.9 and the following paragraph. The calculation applies the square-zero formula to the external powers of $b$.
- [Beardsley–Luecke–Morava · Brauer–Wall groups and truncated Picard spectra of K-theory (preprint, 2023)](https://arxiv.org/pdf/2306.10112#page=19) — Corollary 3.34. The odd-prime formula follows by completing this splitting and applying Rezk, §13.5.
