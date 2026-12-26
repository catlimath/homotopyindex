---
kind: Homology
objects: [bsigma, hf]
aliases:
  - 'odd primary homology of symmetric groups'
  - 'H_*(B Sigma_m; F_p)'
  - 'Nakaoka basis at odd primes'
  - 'Dyer-Lashof generators for symmetric groups at odd primes'
related: [bsigma-mod2-dyer-lashof, bsigma-homology-stability, bsigma-mod-odd-cup, bsigma-block-sum-cohomology]
names:
  - Mod p homology of symmetric groups at odd primes
  - Odd-primary Dyer–Lashof basis for symmetric group homology
  - name: odd primary homology of BΣ_m for fewer than 2p letters
    heading: Example. Fewer than $2p$ letters
index:
  - Dyer–Lashof operations
  - term: admissible monomials
    principal: true
  - excess
  - block sum
---

# $H_*(B\Sigma_m;\mathbb F_p)$ at odd primes

## Scope

Let $p$ be an odd prime and $m\ge0$. Write $[1]\in H_0(B\Sigma_1;\mathbb F_p)$ for the point class, $Q^s$ for the upper-indexed Dyer–Lashof operation of degree $2s(p-1)$, and $\beta$ for the homology Bockstein of degree $-1$. Products below are block sums: $B\Sigma_a\times B\Sigma_b\to B\Sigma_{a+b}$.

## Result

A basis of $H_d(B\Sigma_m;\mathbb F_p)$ consists of the ordered block-sum monomials of weight $m$ and degree $d$. In the sum over $m$, the even-degree generators are polynomial and the odd-degree generators are exterior. Thus

$$\bigoplus_{m\ge0} H_*(B\Sigma_m;\mathbb F_p)\cong \mathbb F_p\bigl[\,[1],\,x_I:\ |x_I|\text{ even}\bigr]\otimes\Lambda_{\mathbb F_p}\bigl(x_I:\ |x_I|\text{ odd}\bigr).$$

The generator $[1]$ has weight $1$ and degree $0$. For $I=(\epsilon_1,s_1,\ldots,\epsilon_k,s_k)$ the other generators are

$$\begin{gathered}
x_I=\beta^{\epsilon_1}Q^{s_1}\cdots\beta^{\epsilon_k}Q^{s_k}[1],\\
\operatorname{wt}(x_I)=p^k,\qquad |x_I|=\sum_{i=1}^k\bigl(2s_i(p-1)-\epsilon_i\bigr).
\end{gathered}$$

Here $k\ge1$, $\epsilon_i\in\{0,1\}$, and the integers $s_i\ge\epsilon_i$ satisfy

$$s_i\le p s_{i+1}-\epsilon_{i+1}\quad (i<k),\qquad 2s_1>\sum_{i=2}^k\bigl(2s_i(p-1)-\epsilon_i\bigr).$$

Weights and degrees add under block sum. Each odd-degree $x_I$ occurs at most once in a basis monomial; the empty monomial has weight and degree zero.

## Details

### Example. Fewer than $2p$ letters

If $m<p$, only $[1]^m$ occurs. For $p\le m<2p$, the positive-degree basis consists of one class in each of the following degrees, for $s\ge1$:

$$\begin{aligned}
[1]^{m-p}Q^s[1] &: \quad 2s(p-1),\\
[1]^{m-p}\beta Q^s[1] &: \quad 2s(p-1)-1.
\end{aligned}$$

All other positive-degree groups vanish: a monomial cannot contain a second factor of weight $p$ or one factor of weight $p^2$.

## Sources

- [Cohen–Lada–May · The homology of iterated loop spaces (1976)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CLM.pdf) — Part I, Definition 2.1(ii–iii), p. 16 (upper indices, degree, admissibility and excess); Theorem 4.1, p. 40, and (1)–(2), p. 42 (free algebra and its basis). For the nonbasepoint of $S^0$, the condition $e(I)+b(I)>0$ in (1) is the strict inequality above. The $CS^0$ example on p. 40 identifies the components of $CS^0$ with $B\Sigma_m$.
- [Guerra–Salvatore–Sinha · Cohomology rings of extended powers and of free infinite loop spaces (2024)](https://arxiv.org/abs/2304.06435v2) — §3, Definition 3.1 and Theorem 3.2, p. 18; first two paragraphs after Definition 3.5, p. 19 (weight $p^k$ for length $k$, ordered block-sum monomials, and odd exponents). Their operations use lower indices.
