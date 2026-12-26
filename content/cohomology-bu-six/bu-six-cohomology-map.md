---
title: 'The map $BU\langle6\rangle\to BSU$ in rational cohomology'
kind: Cohomology
related: [bu-cover-divisibility, bu-six-homology-map]
objects: [bu-six, bsu]
names:
  - 'rational cohomology of BU<6>'
  - 'BSU to BU<6> Chern classes'
---

# The map $BU\langle6\rangle\to BSU$ in rational cohomology

## Result

Let $j\colon BU\langle6\rangle\to BSU$ be the fiber inclusion of $c_2\colon BSU\to K(\mathbb Z,4)$. For the ordinary Chern classes,
$$\begin{aligned}
j^*\colon H^*(BSU;\mathbb Q)&\longrightarrow H^*(BU\langle6\rangle;\mathbb Q)\\
\mathbb Q[c_2,c_3,\ldots]&\longrightarrow\mathbb Q[j^*c_3,j^*c_4,\ldots],\\
c_2&\longmapsto0,\qquad c_i\longmapsto j^*c_i\quad(i\ge3).
\end{aligned}$$ {.primary}

## Details

### Explanation {.explanation}

In the rational Serre spectral sequence of $K(\mathbb Z,3)\to BU\langle6\rangle\to BSU$, the fiber contributes an exterior generator in degree three. It transgresses to $c_2$ by naturality from the path fibration. Multiplication by $c_2$ is injective on $\mathbb Q[c_2,c_3,\ldots]$, so only the quotient in fiber degree zero survives.

## Sources

- [Ando–Hopkins–Strickland · Elliptic spectra, the Witten genus and the theorem of the cube](https://www.sas.rochester.edu/mth/sites/doug-ravenel/otherpapers/musix2.pdf) — Proposition 4.3 and the fibration at the start of §4.5. The rational formula follows from the Serre spectral sequence and the ordinary Chern class presentation of $BSU$.
- [Bruner–Catanzaro–May · Characteristic Classes](https://math.uchicago.edu/~may/REU2020/charclasses.pdf) — Chapter IV, Theorem 1.1 and Corollary 1.9: restriction and stable cohomology rings.
