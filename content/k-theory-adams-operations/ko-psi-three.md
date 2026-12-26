---
title: 'The kernel and cokernel of $\psi^3-1$ on $\pi_*KO_2^\wedge$'
group: Height one and the image of J
keywords: 'KO Adams operation psi 3 minus one K(1) local sphere real K theory'
objects: [ko-periodic]
alsoIn: [operations]
legacy: proposal
names:
  - Adams operation psi^3 on 2-complete KO
  - name: Kernel and cokernel of psi^3 minus one on KO
    heading: The kernel and cokernel of $\psi^3-1$
index:
  - term: Adams operations
    principal: true
  - complexification
  - 2-adic valuation
---

# Adams operations on $\pi_*\mathrm{KO}_2^\wedge$

## Result

For odd $k\ge 1$, the stable operation $\psi^k$ fixes $\eta$ and acts on the degree-four class $\alpha$ and the real Bott class $\beta$ by
$$\psi^k(\eta)=\eta,\qquad\psi^k(\alpha)=k^2\alpha,\qquad\psi^k(\beta)=k^4\beta.$$ {.primary}
Here $|\eta|=1$, $|\alpha|=4$, and $|\beta|=8$. The formulas determine $\psi^k$ on the [coefficient ring](#reference/periodic-topological-k-theory?at=ku-ko-coefficients), including $\beta^{-1}$.

## Details

### Explanation {.explanation}

The Möbius line calculation gives the action on $\eta$. Complexification is injective in degrees $4$ and $8$ and sends $\alpha$ to $2u^2$ and $\beta$ to $u^4$. The formulas follow from the action on the complex Bott class $u$.

### The kernel and cokernel of $\psi^3-1$

The [fiber of $\psi^3-1$ on $\mathrm{KO}_2^\wedge$](#reference/local-sphere-homotopy?at=k1-sphere-odd) is $L_{K(1)}\mathbb S$. On $\pi_q\mathrm{KO}_2^\wedge$, for $q\in\mathbb Z$, we have
$$\begin{array}{c|cc}
q&\ker(\psi^3-1)&\operatorname{coker}(\psi^3-1)\\ \hline
0&\mathbb Z_2&\mathbb Z_2\\
1,2\bmod 8&\mathbb Z/2&\mathbb Z/2\\
4\mid q,\ q\ne 0&0&\mathbb Z/2^{1+\nu_2(q)}\\
\text{otherwise}&0&0
\end{array}$$ {.computation}
Here $\nu_2$ is the $2$-adic valuation. In nonzero degrees divisible by $4$ the scalar is $3^{q/2}-1$, of valuation $1+\nu_2(q)$.

## Sources

- [Henn · A mini-course on Morava stabilizer groups and their cohomology](https://arxiv.org/html/1702.05033) — §6.1.2, after equation (6.4) and before Theorem 6.3: $\mathrm{KO}$ coefficients and the valuation calculation.
- [Rognes · Topological K-theory](https://www.uio.no/studier/emner/matnat/math/MAT9580/v23/documents/mat9580v23k-theory.pdf) — Remark 4.6: complexification; §5, opening paragraph and Proposition 5.10, and §7: Adams operations.
- [Rognes · The Adams spectral sequence (2012)](https://www.mn.uio.no/math/personer/vit/rognes/papers/notes.050612.pdf#page=118) — §9.1, pp. 117–118, preceding Theorem 9.1, for the stable operations and the completed coefficient rings.
