---
title: 'The K(1)-local Picard group at odd primes'
kind: Picard groups
browse: functors
objects: [kn, en, ku-periodic, sphere]
aliases:
  - 'Pic_1 at odd primes'
  - 'height one Picard group odd prime'
  - 'p-adic spheres'
  - 'Pic_1 Teichmüller characters'
  - 'K(1)-local suspension coordinates'
names:
  - Height one Picard group at odd primes
  - Picard group of K(1)-local spectra at odd p
  - name: Continuous character of an invertible height one Morava module at an odd prime
    heading: The character of a generator
  - name: Coordinates of a character twist in the odd-primary K(1)-local Picard group
    heading: Character coordinates
index:
  - Morava module
  - continuous characters
  - p-adic suspension
---

# $\operatorname{Pic}_1$ at odd primes

## Answer

For $p>2$, $\operatorname{Pic}_1\cong\mathbb Z_p\times\mathbb Z/(2p-2)$. The class of $\Sigma^mL_{K(1)}\mathbb S$ is $(m,m\bmod 2(p-1))$.

## Result

Let $p>2$. Under the isomorphism
$$\begin{aligned}
\operatorname{Pic}_1&\xrightarrow[\varepsilon]{\sim}\operatorname{Pic}_1^{\mathrm{alg}}\cong\mathbb Z_p\times\mathbb Z/(2p-2),\\
[\Sigma^m L_{K(1)}\mathbb S]&\longmapsto(m,m\bmod 2(p-1)),
\end{aligned}$$ {.primary}
the second coordinate modulo $2$ gives the parity of the corresponding Morava module.

## Details

### The character of a generator {.paragraph}

Let $E=\mathrm{KU}_p^\wedge$ and let $\beta\in E_2$ be the Bott class. An invertible Morava module is specified by the degree $m$ of a generator $e$ and the continuous character $\chi\colon\mathbb Z_p^\times\to\mathbb Z_p^\times$ given by $\psi^x(e)=\chi(x)e$. Since $\psi^x(\beta)=x\beta$, replacing $e$ by $\beta e$ gives
$$(m,\chi)\sim(m+2,x\mapsto x\chi(x)).$$

### Character coordinates {.paragraph}

Write $\omega(x)$ for the Teichmüller lift of $x\bmod p$. Every such character has a unique expression
$$\chi(x)=\bigl(x/\omega(x)\bigr)^a\omega(x)^k,\qquad a\in\mathbb Z_p,\quad k\in\mathbb Z/(p-1).$$
The class of the module in the coordinates above is
$$[(m,\chi)]\longmapsto(m-2a,m-2k\bmod 2(p-1)).$$ {.computation}

### Explanation {.explanation}

Tensor product adds the degrees and multiplies the characters. The coordinates are unchanged by $(m,a,k)\mapsto(m+2,a+1,k+1)$. Conversely, given the two coordinates, choose $m$ of the parity of the second. The first determines $a$ since $2\in\mathbb Z_p^\times$, and the second determines $k$ modulo $p-1$.

### The twist by the identity character {.continuation}

For a suspended sphere the suspended unit has trivial character. For the degree-zero twist by $\chi(x)=x$ we have $a=k=1$, giving $(-2,-2\bmod 2(p-1))$. This is the class of $\Sigma^{-2}L_{K(1)}\mathbb S$.

## Sources

- [Mor · Picard and Brauer groups of K(n)-local spectra via profinite Galois descent](https://arxiv.org/pdf/2306.05393) — Definition 4.3, §4.2, equation (42), and Proposition 4.16: the action convention and algebraic comparison at odd primes.
- [Hopkins–Mahowald–Sadofsky · Constructions of elements in Picard groups](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/HMS-Picard.pdf) — Proposition 2.7: the original odd-prime computation.
