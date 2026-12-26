---
title: 'p-local integral homology of BP⟨n⟩: free ranks and numbers of cyclic summands'
crossReferenceTitle: 'Integral homology of $\mathrm{BP}\langle n\rangle$'
kind: Homology
browse: homology
objects: [bp-truncated, hz, hf]
aliases:
  - 'integral homology of BP<n>'
  - 'H_*(BP<n>;Z_(p))'
  - 'p-local homology of BP<n>'
  - 'torsion in the homology of BP<n>'
  - 'Bockstein homology of BP<n>'
  - 'p-local integral homology of HZ_(p)'
  - '2-local integral homology of ku'
related: [bp-truncated-homology-ring, bp-truncated-mod-p]
names:
  - name: BP<n> Bockstein
    heading: Bockstein homology
  - H_*(BP⟨n⟩; Z)
  - integral homology groups of BP⟨n⟩
  - torsion in the homology of truncated BP
  - name: First ordinary integral homology torsion of 2-local ku
    heading: Examples. Heights zero and one
  - name: Bockstein homology of mod p homology of truncated Brown Peterson spectra
    heading: Bockstein homology
index:
  - term: Bockstein homology
    principal: true
  - Poincaré series
---

# Integral homology

## Result

Let $n\ge0$ and let $\mathrm{BP}\langle n\rangle$ be the uncompleted $p$-local truncation. For $d\ge0$,
$$H_d(\mathrm{BP}\langle n\rangle;\mathbb Z)
\cong H_d(\mathrm{BP}\langle n\rangle;\mathbb Z_{(p)})
\cong\mathbb Z_{(p)}^{r_d}\oplus(\mathbb Z/p)^{b_d}.$$ {.primary}
Let $m_d=\dim_{\mathbb F_p}H_d(\mathrm{BP}\langle n\rangle;\mathbb F_p)$, given by the [mod-$p$ Poincaré series](#reference/bp-truncated-homology?at=bp-truncated-homology-ring&heading=Graded+dimensions). Then
$$\sum_{d\ge0}r_dt^d=\prod_{i=1}^n\frac{1}{1-t^{2(p^i-1)}},\qquad
\sum_{d\ge0}b_dt^d=\frac{\sum_{d\ge0}(m_d-r_d)t^d}{1+t}.$$

## Details

### Explanation {.explanation}

The spectrum is connective with degreewise finitely generated homotopy over $\mathbb Z_{(p)}$, so its integral homology is also degreewise finitely generated over $\mathbb Z_{(p)}$.

By Angeltveit–Lind, Lemma 3.3 with $i=0$, odd Bockstein cohomology vanishes. The same holds in homology by degreewise duality. A cyclic summand of order $p^a$ with $a>1$ in degree $d$ would contribute Bockstein homology in degrees $d$ and $d+1$, one odd. Indeed the Bockstein from the Tor term to the tensor term is reduction of the order-$p$ subgroup, which is zero on such a summand.

Rational homology is $\mathbb Q[v_1,\ldots,v_n]$, with $|v_i|=2(p^i-1)$. In the universal coefficient sequence for mod-$p$ homology the tensor term has dimension $r_d+b_d$ and the Tor term has dimension $b_{d-1}$. Thus $b_d=m_d-r_d-b_{d-1}$ with $b_{-1}=0$.

### Examples. Heights zero and one

At $p=2$, $\mathrm{BP}\langle0\rangle\simeq\mathbb Z_{(2)}$. The first torsion summands for $\mathbb Z_{(2)}$ and $\mathrm{ku}_{(2)}$ occur in degrees $2$ and $6$, respectively. In these degrees
$$H_2(\mathbb Z_{(2)};\mathbb Z_{(2)})\cong\mathbb Z/2,\qquad
H_6(\mathrm{ku}_{(2)};\mathbb Z_{(2)})\cong\mathbb Z_{(2)}\oplus\mathbb Z/2.$$
The torsion generators reduce modulo $2$ to the [Bocksteins](#reference/bp-truncated-homology?at=bp-truncated-integral-homology&heading=Bockstein+homology) $\beta\zeta_2=\zeta_1^2$ and $\beta\zeta_3=\zeta_2^2$, respectively.

### Bockstein homology

Let $\beta=Q_0$ act on $H_*(\mathrm{BP}\langle n\rangle;\mathbb F_p)$ via the first factor of $\mathbb F_p\otimes\mathrm{BP}\langle n\rangle$. For the [left coaction](#reference/steenrod-comodule-homology?at=bp-truncated-mod-p) $\psi(x)=\sum_i a_i\otimes x_i$, the convention is $\beta x=\sum_i\langle\beta,\chi(a_i)\rangle x_i$.

In the conjugate Milnor generators $\zeta_i=\chi(\xi_i)$ and $\bar\tau_i=\chi(\tau_i)$, the derivation $\beta$ is given by
$$\begin{aligned}
\beta(\zeta_k)&=\zeta_{k-1}^2\quad(k\ge n+2),&\beta(\zeta_i^2)&=0 &&(p=2),\\
\beta(\bar\tau_k)&=\zeta_k\quad(k\ge n+1),&\beta(\zeta_i)&=0 &&(p\text{ odd}).
\end{aligned}$$ {.computation}
Here $\langle\beta,\tau_0\rangle=1$ at odd primes. For $n\ge0$,
$$\ker\beta/\operatorname{im}\beta\cong
\begin{cases}
\mathbb F_2[\zeta_1^2,\ldots,\zeta_n^2]&p=2,\\
\mathbb F_p[\zeta_1,\ldots,\zeta_n]&p\text{ odd}.
\end{cases}$$ {.computation}

### Explanation {.explanation}

Only the terms with $|a_i|=1$ contribute.

At odd primes the resulting complex is the Koszul complex on $\zeta_{n+1},\zeta_{n+2},\ldots$ over $\mathbb F_p[\zeta_i\mid i\ge1]$. At $p=2$, the squarefree monomials in $\zeta_k$ for $k\ge n+2$ form a basis over $\mathbb F_2[\zeta_i^2\mid i\ge1]$. In this basis the differential is the Koszul differential on $\zeta_{n+1}^2,\zeta_{n+2}^2,\ldots$. In each case the sequence consists of polynomial generators, and only finitely many occur in any fixed degree.

## Sources

- [Angeltveit–Lind · Uniqueness of BP⟨n⟩ (preprint, 2015)](https://arxiv.org/pdf/1501.01448v1) — Lemma 3.3 with $i=0$ for vanishing of odd Bockstein cohomology. The exponent statement follows by universal coefficients.

- [Angeltveit–Rognes · Hopf algebra structure on topological Hochschild homology (2005)](https://arxiv.org/pdf/math/0502195v2) — §§5.1–2 and Proposition 5.3 for the coefficient ring and the mod-$p$ dimensions with $m=n+1$.
- [Elmendorf–Kriz–Mandell–May · Rings, Modules, and Algebras in Stable Homotopy Theory (1997)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/EKMM.pdf) — IV.4, Theorem 4.5 and the following paragraph, p. 93, for the universal coefficient theorem.
- [Culver · On BP⟨2⟩-cooperations (preprint, 2017)](https://arxiv.org/pdf/1708.03001) — §2.2 for the action of $Q_0$ and Proposition 2.13 for the Bockstein homology at $p=2$ when $n=2$.
- [Culver · The BP⟨2⟩-cooperations algebra at odd primes (preprint, 2018)](https://arxiv.org/pdf/1809.06898) — Equation (2.14), Proposition 2.17, and Theorem 2.18 for the sign convention, action, and odd-prime calculation at $n=2$. The general formula above follows from the same coaction by the displayed Koszul calculation.
