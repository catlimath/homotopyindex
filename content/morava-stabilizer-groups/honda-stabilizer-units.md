---
objects:
  - morava-stabilizer
  - en
related:
  - g2-finite-subgroups-three
  - morava-e-coefficients
  - en-teichmuller-action
aliases:
  - Morava stabilizer group maximal order
  - Honda endomorphism ring
  - presentation of the Morava stabilizer group
  - strict Morava stabilizer congruence subgroups
  - units of the division algebra
  - 'The Honda stabilizer: integral units and strict units'
  - 'The Honda stabilizer group: units of the maximal order and congruence quotients'
names:
  - Honda formal group automorphisms
  - strict Morava stabilizer group
  - units in the maximal order of the Morava division algebra
index:
  - term: endomorphism algebra of the Honda formal group
    principal: true
  - division algebra
  - Witt vectors
  - Morava stabilizer group
  - strict automorphism
kind: Group actions
title: Automorphisms of the Honda formal group
---

# Automorphisms of the Honda formal group

## Result

Fix a prime $p$ and a height $n\ge 1$, and put $q=p^n$. The $p$-typical Honda law $\Gamma_n$ with $[p]_{\Gamma_n}(x)=x^q$ is defined over $\mathbb F_p$, and all its geometric endomorphisms are defined over $k=\mathbb F_q$. Writing $W=W(k)$ and $\sigma$ for the Frobenius $a\mapsto a^p$ on $k$ and its lift to $W$, we have

$$
\begin{aligned}
\mathcal O_n=\operatorname{End}_k(\Gamma_n)
  &\cong W\langle S\rangle/(S^n=p,\ Sw=\sigma(w)S),\\
\mathbb S_n=\operatorname{Aut}_k(\Gamma_n)
  &\cong\mathcal O_n^\times,\\
\mathbb G_n=\operatorname{Aut}(k,\Gamma_n)
  &\cong\mathbb S_n\rtimes\operatorname{Gal}(k/\mathbb F_p).
\end{aligned}
$$ {.primary}

Here $S$ is the endomorphism $x\mapsto x^p$, and the relation $Sw=\sigma(w)S$ holds for every $w\in W$. We add endomorphisms using $\Gamma_n$ and multiply them by composition, $gh=g\circ h$. The ring $\mathcal O_n$ is the maximal order in the central division algebra $D_n=\mathcal O_n[1/p]$ of invariant $1/n$ over $\mathbb Q_p$.

## Details

### From Witt vectors to power series {.paragraph}

Write $[a]$ for the Teichmüller lift of $a\in k$. Each $g\in\mathcal O_n$ has unique Witt coefficients $b_r\in W$ and digits $a_i\in k$ such that
$$
\begin{aligned}
g&=\sum_{r=0}^{n-1} b_r S^r=\sum_{i\ge0}[a_i]S^i,\\
b_r&=\sum_{\ell\ge0}p^\ell[a_{r+n\ell}],\\
g(x)&=a_0 x+_{\Gamma_n}a_1 x^p+_{\Gamma_n}a_2 x^{p^2}+_{\Gamma_n}\cdots .
\end{aligned}
$$
Since $a_0=g'(0)$, the endomorphism $g$ is invertible precisely when $a_0\ne0$, or equivalently $b_0\in W^\times$. For such a unit, the digits $a_i$ also determine the [action on Morava $E$-theory](#reference/morava-stabilizer-actions?at=en-stabilizer-linear) modulo the square of the maximal ideal.

### Explanation {.explanation}

Since $g$ commutes with $[p]_{\Gamma_n}$, we have $g(x^q)=g(x)^q$, so every coefficient belongs to $k$. For $a\in k$ the Teichmüller lift $[a]$ acts by $x\mapsto ax$, whence the relation $S[a]=[a^p]S$.

Subtracting $a_0x$ from $g(x)$ in $\Gamma_n$ leaves an endomorphism whose derivative vanishes at the origin and hence, by translation invariance, everywhere. It therefore factors uniquely as $g_1(x^p)$ for another endomorphism $g_1$. Repeating this process with $g_1$ and its successors gives the expansion in powers of $S$. Since $S^n=[p]_{\Gamma_n}$, we recover $b_r$ by collecting the terms with exponents congruent to $r$ modulo $n$.

### Multiplication in the extended group {.paragraph}

In the extended Morava stabilizer group $\mathbb G_n$, Frobenius acts on $\mathbb S_n$ by applying $\sigma$ to the Witt coefficients and fixing $S$, so
$$
(g,\sigma^i)(h,\sigma^j)=(g\,\sigma^i(h),\sigma^{i+j}).
$$
Although $S$ is not a unit in $\mathcal O_n$, it becomes invertible in $D_n$, where $ShS^{-1}=\sigma(h)$. Since $S^n=p$, we have an isomorphism
$$
\begin{aligned}
\mathbb G_n&\xrightarrow{\ \cong\ }D_n^\times/\langle p\rangle,\\
(g,\sigma^i)&\longmapsto gS^i\bmod\langle p\rangle .
\end{aligned}
$$

### Explanation {.explanation}

If the first nonzero digit of an element of $\mathcal O_n$ is $a_j$, then factoring out $S^j$ on the right leaves a unit. Thus after inverting $p=S^n$ we can write every element of $D_n^\times$ uniquely as $gS^j$ with $g\in\mathbb S_n$ and $j\in\mathbb Z$. In the quotient by $\langle p\rangle$ we take $0\le j<n$.

### Example. Heights one and two

At height one $S=p$ and $\mathbb G_1=\mathbb S_1=\mathbb Z_p^\times$. At height two, for $a,b,c,d\in W(\mathbb F_{p^2})$,
$$
(a+bS)(c+dS)=ac+pb\sigma(d)+(ad+b\sigma(c))S.
$$
At $p=2$ one also encounters the formal group of the [elliptic curve $y^2+y=x^3$](#reference/morava-stabilizer-actions?at=e2-q8-action-two), whose Frobenius squares to $-2$. Its stabilizer over $\mathbb F_4$ is isomorphic to the Honda stabilizer $\mathbb S_2$, but the two extended stabilizer groups are nonisomorphic.

## Sources

- [Barthel–Beaudry · Chromatic structures in stable homotopy theory (2019)](https://arxiv.org/pdf/1901.09004) — §§3.1–3.2.1, especially (3.11)–(3.12) and Remark 3.15
- [Pstrągowski · Finite height chromatic homotopy theory (2021)](https://www.kurims.kyoto-u.ac.jp/~piotr/252y_notes.pdf) — Lemma 16.2, Proposition 16.3, Theorem 16.6, Proposition 16.8, and Remark 16.12
- [Beaudry–Bobkova–Henn · The duality resolution at $n=p=2$ (2025)](https://arxiv.org/pdf/2502.03141) — §2.2, Lemma 2.8, and Warning 2.11
