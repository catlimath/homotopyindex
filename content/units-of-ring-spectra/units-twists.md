---
kind: Homotopy groups
objects: [ku-periodic, ko-periodic, real-projective]
related: [units-k-theory]
names:
  - Addition of twists of real and complex K theory
  - Twists of K theory on the real projective plane
index:
  - twists of K-theory
  - cup product
---

# Addition of twists

## Result

Twists over $X$ with fiber $R$ are classified by homotopy classes of maps $X\to B\mathrm{GL}_1 R$. For the [summands of signs and lines](#reference/units-of-ring-spectra?at=units-k-theory) $U_{\mathbb C}$ and $U_{\mathbb R}$, the underlying sets of twists and their addition laws are
$$\begin{aligned}
\mathrm{KU}\colon\, &(a,c)\in H^1(X,\mathbb F_2)\times H^3(X,\mathbb Z),\\
&(a,c)+(b,d)=(a+b,c+d+\beta_{\mathbb Z}(a\smile b)),\\[6pt]
\mathrm{KO}\colon\, &(a,c)\in H^1(X,\mathbb F_2)\times H^2(X,\mathbb F_2),\\
&(a,c)+(b,d)=(a+b,c+d+a\smile b).
\end{aligned}$$ {.primary}

## Details

### Example. The real projective plane

Let $t$ generate $H^1(\mathbb{RP}^2,\mathbb F_2)$. In real $K$-theory,
$$2(t,0)=(0,t^2)\ne0,$$
so $(t,0)$ has order four. In complex $K$-theory it has order two, since $H^3(\mathbb{RP}^2,\mathbb Z)=0$.

## Sources

- [Beardsley–Luecke–Morava · Brauer–Wall groups and truncated Picard spectra of K-theory (preprint, 2023)](https://arxiv.org/pdf/2306.10112#page=28) — Propositions 4.18–4.19 restricted to the identity component. The example uses the cup square on the projective plane.
