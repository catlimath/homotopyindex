---
title: "Completed $E_n$-homology of integral and Prüfer Eilenberg–MacLane spaces"
crossReferenceTitle: 'Completed $E_n$-homology of integral and Prüfer Eilenberg–MacLane spaces'
kind: Homology
objects: [en, em-spaces]
related: [en-eilenberg-maclane-cohomology, en-eilenberg-maclane-completed-homology]
names:
  - name: completed basis of E_n homology of integral Eilenberg MacLane spaces
    heading: A completed basis for the Honda theory
  - E_n homology K(Z,q)
  - Completed E_n homology of K(Z,q+1)
  - Completed E_n homology of K(Z/p infinity,q)
index:
  - Prüfer group
  - reduction modulo the maximal ideal
---

# Completed homology of $K(\mathbb Z,q+1)$ and $K(\mathbb Z/p^\infty,q)$

## Result

Let $E=E_n$ at $p$ with maximal ideal $\mathfrak m\subset E_0$ and two-periodic residue theory $K=E/\mathfrak m$. For $q\ge1$, the connecting map $\delta_\infty$ for $0\to\mathbb Z\to\mathbb Z[1/p]\to\mathbb Z/p^\infty\to0$ induces
$$(\delta_\infty)_*\colon E^\vee_*K(\mathbb Z/p^\infty,q)\xrightarrow{\sim} E^\vee_*K(\mathbb Z,q+1).$$ {.primary}
For either space $X$,
$$E^\vee_{2j+1}X=0\quad(j\in\mathbb Z),\qquad E^\vee_0X\overset{\mathrm{mod}\,\mathfrak m}{\twoheadrightarrow} K_0X.$$ {.computation}
For $q>n$ the basepoint inclusion induces an isomorphism $E_*\xrightarrow{\sim}E^\vee_*X$.

## Details

### Explanation {.explanation}

The connecting map is a mod-$p$ equivalence. Hopkins–Lurie’s Theorem 2.4.10 gives evenness and, for $q>n$, $K^0X=E_0/\mathfrak m$. Their Example 2.1.26 gives the vanishing and surjectivity above. For $q>n$ the basepoint inclusion is a $K(n)$-equivalence.

### A completed basis for the Honda theory

Let $E=E_n$ correspond to the Honda formal group over $\mathbb F_{p^n}$, let $\mathfrak m=(p,u_1,\ldots,u_{n-1})$, and let $K=E/\mathfrak m$. For $X=K(\mathbb Z,q+1)$ or $K(\mathbb Z/p^\infty,q)$ with $q\ge1$, choose an $\mathbb F_{p^n}$-basis $(b_i)_{i\in I}$ of $K_0X$. Choose lifts $\widetilde b_i\mapsto b_i$ under reduction $E^\vee_0X\twoheadrightarrow K_0X$. Then
$$E^\vee_0 X\cong\left(E_0\{\widetilde b_i\mid i\in I\}\right)^\wedge_{\mathfrak m},\qquad
E^\vee_0X/\mathfrak m\cong K_0X.$$ {.computation}
Thus $\sum_i a_i\widetilde b_i$ belongs to this module precisely when for every $s\ge1$ all but finitely many $a_i$ lie in $\mathfrak m^s$.

### Explanation {.explanation}

Hovey’s Lemma 2.1 gives pro-freeness and the reduction isomorphism. The map from the completed free module defined by the lifts is an isomorphism modulo $\mathfrak m$, hence an isomorphism by Hovey–Strickland, proof of Theorem A.9, $(4)\Rightarrow(5)$.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 2.4.10(a)–(b), Example 2.1.26, and Example 3.5.6 for the comparison with integral coefficients.

- [Hovey · Operations and co-operations in Morava E-theory (2004)](https://emis.de/ft/51790) — §2, p. 206, definition of pro-free modules and Lemma 2.1.
- [Hovey–Strickland · Morava K-theories and localisation (1999)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/kn.pdf) — Appendix A, proof of Theorem A.9, $(4)\Rightarrow(5)$ and $(5)\Rightarrow(1)$, for lifting a basis and the coefficient condition.
