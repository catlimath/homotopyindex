---
kind: Duality
objects: [ku-periodic, ku-connective, ko-periodic, tmf-compactified, moore]
related: [anderson-coefficient-sequence, anderson-k-theory, anderson-modular-forms]
names:
  - Brown Comenetz dual of X mod p
  - name: Brown Comenetz dual of KU mod p
    heading: Example. $\mathrm{KU}/p$, $\mathrm{KO}/p$, and $\mathrm{ku}/p$
  - name: Brown Comenetz dual of connective ku mod p
    heading: Example. $\mathrm{KU}/p$, $\mathrm{KO}/p$, and $\mathrm{ku}/p$
  - name: Brown Comenetz dual of KO mod p
    heading: Example. $\mathrm{KU}/p$, $\mathrm{KO}/p$, and $\mathrm{ku}/p$
  - name: Brown Comenetz dual of compactified Tmf mod p
    heading: Example. $\mathrm{Tmf}/p$
index:
  - Anderson duality
---

# The dual of $X/p$

## Result

If we know the [Anderson dual](#reference/anderson-duality?at=anderson-coefficient-sequence) of $X$, we can compute the Brown–Comenetz dual of $X/p=\operatorname{cofib}(X\xrightarrow{p}X)$.
$$I(X/p)\simeq (I_{\mathbb Z}X)/p.$$ {.primary}

## Details

### Explanation {.explanation}

Since $X/p$ is rationally trivial, the comparison with Anderson duality gives $I_{\mathbb Z}(X/p)\simeq\Sigma^{-1}I(X/p)$. On the other hand, applying $I_{\mathbb Z}$ to the defining cofiber sequence gives
$$I_{\mathbb Z}(X/p)\simeq\operatorname{fib}(I_{\mathbb Z}X\xrightarrow{p}I_{\mathbb Z}X)\simeq\Sigma^{-1}((I_{\mathbb Z}X)/p).$$

### Example. $\mathrm{KU}/p$, $\mathrm{KO}/p$, and $\mathrm{ku}/p$

The [Anderson duals of periodic $K$-theory](#reference/anderson-duality?at=anderson-k-theory) give
$$I(\mathrm{KU}/p)\simeq\mathrm{KU}/p,\qquad I(\mathrm{KO}/p)\simeq\Sigma^4(\mathrm{KO}/p).$$
The dual of the connective cover $\mathrm{ku}/p\to\mathrm{KU}/p$ is the truncation map
$$\mathrm{KU}/p\longrightarrow\tau_{\le0}(\mathrm{KU}/p)\simeq I(\mathrm{ku}/p).$$

### Example. $\mathrm{Tmf}/p$

Since [the Anderson dual of $\mathrm{Tmf}$](#reference/anderson-duality?at=anderson-modular-forms) is $\Sigma^{21}\mathrm{Tmf}$, we have
$$I(\mathrm{Tmf}/p)\simeq\Sigma^{21}(\mathrm{Tmf}/p).$$

## Sources

- [Heard–Stojanoska · K-theory, reality, and duality (preprint, 2014)](https://arxiv.org/pdf/1401.2581#page=3) — (2.a), Proposition 2.2, and Theorem 8.1. The formula for $X/p$ is a deduction. The truncation follows by dualizing the map on homotopy groups.
- [Tachikawa–Yamashita · Anderson duality of topological modular forms and its differential-geometric manifestations (preprint, 2023)](https://arxiv.org/pdf/2305.06196#page=62) — Fact B.43 for compactified $\mathrm{Tmf}$.
