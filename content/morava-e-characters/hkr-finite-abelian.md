---
kind: Cohomology
browse: maps
objects: [en]
aliases:
  - 'HKR finite abelian character splitting'
  - 'Morava E abelian cohomology rank'
  - 'HKR character example C_{p^2} times C_p'
  - 'abelian character transfer idempotent'
names:
  - Character splitting of E_n^0(BA)
  - HKR character theory for finite abelian groups
index:
  - term: generalized characters
    principal: true
  - transfer homomorphism
  - Künneth theorem
---

# Finite abelian groups

## Result

Let $E=E_n$ at $p$. For a finite abelian group $A$, restriction to the Sylow $p$-subgroup $A_p$ gives $E^0(BA)\cong E^0(BA_p)$. Choose a decomposition $A_p=\prod_{i=1}^s C_{p^{r_i}}$ and the corresponding [coordinates](#reference/morava-e-abelian?at=en-abelian-ring) $z_i$. To evaluate a character, apply the cyclic calculation to each coordinate.

Write $\alpha_i$ for the $i$th component of a continuous $\alpha\colon\mathbb Z_p^n\to A_p$. Let $t_{\alpha_i}$ be the class in $L(E_0)$ of the line given by $\alpha_i$ followed by $C_{p^{r_i}}\subset S^1$. The character map gives
$$\begin{aligned}
L(E_0)\otimes_{E_0} E^0(BA)&\xrightarrow{\sim}\prod_{\alpha\in A_p^n} L(E_0)\\
L(E_0)\otimes_{E_0}\frac{E_0[[z_1,\ldots,z_s]]}{([p^{r_i}]_E(z_i))_{1\le i\le s}}&\xrightarrow{\sim}\prod_{\alpha\in A_p^n} L(E_0)\\
1\otimes z_i&\longmapsto(t_{\alpha_i})_\alpha.
\end{aligned}$$ {.primary}
More generally the value of $e(\lambda)$ at $\alpha$ is $t_{\lambda\circ\alpha}$ for any $\lambda\colon A\to S^1$. The $E_0$-module $E^0(BA)$ is free of rank $|A_p|^n$.

## Sources

- [Hopkins–Kuhn–Ravenel · Generalized group characters and complex oriented cohomology theories](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/hkr.pdf) — Theorem C, pp. 557–558 and the abelian-group argument in §6.4, p. 585; Proposition 5.2, Lemma 5.7, Corollaries 5.8, 5.10, 5.11 for the integral ring and rank; Corollary 6.8 for the coefficient ring.
