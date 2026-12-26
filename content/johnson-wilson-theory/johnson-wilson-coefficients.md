---
objects:
  - bp
  - johnson-wilson
  - bp-truncated
  - en
alsoIn:
  - maps
related:
  - chromatic-coefficients
  - johnson-wilson-cooperations
  - er-restriction
  - bp-truncated-coefficients
  - morava-k-coefficients
  - adams-summand-bott
  - chromatic-scalar-extension
  - en-teichmuller-action
  - kn-two-periodic
legacy: proposal
names:
  - E(n) coefficients
  - Johnson–Wilson coefficient ring
  - Map from BP coefficients to E(n)
  - Completed Johnson–Wilson theory
  - I_n-adic completion of E(n)
  - name: E(1)
    heading: Example. Height one
  - name: K(n)-localization of E(n)
    heading: Reduction and completion
index:
  - Hazewinkel generators
  - vn-periodicity
aliases:
  - The coefficients of $E(n)$
  - $E(n)_*$ and the kernel and image of $BP_*\to E(n)_*$
  - $K(n)$-localization of $E(n)$
kind: Coefficients
crossReferenceTitle: Johnson–Wilson theory $E(n)$ · Coefficients and periodicity
title: Coefficients and periodicity
---

# Coefficients and periodicity

## Result

At the prime $p$ and for $n\ge 1$, the coefficient ring of the Johnson–Wilson spectrum $E(n)=\mathrm{BP}\langle n\rangle[v_n^{-1}]$ is

$$
\begin{gathered}
E(n)_*=\pi_*E(n)
 \cong \mathbb Z_{(p)}[v_1,\ldots,v_{n-1},v_n^{\pm1}],\\
|v_i|=2(p^i-1) \qquad (1\le i\le n).
\end{gathered}
$$ {.primary}

Here $E(n)$ is uncompleted Johnson–Wilson theory. The notation $E_n$ usually refers to Morava $E$-theory.

The classes $v_1,\ldots,v_n$ are the images of the [Hazewinkel generators](#reference/brown-peterson-coefficients?at=bp-hazewinkel) under $\mathrm{BP}_*\to E(n)_*$, and the remaining generators $v_i$ for $i>n$ map to zero.

Multiplication by $v_n$ gives period $2(p^n-1)$. This is the least positive degree of a unit, since every unit has the form $a v_n^k$ with $a\in\mathbb Z_{(p)}^\times$ and $k\in\mathbb Z$.

For $n=0$, inverting $v_0=p$ in $\mathrm{BP}\langle 0\rangle_*=\mathbb Z_{(p)}$ gives $E(0)_*=\mathbb Q$. The spectrum $E(0)=K(0)=H\mathbb Q$ is the rational Eilenberg–MacLane spectrum.

## Details

### Height {.paragraph}

The spectrum $E(n)$ detects all heights from $0$ through $n$. More precisely, Bousfield localization with respect to $E(n)$ satisfies $L_n=L_{E(n)}\simeq L_{K(0)\vee\cdots\vee K(n)}$.

### Reduction and completion {.paragraph}

For $n\ge 1$, reduction modulo $I_n=(p,v_1,\ldots,v_{n-1})$ gives the coefficients of Morava $K$-theory. Localizing $E(n)$ at $K(n)$ completes the coefficient ring at $I_n$ degree by degree.

$$
\begin{aligned}
K(n)_* &\cong E(n)_*/I_n
         \cong \mathbb F_p[v_n^{\pm1}],\\
\pi_* L_{K(n)}E(n) &\cong (E(n)_*)^\wedge_{I_n}
         \cong \lim_{r\ge 1} \big(E(n)_*/I_n^r\big).
\end{aligned}
$$

### Example. Height one

The periodic Adams summand $E(1)$ of $\mathrm{KU}_{(p)}$ has coefficients $\mathbb Z_{(p)}[v_1^{\pm1}]$. At $p=2$ this summand is all of $\mathrm{KU}_{(2)}$. Since $I_1=(p)$, in degree zero we get

$$
K(1)_0\cong\mathbb F_p,\qquad
\pi_0 L_{K(1)}E(1)\cong\mathbb Z_p.
$$

### Example. Degree zero at height two

Inverting $v_2$ changes even the degree-zero part of the coefficient ring. Since $|v_2|=(p+1)|v_1|$, the monomials of degree zero are precisely the nonnegative powers of $v_1^{p+1}/v_2$, so

$$
E(2)_0=\mathbb Z_{(p)}[v_1^{p+1}/v_2].
$$

As $\mathrm{BP}\langle 2\rangle_0=\mathbb Z_{(p)}$, it follows that $\mathrm{BP}\langle 2\rangle$ cannot be the connective cover of $E(2)$.

## Sources

- [Baker · $I_n$-local Johnson–Wilson spectra and their Hopf algebroids (2000)](https://ems.press/content/serial-article-files/25866#page=3) — §1, Example 1.1(a) and the paragraph after Theorem 1.2, for the Hazewinkel presentation
- [Ravenel · Localization with respect to certain periodic homology theories (1984)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/mypapers/loc.pdf#page=11) — pp. 360–361, including the height-zero and height-one cases and Theorem 2.1(d)
- [Rognes · Galois extensions of structured ring spectra (2008)](https://arxiv.org/pdf/math/0502183#page=29) — §5.4.7, first display, for the coefficients after $K(n)$-localization
- [Heard · The $\mathrm{Sp}_{k,n}$-local stable homotopy category (2023)](https://arxiv.org/pdf/2108.02486#page=4) — Definition 2.3, Example 2.4, and Remark 2.9 on the Bousfield class, completion, and Morava $E$-theory
