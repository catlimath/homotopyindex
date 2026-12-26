---
title: '$E_n$-cohomology of $K(\mathbb Z/p^r,q)$'
kind: Cohomology
alsoIn: [maps]
objects: [en, em-spaces]
aliases:
  - 'Morava E-cohomology of K(Z/p^r,q) '
  - 'E_n^0 K(Z/p^r,q)'
  - 'E_n^* K(Z,q+1)'
  - 'Lubin Tate cohomology of Eilenberg Mac Lane spaces'
  - 'exterior powers of a p-divisible group'
  - 'reduction and inclusion on Morava E-cohomology of K(Z/p^r,q)'
related: [en-eilenberg-maclane-completed-homology, en-cyclic-powers, kn-integral-eilenberg-maclane-cohomology, en-em-cup-homology]
names:
  - E_n^0 K(Z/p^r,q)
  - E_n^* K(Z/p^r,q)
  - name: E_n rank K(Z/p^r,n)
    heading: Examples. $q=1$ and $q=n$
  - Morava E-cohomology of K(Z/p^r,q)
  - name: Morava E cohomology of cyclic Eilenberg Mac Lane spaces at and above the height
    heading: Examples. $q=1$ and $q=n$
index:
  - term: alternating power of a p-divisible group
    principal: true
  - Cartier dual
  - alternating characters
  - Bockstein homomorphism
---

# Cohomology of $K(\mathbb Z/p^r,q)$

## Result

Let $E=E_n$ be Morava $E$-theory at $p$, and let $q,r\ge1$. For $1\le q\le n$, choose degree-zero coordinates $x=(x_1,\ldots,x_c)$ on
$$H_q=\operatorname{Spf}E^0K(\mathbb Z,q+1),\qquad c=\binom{n-1}{q-1}.$$
Let $z=(z_1,\ldots,z_c)=\delta_r^*x$ for the [integral Bockstein](#reference/morava-e-eilenberg-maclane-cohomology?at=en-em-bockstein&heading=The+integral+Bockstein) $\delta_r\colon K(\mathbb Z/p^r,q)\to K(\mathbb Z,q+1)$. Then
$$E^*K(\mathbb Z/p^r,q)\cong
\begin{cases}
E_*[[z_1,\ldots,z_c]]/\bigl([p^r]_{H_q}(z)_1,\ldots,[p^r]_{H_q}(z)_c\bigr)&1\le q\le n,\\
E_*&q>n.
\end{cases}$$ {.primary}
Here $[p^r]_{H_q}(z)_i$ is the $i$th coordinate of multiplication by $p^r$ on $H_q$. The ring is free of rank $p^{r\binom nq}$ over $E_*$.

## Details

### The $p^r$-torsion of $H_q$

For $E=E_n$, let $\mathbb G$ be the formal group of $E$ and $H_q=\operatorname{Spf}E^0K(\mathbb Z,q+1)$. The integral Bockstein $\delta_r\colon K(\mathbb Z/p^r,q)\to K(\mathbb Z,q+1)$ identifies the cohomology scheme with the $p^r$-torsion in $H_q$. Thus
$$\operatorname{Spec} E^0K(\mathbb Z/p^r,q)
\cong H_q[p^r]\cong D\bigl(\operatorname{Alt}^{(q)}_{\mathbb G[p^r]}\bigr).$$ {.computation}
Here $D$ denotes Cartier duality and $\operatorname{Alt}^{(q)}_{\mathbb G[p^r]}$ is the scheme of [alternating characters](#reference/morava-e-eilenberg-maclane-homology?at=en-eilenberg-maclane-completed-homology&heading=Alternating+characters).

### Examples. $q=1$ and $q=n$

- For $q=1$, $H_1=\mathbb G$. The character $\chi\colon C_{p^r}\hookrightarrow S^1$, $1\mapsto\exp(2\pi i/p^r)$, gives the [cyclic presentation](#reference/cohomology-bcp?at=bcp-en-cohomology) $E^*(BC_{p^r})\cong E_*[[z]]/([p^r]_{\mathbb G}(z))$ with $z=(B\chi)^*t$ for a coordinate $t$ on $\mathbb G$.
- For $q=n$, $H_n=\operatorname{Spf}E^0K(\mathbb Z,n+1)$ has dimension and height one. The single relation $[p^r]_{H_n}(z)=0$ gives a ring of rank $p^r$ over $E_*$.

## Sources

- [Hopkins–Lurie · Ambidexterity in K(n)-Local Stable Homotopy Theory](https://people.math.harvard.edu/~lurie/papers/Ambidexterity.pdf) — Theorem 3.4.1 and Proposition 3.4.3, p. 83, for finite freeness, duality, and evenness of the finite cyclic spaces; Example 3.4.6, p. 84, for $q=1$. Corollary 3.5.5 and Example 3.5.6, p. 87, identify the finite groups with $H_q[p^r]$ and their limit in cohomology with $E^0K(\mathbb Z,q+1)$ via the Bockstein. The displayed ideal is the ideal of the fiber of $[p^r]_{H_q}$ over zero. Remarks 5.3.3–4, p. 126, and Example 5.3.36, p. 133, give the multiplicative normalization at the top.
- [Chatham–Hahn–Yuan · Wilson Spaces, Snaith Constructions, and Elliptic Orientations (2024)](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/CHY2.pdf) — Theorem 6.10, p. 190; Example 6.14, p. 192 (height-two Honda group); Recollection 6.16, p. 193, and Proposition 6.26, p. 198 (lifting a multiplicative normalization).
